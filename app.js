function greet(name) {
  return `Hi ${name}! Updated from the feature branch.`;
}

console.log(greet("Developer"));
module.exports = { greet };

