const [, , day] = process.argv;

const dayNumber = day.padStart(2, '0');

const executionPath = `./day${dayNumber}/solution.js`;

console.log(`Day ${day}:`);
import(executionPath);
