
function playGame() { 
    let humanScore = 0;
    let computerScore = 0;  
    function play() {
        let randomNumber = Math.floor(Math.random() * 3) + 1;
        function getComputerChoice(randomNumber) {
            if (randomNumber === 1) {
            return("rock")
            } else if (randomNumber === 2) {
            return("paper")
            } else {
            return("scissors")
            }
        };
        let computerChoice = getComputerChoice(randomNumber);
        let input = prompt("What is your choice?");
        let choice = input.toLowerCase();
        function getHumanChoice() {
            if (choice === "rock") {
            return "rock"
            } else if (choice === "paper") {
            return "paper"
            } else if (choice === "scissors") {
            return "scissors"
            }
        };
        let humanChoice = getHumanChoice();
        console.log(humanChoice);
        function playRound(humanChoice, computerChoice) {
            if (humanChoice === "rock" && computerChoice === "paper") {
                computerScore = computerScore + 1
                alert("You lose! Paper beats rock")
            } else if (humanChoice === "rock" && computerChoice === "scissors") {
                humanScore = humanScore + 1
                alert("You win! Rock beats scissors")
            } else if (humanChoice === "paper" && computerChoice === "rock") {
                humanScore = humanScore + 1
                alert("You win! Paper beats rock")
            } else if (humanChoice === "paper" && computerChoice === "scissors") {
                computerScore = computerScore + 1
                alert("You lose! Scissors beat paper")
            } else if (humanChoice === "scissors" && computerChoice === "paper") {
                humanScore = humanScore + 1
                alert("You win! Scissors beat paper")
            } else if (humanChoice === "scissors" && computerChoice === "rock") {
                computerScore = computerScore + 1
                alert("You lose! Rock beats scissors")
            } else if (humanChoice === "rock" && computerChoice === "rock") { 
                alert("Tie! Try again")
            } else if (humanChoice === "paper" && computerChoice === "paper") {
                alert("Tie! Try again")
            } else if (humanChoice === "scissors" && computerChoice === "scissors") {
                alert("Tie! Try again")
            }
        };
        playRound(humanChoice, computerChoice);
        console.log(computerScore);
        console.log(humanScore);
    };
    play();
    play();
    play();
    play();
    play();
};

playGame();