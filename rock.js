let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const meassage = document.querySelector("#msg");
// update our valu
const userValuePara= document.querySelector("#user-score");
const compValuePara= document.querySelector("#comp-score");

const drawGame=() =>{
    console.log("Match Draw");
    meassage.innerText="Match Draw";
    meassage.style.backgroundColor= "#0f0f65";
}

const showWinner = (userWin) =>{
    if(userWin){
        userScore++;
        userValuePara.innerText = userScore;

        console.log("You Win!");
        meassage.innerText="You Win";
        meassage.style.backgroundColor= "green";
    }else{
        compScore++;
        compValuePara.innerText = compScore;
        meassage.innerText="You Loss";
        meassage.style.backgroundColor= "red";
    }
}

// computer action randomly
const genCompChoice=() =>{
    const options= ["rock","paper", "scissors"];
    const randIdx= Math.floor(Math.random() * 3);
    return options[randIdx];
}

// both the choices 
const playGame= (userChoice) =>{
    console.log("User choice =", userChoice);
    const CompChoice = genCompChoice();
    console.log("Comp choice =", CompChoice);

    // this for score
    if(userChoice === CompChoice){
        drawGame();   //draw Game
    }else {
        let userWin = true;
        if(userChoice === "rock"){
            //scissors, paper
            userWin= CompChoice === "paper" ? false : true;
        }else if(userChoice === "paper"){
            userWin= CompChoice === "scissors" ? false: true;

        }else{
            //com= rock or paper
            userWin=CompChoice === "rock"? false: true;
        }
        showWinner(userWin);
    }


};

// user action

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice= choice.getAttribute("id");
        // console.log("choice was clicked", choiceId);
        playGame(userChoice);

    });

});