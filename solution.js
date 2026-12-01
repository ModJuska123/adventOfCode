
const fs = require('fs');

const input = fs.readFileSync('input.txt', 'utf8');

const ids = input.trim().split(/\s+/).map(Number);

const frequency = new Map();

for (const id of ids) {
    frequency.set(id, (frequency.get(id) || 0) + 1);
}

const topThree = [...frequency.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3);

const result = topThree.reduce(
    (product, [id]) => product * id,
    1
);

console.log('Trys dažniausi ID:');
console.log(topThree);

console.log('Galutinis atsakymas:', result);
