# N5 - Students REST API
 
A simple API built with the Node.js http module. Data is stored in an array.
Run it with `node server.js` (port 8000).
 
| Method | Endpoint | What it does | Success status |
|--------|----------|--------------|----------------|
| GET | /api/students | Returns all students | 200 |
| GET | /api/students/:id | Returns one student, or a 404 message | 200 / 404 |
| POST | /api/students | Adds a new student from the JSON body | 201 |
| PUT | /api/students/:id | Updates an existing student | 200 |
| DELETE | /api/students/:id | Removes a student | 200 |
 
Example POST body:
 
    { "name": "Ana Lim", "course": "BSIT" }