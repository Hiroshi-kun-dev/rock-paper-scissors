function getComputerChoice() {
  const choices = ["Rock", "Paper", "Scissors"];
  let computah = Math.floor(Math.random() * choices.length); // Used a built-in function to choose a random number depending on the length of the array and then uses that as an index for random output
  return choices[computah];
}

function getHumanChoice() {
  let userInput = prompt("Enter your choice: ", "");
  let input =
    userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase(); // Takes the user's input and make sure its uniformity by capitalizing the first letter and the rest at lowercase for consistency
  return input;
}

console.log(getHumanChoice());
