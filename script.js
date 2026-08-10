let humanScore = 0;
let computerScore = 0;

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

function playRound() {
  let computerChoice = getComputerChoice(); // Calls the getComputerChoice function and stores its value inside a string
  let humanChoice = getHumanChoice(); // Calls the getHumanChoice function and stores its value inside a string

  if (humanChoice === computerChoice) {
    console.log("It's a tie!");
  } else if (
    (humanChoice === "Rock" && computerChoice === "Scissors") ||
    (humanChoice === "Paper" && computerChoice === "Rock") ||
    (humanChoice === "Scissors" && computerChoice === "Paper")
  ) {
    console.log(`You win! ${humanChoice} beats ${computerChoice}!`);
    humanScore++; // increments humanScore
  } else {
    console.log(`You lose! ${computerChoice} beats ${humanChoice}!`);
    computerScore++; // increments computerScore
  }
} // This function compares the two values computer and human and outputs the result after depending on the condition met

function playGame() {
  for (let i = 0; i < 5; i++) {
    playRound();
  }

  if (humanScore > computerScore) {
    console.log("You win!");
  } else if (humanScore < computerScore) {
    console.log("You lose :(");
  } else console.log("Tie!");
}

playGame();
