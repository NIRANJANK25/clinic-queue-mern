import { useCallback, useEffect, useState } from "react";
import { getQueue, bookSlot, callNext, cancelBooking, skipPatient } from "../services/queueService.js";

// Expected turn, recalculated on every refresh
function expectedTurn({ slot, ahead }) {
  const [h, m] = slot.split(":").map(Number);
  const start = Math.max(new Date().setHours(h, m, 0, 0), Date.now() + ahead * 15 * 60000);
  const show = (t) => new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
  return `${show(start)} to ${show(start + 15 * 60000)}`;
}

export default function Queue({ user, logout }) {
  const [queue, setQueue] = useState(null);
  const [error, setError] = useState("");
  const isDoctor = user.role === "doctor";

  const load = useCallback(async () => {
    try {
      setQueue(await getQueue(user.token));
      setError("");
    } catch (err) {
      if (err.status === 401) logout();
      else setError(err.message);
    }
  }, [user.token]);

  useEffect(() => {
    load();
    const id = setInterval(load, 10000);
    return () => clearInterval(id);
  }, [load]);

  async function run(action) {
    try {
      await action();
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="shell">
      <header>
        <strong className="brand">Clinic Queue</strong>
        <span>{user.name}</span>
        <button className="link" onClick={logout}>Log out</button>
      </header>
      {error && <p role="alert">{error}</p>}
      {!queue ? <p>Loading the queue...</p> : (
        <main>
          <section className="board">
            <h2>Now serving</h2>
            <p className="big" aria-live="polite">{queue.current ?? "–"}</p>
            <p>Today: {queue.booked} booked, {queue.waiting} waiting</p>
            {isDoctor && (
              <button className="call" disabled={!queue.list.length} onClick={() => run(() => callNext(user.token))}>
                Call next patient
              </button>
            )}
            {isDoctor && (
              <button className="skip" disabled={!queue.list.length} onClick={() => run(() => skipPatient(user.token))}>
                Skip, patient not here
              </button>
            )}
          </section>

          <section className="panel">
            {isDoctor ? (
              <>
                <h2>Waiting ({queue.list.length})</h2>
                <ul>
                  {queue.list.map((a) => (
                    <li key={a.id}><b>{a.token}</b><span>{a.name}</span><time>{a.slot}</time></li>
                  ))}
                </ul>
                {!queue.list.length && <p>No patients waiting. New bookings appear here.</p>}
              </>
            ) : queue.mine ? (
              <>
                <h2>Your token</h2>
                <p className="ticket">{queue.mine.token}</p>
                <dl>
                  <div><dt>Slot</dt><dd>{queue.mine.slot}</dd></div>
                  <div><dt>Ahead of you</dt><dd>{queue.mine.ahead}</dd></div>
                  <div><dt>Expected turn</dt><dd>{expectedTurn(queue.mine)}</dd></div>
                </dl>
                <button onClick={() => run(() => cancelBooking(user.token))}>Cancel booking</button>
              </>
            ) : (
              <>
                <h2>Book a slot for today</h2>
                <div className="slots">
                  {queue.free.map((s) => (
                    <button key={s} onClick={() => run(() => bookSlot(user.token, s))}>{s}</button>
                  ))}
                </div>
                {!queue.free.length && <p>All slots are booked for today.</p>}
              </>
            )}
          </section>
        </main>
      )}
    </div>
  );
}
