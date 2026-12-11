// Week 14 Friday · Exercise 3 — list every file in the current folder with its size
const fs = require('fs/promises');
const path = require('path');

async function listFiles() {
  const names = await fs.readdir('.');
  for (const name of names) {
    const stat = await fs.stat(path.join('.', name));
    if (stat.isFile()) {
      console.log(`${name}: ${stat.size} bytes`);
    }
  }
}

listFiles().catch((err) => console.error('Could not read folder:', err.message));
