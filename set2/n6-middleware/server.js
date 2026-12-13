// TORIO, NATHALIE KATE LALUAN
// IV-BSIT-B
// Activity: N6 -  Middleware
// December 2026    

const http = require('http');
 
const PORT = 8000;
 
// data is kept in an array (no database needed)
let students = [
  { id: 1, name: 'Juan Dela Cruz', course: 'BSIT' },
  { id: 2, name: 'Maria Santos', course: 'BSIT' },
  { id: 3, name: 'Pedro Reyes', course: 'BSCS' },
];
let nextId = 4;

function logger(req, res, next) {
  console.log(`[${new Date().toLocaleString()}] ${req.method} ${req.url}`);
  next();
}
 
// helper: send a JSON response
function sendJSON(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}
 
// helper: read the request body and return it as an object
function readBody(req, callback) {
  let body = '';
  req.on('data', (chunk) => {
    body += chunk.toString();
  });
  req.on('end', () => {
    try {
      callback(null, JSON.parse(body));
    } catch (error) {
      callback(error, null);
    }
  });
}
 
const server = http.createServer((req, res) => {
  // '/api/students/2'.split('/') -> ['', 'api', 'students', '2']
  const parts = req.url.split('/');
  const id = parts[3] ? Number(parts[3]) : null;
 
  if (parts[1] !== 'api' || parts[2] !== 'students') {
    return sendJSON(res, 404, { message: 'Route not found' });
  }
 
  // GET /api/students
  if (req.method === 'GET' && id === null) {
    sendJSON(res, 200, students);
 
  // GET /api/students/:id
  } else if (req.method === 'GET') {
    const student = students.find((s) => s.id === id);
    if (student) {
      sendJSON(res, 200, student);
    } else {
      sendJSON(res, 404, { message: 'Student not found' });
    }
 
  // POST /api/students
  } else if (req.method === 'POST' && id === null) {
    readBody(req, (error, data) => {
      if (error || !data.name || !data.course) {
        return sendJSON(res, 400, { message: 'Send JSON with name and course' });
      }
      const newStudent = { id: nextId, name: data.name, course: data.course };
      nextId++;
      students.push(newStudent);
      sendJSON(res, 201, newStudent);
    });
 
  // PUT /api/students/:id
  } else if (req.method === 'PUT' && id !== null) {
    const student = students.find((s) => s.id === id);
    if (!student) {
      return sendJSON(res, 404, { message: 'Student not found' });
    }
    readBody(req, (error, data) => {
      if (error) {
        return sendJSON(res, 400, { message: 'Invalid JSON' });
      }
      if (data.name) student.name = data.name;
      if (data.course) student.course = data.course;
      sendJSON(res, 200, student);
    });
 
  // DELETE /api/students/:id
  } else if (req.method === 'DELETE' && id !== null) {
    const student = students.find((s) => s.id === id);
    if (!student) {
      return sendJSON(res, 404, { message: 'Student not found' });
    }
    students = students.filter((s) => s.id !== id);
    sendJSON(res, 200, { message: 'Student deleted' });
 
  } else {
    sendJSON(res, 405, { message: 'Method not allowed' });
  }
});
 
server.listen(PORT, () => {
  console.log('API running on http://localhost:' + PORT);
});
