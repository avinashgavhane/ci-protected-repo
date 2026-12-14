function greet(name) {
  return `Hello, ${name}! Welcome to the CI-protected repository.`;
}

console.log(greet("Developer"));
module.exports = { greet };
