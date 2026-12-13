// TORIO, NATHALIE KATE LALUAN
// IV-BSIT-B
// N4: Basic HTTP Server
// December 2026

const http = require('http');
 
const PORT = 8000;
 
const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Welcome!</h1><p>Name: Nathalie Kate Laluan Torio</p><p>Section: IV-BSIT-B</p>');
  } else if (req.url === '/about') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>About Me</h1><p>BSIT student, learning Node.js</p>');
  } else if (req.url === '/contact') {
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end('<h1>Contact</h1><p>Email: nathalie@gmail.com</p><p>Phone: 09156782356</p>');
  } else {
    res.writeHead(404, { 'Content-Type': 'text/html' });
    res.end('<h1>404</h1><p>Page not found</p>');
  }
});
 
server.listen(PORT, () => {
  console.log('Server is running on port ' + PORT);
});