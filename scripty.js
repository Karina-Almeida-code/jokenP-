

 const result = document.querySelector('.result');
 const humanScore = document.querySelector('.human-score');
 const machineScore = document.querySelector('.machine-score');
 const resetButton = document.querySelector('.reset');

 let humanPoints = 0;
 let machinePoints = 0;


const playHuman = (humanChoice) => {

playTheGame(humanChoice, playMachine());
}

const playMachine  = (machineChoice) => {
  const choices = ['pedra', 'papel', 'tesoura'];
const randomNumber = Math.floor(Math.random() * 3);


  return choices[randomNumber];

}

const playTheGame = (humanChoice, machineChoice) => {   

console.log('Humano; ' + humanChoice + "Máquina: " + machineChoice);

if
    (humanChoice === machineChoice) {
        result.innerHTML = "Empate!";
    }
else if
    (humanChoice === 'pedra' && machineChoice === 'tesoura' ||
     humanChoice === 'papel' && machineChoice === 'pedra' ||
     humanChoice === 'tesoura' && machineChoice === 'papel') {

            humanPoints++;
            humanScore.innerHTML = humanPoints;
        result.innerHTML = "Você venceu!";
    }
else {
        machinePoints++;
        machineScore.innerHTML = machinePoints;
        result.innerHTML = "Você perdeu!";
    }
     

}

const resetGame = () => {
    humanPoints = 0;
    machinePoints = 0;
    humanScore.innerHTML = humanPoints;
    machineScore.innerHTML = machinePoints;
    result.innerHTML = "";
}