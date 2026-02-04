let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
     const msg= document.querySelector("#msg");
     const userscore=document.querySelector("#User-score");
     const compscore=document.querySelector("#comp-score");

     const generateCompChoice=()=>{
        const optins=["rock","paper","scessor"];
        const ranIdx=Math.floor(Math.random()*3);
        return optins[ranIdx];
     } 
      
     const showWinner=(userWin)=>{
        if(userWin){
            console.log("You won");
            msg.innerText="You Won";
            userScore++;
            userscore.innerText=userScore;
        }else{
            console.log("ohh you lose!");
            msg.innerText="You Lose";
            compScore++;
            compscore.innerText=compScore;
        }
     }

    const playgame=(userchoice)=>{
       console.log("user choice is ",userchoice);
        
       //generating computer choice
         const compChoice=generateCompChoice();
         console.log("comp choice is ",compChoice);

         //case
         if(userchoice===compChoice){
            console.log("Draw Game ");
            msg.innerText="arreh! Draw  ! play Again";
         }else{
            let userWin=true;
            if(userchoice==="rock"){
               userWin= compChoice==="paper"?false:true;
            }else if(userchoice==="paper"){
               userWin= compChoice==="scessor"?false:true;
            }else {
            userWin=compChoice==="rock"?false:true;
            
           }
           showWinner(userWin);
         }
    }



    choices.forEach((choice) => {
        let userChoice=choice.getAttribute("id");
        choice.addEventListener("click",()=>{
          
          playgame(userChoice);
        });
    });

