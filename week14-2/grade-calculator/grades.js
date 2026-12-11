// Week 14 Friday practice challenge: Student Grade Calculator CLI
// Reads students.json, works out each average and letter grade,
// writes the results to grades.json and prints a table.
// Run with: node grades.js
const fs = require('fs/promises');
const path = require('path');

const INPUT = path.join(__dirname, 'students.json');
const OUTPUT = path.join(__dirname, 'grades.json');

function letterGrade(avg) {
  if (avg >= 90) return 'A';
  if (avg >= 80) return 'B';
  if (avg >= 70) return 'C';
  if (avg >= 60) return 'D';
  return 'F';
}

// Works out the average and letter grade for every student
function calculate(students) {
  return students.map(({ name, scores }) => {
    const average = scores.reduce((sum, n) => sum + n, 0) / scores.length;
    const rounded = Math.round(average * 10) / 10;
    return { name, scores, average: rounded, grade: letterGrade(rounded) };
  });
}

async function main() {
  try {
    const students = JSON.parse(await fs.readFile(INPUT, 'utf8'));
    const results = calculate(students);

    await fs.writeFile(OUTPUT, JSON.stringify(results, null, 2) + '\n');

    console.log('Name    | Scores     | Average | Grade');
    console.log('--------+------------+---------+------');
    for (const r of results) {
      console.log(`${r.name.padEnd(7)} | ${r.scores.join(',').padEnd(10)} | ${r.average.toFixed(1).padStart(7)} | ${r.grade}`);
    }
    console.log(`\nSaved ${results.length} results to grades.json`);
  } catch (err) {
    console.error('Error:', err.message);
    process.exitCode = 1;
  }
}

// Run as a CLI with `node grades.js`; server.js reuses calculate() and letterGrade()
if (require.main === module) main();

module.exports = { calculate, letterGrade, INPUT, OUTPUT };
