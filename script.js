const humanScore = 0;
const computerScore = 0;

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

let computer = getComputerChoice(); // Calls the getComputerChoice function and stores its value inside a string
let human = getHumanChoice(); // Calls the getHumanChoice function and stores its value inside a string

function playRound(computerChoice, humanChoice) {
  if (humanChoice === computerChoice) {
    console.log("It's a tie!");
  } else if (
    (humanChoice === "Rock" && computerChoice === "Scissors") ||
    (humanChoice === "Paper" && computerChoice === "Rock") ||
    (humanChoice === "Scissors" && computerChoice === "Paper")
  ) {
    console.log(`You win! ${humanChoice} beats ${computerChoice}!`);
  } else {
    console.log(`You lose! ${computerChoice} beats ${humanChoice}!`);
  }
} // This function compares the two values computer and human and outputs the result after depending on the condition met

console.log(playRound(computer, human));
