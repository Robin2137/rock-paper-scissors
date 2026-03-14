let humanScore = 0;
let computerScore = 0;
let winnerAnnouncement = document.querySelector(".winner");
winnerAnnouncement.style.color = "purple"
let score = document.querySelector(".score");
score.style.color = "blue";
const buttonsContainer = document.querySelector("#buttonsContainer");
const result = document.querySelector(".result");
result.style.color = " darkBlue "



function playRound (humanChoice, computerChoice){
    let theWinner;

    if ((humanChoice === "Rock") && (computerChoice === "Scissors") || 
        (humanChoice === "Scissors") && (computerChoice === "Paper") ||
        (humanChoice === "Paper") && (computerChoice === "Rock")){
        theWinner = `YOU WIN! You : ${humanChoice} - Computer : ${computerChoice}`
        score.textContent = ` Score : ( Your Score : ${++ humanScore}  "VS"  Computer : ${computerScore})` 
        if (humanScore === 5 || computerScore === 5){
            if (humanScore > computerScore){
                winnerAnnouncement.textContent = "You Won This Round";
            }
            else if (humanScore < computerScore){
                winnerAnnouncement.textContent = "You Lost This Round";
            }
            humanScore = 0
            computerScore = 0
        }
        else if (humanScore < 5 && computerScore < 5){
            winnerAnnouncement.textContent = "";
        }
    }

    else if ((humanChoice === "Paper") && (computerChoice === "Scissors") ||
            (humanChoice === "Scissors") && (computerChoice === "Rock") ||
            (humanChoice === "Rock") && (computerChoice === "Paper")){
            theWinner = `YOU LOST ! You : ${humanChoice} - Computer : ${computerChoice} (${computerChoice} beats ${humanChoice})`
            score.textContent = ` Score : ( Your Score : ${humanScore}  "VS"  Computer : ${++computerScore})` 
        if (humanScore === 5 || computerScore === 5){
            if (humanScore > computerScore){
                winnerAnnouncement.textContent = "You Won The Last Round";
            }
            else if (humanScore < computerScore){
                winnerAnnouncement.textContent = "You Lost This Round";
            }
            humanScore = 0
            computerScore = 0;
        }
        else if (humanScore < 5 && computerScore < 5){
        winnerAnnouncement.textContent = "";
        }
    }

    else if((humanChoice === "Paper") && (computerChoice === "Paper") ||
            (humanChoice === "Scissors") && (computerChoice === "Scissors") || 
            (humanChoice === "Rock" && computerChoice === "Rock")){
            theWinner = `A tie You : ${humanChoice} - Computer : ${computerChoice}`
            score.textContent = ` Score : ( Your Score : ${humanScore}  "VS"  Computer : ${computerScore})` 
            winnerAnnouncement.textContent = "";
    }

    result.textContent = theWinner
}



buttonsContainer.addEventListener("click", (event) => {
    let target = event.target; 

    switch (target.id) {
        case "rock" :
            userChoice = "Rock";
            playRound(userChoice, getComputerChoice())
            break
        case "paper" :
            userChoice = "Paper";
            playRound(userChoice, getComputerChoice())
            break 
        case "scissors":
            userChoice = "Scissors"
            playRound(userChoice, getComputerChoice())
    }
})


function getComputerChoice () {
    let randomNumber = Math.floor(Math.random() * 3 + 1);

    let randomChoice;
    if (randomNumber === 1){
        randomChoice = "Rock";
    }

    else if (randomNumber === 2) {
        randomChoice = "Paper";
    }

    else {
        randomChoice = "Scissors";
    }
    
    return randomChoice
}
