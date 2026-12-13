# Clinic Queue (MERN)
Patients book a slot and watch the queue. The doctor calls the next patient.
The queue refreshes by polling every 10 seconds (Socket.io can be added later).

## Run
Needs Node 20.6+ and MongoDB (local or Atlas).

Terminal 1:
    cd backend
    npm install
    cp .env.example .env     (Windows: copy .env.example .env)
    npm run seed             creates the doctor login
    npm start

Terminal 2:
    cd frontend
    npm install
    npm run dev              open http://localhost:5173

Doctor login: doctor@clinic.test / doctor123 (demo only, change before deploying)
Patients register from the app.

## Ideas to add next
Socket.io, receptionist role, prescription PDF, admin charts.
