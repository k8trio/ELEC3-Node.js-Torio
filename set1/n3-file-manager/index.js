// TORIO, NATHALIE KATE LALUAN
// IV-BSIT-B
// N3: File Manager with fs and path
// November 29, 2026

const fs = require('fs');
const path = require('path');
 
// all files live inside the "files" folder next to this program
const filesFolder = path.join(__dirname, 'files');
if (!fs.existsSync(filesFolder)) {
  fs.mkdirSync(filesFolder);
}
 
const command = process.argv[2];
const fileName = process.argv[3];
const text = process.argv[4];
 
function createFile(name, content) {
  const filePath = path.join(filesFolder, name);
  fs.writeFileSync(filePath, content);
  console.log('Created: ' + name);
}
 
function readFile(name) {
  const filePath = path.join(filesFolder, name);
  if (!fs.existsSync(filePath)) {
    console.log('Error: ' + name + ' does not exist.');
    return;
  }
  console.log('--- ' + name + ' ---');
  console.log(fs.readFileSync(filePath, 'utf8'));
}
 
function updateFile(name, content) {
  const filePath = path.join(filesFolder, name);
  if (!fs.existsSync(filePath)) {
    console.log('Error: ' + name + ' does not exist.');
    return;
  }
  fs.appendFileSync(filePath, '\n' + content);
  console.log('Updated: ' + name);
}
 
function deleteFile(name) {
  const filePath = path.join(filesFolder, name);
  if (!fs.existsSync(filePath)) {
    console.log('Error: ' + name + ' does not exist.');
    return;
  }
  fs.unlinkSync(filePath);
  console.log('Deleted: ' + name);
}
 
function listFiles() {
  const allFiles = fs.readdirSync(filesFolder);
  if (allFiles.length === 0) {
    console.log('The files folder is empty.');
    return;
  }
  for (let i = 0; i < allFiles.length; i++) {
    const filePath = path.join(filesFolder, allFiles[i]);
    console.log('Full path : ' + filePath);
    console.log('File name : ' + path.basename(filePath));
    console.log('Extension : ' + path.extname(filePath));
    console.log('Contents  : ' + fs.readFileSync(filePath, 'utf8'));
    console.log('----------------------------');
  }
}
 
switch (command) {
  case 'create':
    if (!fileName || !text) {
      console.log('Usage: node index.js create <filename> "<content>"');
    } else {
      createFile(fileName, text);
    }
    break;
  case 'read':
    readFile(fileName);
    break;
  case 'update':
    if (!fileName || !text) {
      console.log('Usage: node index.js update <filename> "<text to add>"');
    } else {
      updateFile(fileName, text);
    }
    break;
  case 'delete':
    deleteFile(fileName);
    break;
  case 'list':
    listFiles();
    break;
  default:
    console.log('Commands: create, read, update, delete, list');
}
