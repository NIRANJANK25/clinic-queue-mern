import { useState } from "react";
import Login from "./pages/Login.jsx";
import Queue from "./pages/Queue.jsx";

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("user")));

  const save = (u) => {
    u ? localStorage.setItem("user", JSON.stringify(u)) : localStorage.removeItem("user");
    setUser(u);
  };

  return user ? <Queue user={user} logout={() => save(null)} /> : <Login onLogin={save} />;
}
