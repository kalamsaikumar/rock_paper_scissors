let images=document.querySelectorAll(".image");

let finalMsg=document.querySelector(".final-msg");
let newGameBtn=document.querySelector(".new-game");


let userScore=Number(document.querySelector(".user-score").innerText);
let compScore=Number(document.querySelector(".comp-score").innerText);


let obj={
    0 : "Rock",
    1 : "Paper",
    2 : "Scissors"
}

let flag=true;

let newGame=()=>{
    document.querySelector(".user-score").innerText="0";
    document.querySelector(".comp-score").innerText="0";
    finalMsg.innerText=`Pick Your Move`;
    flag=false;
}

images.forEach((image,index)=>{
    image.addEventListener("click",()=>{
        let computerChoice=Math.floor(Math.random()*3);
        console.log(computerChoice);
        let userChoice=index;
        console.log(userChoice);
        if(userChoice==computerChoice)
        {
            finalMsg.innerText=`It was Draw`;
        }
        else if(
            (computerChoice==0 && userChoice==2) ||
            (computerChoice==2 && userChoice==1) ||
            (computerChoice==1 && userChoice==0)
        )
        {
            compScore++;
            document.querySelector(".comp-score").innerText=compScore;
            finalMsg.innerText=`Computer Wins 😊 , ${obj[computerChoice]} beats ${obj[userChoice]}`;
        }
        else{
            userScore++;
            document.querySelector(".user-score").innerText=userScore;
            finalMsg.innerText=`User Wins 😊 , ${obj[userChoice]} beats ${obj[computerChoice]}`;
        }        
    })
})

newGameBtn.addEventListener("click",newGame);