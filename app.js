let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");


choices.forEach((choice) => {
    choice.addEventListener("click",()=>{
     const userChoice = choice.getAttribute("id");
     playGame(userChoice);
    });
});

const playGame = (userChoice)=>{
    console.log("user choice = ", userChoice);
    const compChoice = genCompChoice();
    console.log("Comp Choice = ", compChoice);

    if(userChoice === compChoice){
        //draw
        drawGame();
    }
    else
    {
        let userWin =true;
        if(userChoice ==="rock"){
            //comp--> scissor, paper
            userWin= compChoice === "paper" ? false :true;
        }
        else if (userChoice ==="papaer"){ // rock,scissors
            userWin= compChoice === "scissors" ? false :true;
        }
        else{
            userWin= compChoice === "rock" ? false :true;
        }

      showWinner(userWin, userChoice, compChoice);
    }
}

const genCompChoice = ()=>{
   const options =["rock", "paper", "scissors"];
   const randId =Math.floor(Math.random()*3);
   return options[randId];
}

const drawGame = ()=> {
    console.log(" Game was draw");
    msg.innerText="Game was draw. Play Again"
     msg.style.backgroundColor = "skyblue"
     //msg.style.color = "black";
}

const showWinner = (userWin, userChoice, compChoice)=>{
     if(userWin){
        userScore++;
        userScorePara.innerText=userScore;
        console.log("user winner");
        msg.innerText=`Congrats!You Win. your ${userChoice} beats ${compChoice}`
        msg.style.backgroundColor = "green"
     }
     else{
        compScore++;
        compScorePara.innerText=compScore;
        console.log("Computer winner");
        msg.innerText=`Sorry!You Lose. ${compChoice} beats your ${userChoice}`
        msg.style.backgroundColor = "red"
     }
}

