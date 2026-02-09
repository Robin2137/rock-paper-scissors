/*Create a function called getComputerChoice*/
/*inside the getComputerChoice*/
    /*assigning math.random to a variable*/
    /*return the value*/
    /*create Variable called randomChoice that will store the random choice*/
    /*Create if conditional statement*/
    /*If random equals one then assign randomChoice to Rock */
    /*If random equals two then assign randomChoice to paper*/
    /*If random equals three then assign randomChoice to Scissors*/

/*Create a new function called getHumanChoice that gets a choice from the user*/
/*Inside the getHumanChoice function*/
    /*Create an if condition inside the getHumanChoice function*/
    /*If the user typed one of the available choices then return it*/
    /*If the user typed something else then return a message that tell him to chose of the three available options*/

/*Create two new variables (humanScore & computerScore) and initialize them to 0*/

/*Create a new function called playRound that takes humanChoice and computerChoice choices as parameters*/
/*Inside the playRound function*/
    /*Use an if condition to decide who will win and under any conditions*/
    /*Increment humanScore by one if the user won the round*/
    /*Increment computerScore by one if the computer won*/
/*create an new function called playGame*/
    /*Use for loop to call the playRound function 5 times*/
    /*Pass getHumanChoice function and getComputerChoice functions as arguments to playRound function*/
    /*Pass a prompt as argument to get the user choice to the getHumanChoice function*/
    /*turn the user choice to lowercase so that case won't matter*/

let humanScore = 0;
let computerScore = 0;



function playGame (){
    let numberOfRounds = 1;
    for (round = 1; round <= 5; ++ round){
        console.log(`Round Number ${numberOfRounds ++}`)
        playRound(getHumanChoice(prompt("Rock, Paper, or Scissors?").toLocaleLowerCase()), getComputerChoice())
    }
}

function playRound (humanChoice, computerChoice){
    let theWinner;
    if ((humanChoice === "Rock") && (computerChoice === "Scissors") || 
        (humanChoice === "Scissors") && (computerChoice === "Paper") ||
        (humanChoice === "Paper") && (computerChoice === "Rock")){
        theWinner = `YOU WIN!"  ${++ humanScore}  "VS"   ${computerScore} ` 
    }
    else if ((humanChoice === "Paper") && (computerChoice === "Scissors") ||
             (humanChoice === "Scissors") && (computerChoice === "Rock") ||
             (humanChoice === "Rock") && (computerChoice === "Paper")){
             theWinner = `YOU LOST (${computerChoice} beats ${humanChoice}) ${humanScore} Vs ${++ computerScore}`
    }
    else if((humanChoice === "Paper") && (computerChoice === "Paper") ||
            (humanChoice === "Scissors") && (computerChoice === "Scissors") || 
            (humanChoice === "Rock" && computerChoice === "Rock")){
            theWinner = `A tie ${humanScore} ${computerScore}`
    }
    console.log(theWinner)
}



function getHumanChoice (input) {
    let userChoice ;
    if (input === "rock"){
        userChoice =  "Rock"
    }
    else if (input === "paper") {
        userChoice = "Paper"
    }
    else if (input === "scissors"){
        userChoice = "Scissors"
    }
    else {
        userChoice = ("Chose between Rock, Paper, and Scissor next time please!")
    }
    console.log (`You : ${userChoice}`)
    return userChoice
}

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
    console.log(`Computer :  ${randomChoice}`)
    return randomChoice
}
playGame()