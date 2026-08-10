function getComputerChoice() {
  const choices = ["Rock", "Paper", "Scissors"];
  let computah = Math.floor(Math.random() * choices.length);
  return choices[computah];
}

console.log(getComputerChoice());
