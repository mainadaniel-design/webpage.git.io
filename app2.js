// =========================
// DOM Elements
// =========================
const computerChoiceDisplay = document.getElementById('computer-choice')
const userChoiceDisplay = document.getElementById('user-choice')
const resultDisplay = document.getElementById('result')

// =========================
// Sounds
// Make sure these files exist in the same folder
// =========================
const winSound = new Audio('lose.mp3')
const loseSound = new Audio('win.mp3')

// =========================
// Game Setup
// =========================
const possibleChoices = document.querySelectorAll('button')
let userChoice
let computerChoice

// Handle button clicks
possibleChoices.forEach(choice => {
  choice.addEventListener('click', (e) => {
    userChoice = e.target.id
    userChoiceDisplay.textContent = userChoice
    generateComputerChoice()
    getResult()
  })
})

// =========================
// Generate Computer Choice
// =========================
function generateComputerChoice() {
  const randomNumber = Math.floor(Math.random() * possibleChoices.length)

  if (randomNumber === 0) computerChoice = 'rock'
  if (randomNumber === 1) computerChoice = 'paper'
  if (randomNumber === 2) computerChoice = 'scissors'

  computerChoiceDisplay.textContent = computerChoice
}

// =========================
// Calculate Result, Play Sounds, Trigger Mood/Animations
// =========================
function getResult() {
  if (computerChoice === userChoice) {
    // Draw
    resultDisplay.textContent = "It's a draw😋😏🙄"
    document.body.className = 'draw'
    // optional: no sound for draw
  }
  else if (
    (computerChoice === 'rock' && userChoice === 'scissors') ||
    (computerChoice === 'paper' && userChoice === 'rock') ||
    (computerChoice === 'scissors' && userChoice === 'paper')
  ) {
    // User loses
    resultDisplay.textContent = 'You lose🫨🫨😟'
    document.body.className = 'lose'
    loseSound.play()  // play losing sound
  } else {
    // User wins
    resultDisplay.textContent = 'You win🤩🤩'
    document.body.className = 'win'
    showWinFan()       // Confetti/fan animation
    winSound.play()    // play winning sound
  }
}


// =========================
// Fan/Confetti Animation
// =========================
function showWinFan() {
  for (let i = 0; i < 10; i++) {
    const fan = document.createElement('div')
    fan.classList.add('fan')
    fan.textContent = '🎉'
    fan.style.left = Math.random() * window.innerWidth + 'px'
    document.body.appendChild(fan)

    fan.addEventListener('animationend', () => fan.remove())
  }
}
