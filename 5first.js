let gameNum=25;
let UserNum=prompt("Guess the game number:");
while(UserNum!=gameNum){
    UserNum=prompt("You have entered wrong num,Guess again:");
    console.log("Congratulation you have entered the right number");
}
