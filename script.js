const input = document.getElementById("guessNum");
const submit = document.getElementById("submitGuess");
const message = document.getElementById("guessMessage");
function guessingNumber() {
    let random = Math.floor(Math.random() * 10) + 1;
    let guess = Number(input.value)
    if(input.value == "" || isNaN(guess)){
        message.textContent = 'Please guess or enter a valid number'
        message.style.color = 'orange';
        return;
    };
    if(guess == random){
        message.textContent = "Bravoo 🤩";
        message.style.color = 'blueviolet';
        setTimeout(()=>{
            random = Math.floor(Math.random() * 10) + 1;
            message.textContent = "";
            input.value = "";
        },1000);
        
    } else{
        message.textContent = "Wrong 🙂! Try again";
        message.style.color = 'red';
    };
};