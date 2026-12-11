// Week 14 Friday · Exercise 1 — readFileSync blocks, readFile does not
const fs = require('fs');

console.log('1. start');
const text = fs.readFileSync(__filename, 'utf8');            // waits here
console.log(`2. readFileSync finished (${text.length} characters)`);

fs.readFile(__filename, 'utf8', (err, data) => {              // does not wait
  console.log(`4. readFile callback finished (${data.length} characters)`);
});
console.log('3. this line runs BEFORE the async read finishes');
