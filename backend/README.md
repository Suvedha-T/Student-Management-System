# Student Management Backend

Node.js + Express + MongoDB (Mongoose). Requires Node 20.19 or newer and MongoDB (local or Atlas).

## Run

    cd backend
    npm install
    cp .env.example .env     # Windows: copy .env.example .env
    npm run seed             # optional: DELETES all data, then loads the sample data
    npm run dev

API: http://localhost:5000/api (check /api/health).

For MongoDB Atlas, set `MONGODB_URI` in `.env` to your Atlas connection string and allow your IP under Network Access.

## Endpoints

Each resource supports `GET /`, `GET /:id`, `POST /`, `PUT /:id`, `DELETE /:id`.

| Base path | ID | Body fields |
|---|---|---|
| /api/students | number | rollNo, name, email, phone, gender, dob, department, year, cgpa, attendance, address |
| /api/subjects | number | code, name, department, year, credits, faculty |
| /api/attendance | `<date>_<subjectId>` | date, subjectId, statuses `{ "1": "P", "2": "A" }` |
| /api/marks | `<exam>_<subjectId>` (URL-encode the space) | exam, subjectId, marks `{ "1": 42 }` |

`PUT` changes only the fields you send; `statuses` and `marks` are replaced as a whole.

## Status codes

200 OK, 201 created, 400 invalid input, 404 not found, 409 duplicate, 500 server error, 503 database unavailable (health check).

## Behaviour

- Deleting a subject also deletes its attendance and marks.
- Deleting a student also removes them from attendance and marks.
- There is no login: anyone who can reach the server can change data. Add authentication before deploying publicly.
