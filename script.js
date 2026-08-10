function getComputerChoice() {
  const choices = ["Rock", "Paper", "Scissors"];
  let computah = Math.floor(Math.random() * choices.length);
  return choices[computah];
}

function getHumanChoice() {
  let userInput = prompt("Enter your choice: ", "");
  let input =
    userInput.charAt(0).toUpperCase() + userInput.slice(1).toLowerCase();
  return input;
}

console.log(getHumanChoice());
