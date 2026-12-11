// Week 14 Friday · Exercise 2 — module.exports vs exports
exports.add = (a, b) => a + b;        // OK: adds a property to module.exports
exports.sub = (a, b) => a - b;        // OK

// exports = { mul: (a, b) => a * b }; // WRONG: breaks the link, nothing exported
