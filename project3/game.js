
const output=document.getElementById("output");
const secretNumber = Math.floor(Math.random() * 100) + 1;
let chances = 10;
console.log(secretNumber);

function guess(){
    chances--;
    let number = document.getElementById("guess").value;

    if(number == secretNumber){
        window.location.href = "win.html";
    }
    else if (chances === 0) {
        window.location.href = "lose.html";
    }
    else {
        if (number > secretNumber) {
          output.innerHTML = "Too high!";
        } else {
          output.innerHTML = "Too low!" ;
        }
      }
      document.getElementById("li").innerHTML = chances;

}
