let mode=document.querySelector("#mode");
let body=document.querySelector("body");
currMode="light";
mode.addEventListener("click",()=>{
    if(currMode==="light"){
        currMode="dark";
        body.classList.add("dark");
        body.classList.remove("light");
    }
    else{
        currMode="light";
        body.classList.add("light");
        body.classList.remove("dark");
    }
    console.log(currMode);
});


let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector(".msg");
const userSorePara=document.querySelector("#user-score");
const compSorePara=document.querySelector("#comp-score");

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const choiceId=choice.getAttribute("id");
        playGame(choiceId);
    });
});

const getcompChoice=()=>{
    const options=["rock","paper","scissor"];
    const rndId=Math.floor(Math.random()*3);
    return options[rndId];
}

const playGame=(userChoice)=>{
    const compChoice=getcompChoice();

    if(userChoice===compChoice){
        msg.innerText="Game was draw. Play again!";
        msg.style.backgroundColor="darkblue";
    }
    else{
        let win=true;
        if(userChoice==="rock"){
            win= compChoice==="paper" ?false :true; //paper,scissor
        }
        else if(userChoice==="paper"){
            win= compChoice==="scissor" ?false :true; //rock,scissor
        }
        else{ //scissor
            win= compChoice==="rock" ?false :true; //rock,paper
        }
        if(win){
            userScore++;
            userSorePara.innerText=userScore;
            msg.innerText=`You Win! Your ${userChoice} beats ${compChoice}`;
            msg.style.backgroundColor="green";
        }
        else{
            compScore++;
            compSorePara.innerText=compScore;
            msg.innerText=`You lost! ${compChoice} beats your ${userChoice}`;
            msg.style.backgroundColor="red";
        }
    }
}