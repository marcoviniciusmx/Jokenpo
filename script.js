const result = document.querySelector(".result")
const myScore = document.querySelector(".my-score-counter")
const machineScore = document.querySelector(".machine-score-counter")
const choicesDisplay = document.querySelector(".choices")

const EMOJIS = {
    rock: "🪨",
    paper: "📄",
    scissors: "✂️"
}

const GAME_OPTIONS = {
    ROCK: 'rock',
    PAPER: 'paper',
    SCISSORS: 'scissors'
}

let myScoreCounter = 0
let machineScoreCounter = 0

const playerHuman = (humanChoice) => {

    const machineChoice = playerMachine()

    const choicesArray = Object.values(GAME_OPTIONS)

    result.textContent = "Jo..."

    setTimeout(() => {
        result.textContent = "Ken..."
    }, 2000)

    setTimeout(() => {
        result.textContent = "PÔ!"
    }, 4000)

    // 🎰 Animação de sorteio da máquina
    const interval = setInterval(() => {

        const random =
            choicesArray[Math.floor(Math.random() * choicesArray.length)]

        choicesDisplay.textContent =
            `Você: ${EMOJIS[humanChoice]} | Siri: ${EMOJIS[random]}`

    }, 100)

    setTimeout(() => {

        clearInterval(interval)

        setTimeout(() => {
            playerWin(humanChoice, machineChoice)
        }, 1000)

    }, 5000)
}

const playerMachine = () => {

    const choices = [GAME_OPTIONS.ROCK, GAME_OPTIONS.PAPER, GAME_OPTIONS.SCISSORS]
    const randomNumber = Math.floor(Math.random() * 3)

    return choices[randomNumber]

}

const playerWin = (human, machine) => {
    console.log(human, machine)

    if (human === machine) {
        result.textContent =
            `Empate! ${EMOJIS[human]} vs ${EMOJIS[machine]} — ninguém levou essa!`
    } else if (
        (human === GAME_OPTIONS.ROCK && machine === GAME_OPTIONS.SCISSORS) ||
        (human === GAME_OPTIONS.PAPER && machine === GAME_OPTIONS.ROCK) ||
        (human === GAME_OPTIONS.SCISSORS && machine === GAME_OPTIONS.PAPER)
    ) {
        myScoreCounter++
        myScore.textContent = myScoreCounter

        result.textContent =
            `Você venceu! ${EMOJIS[human]} supera ${EMOJIS[machine]}! 🔥`

        result.classList.remove("win-glow")
        void result.offsetWidth
        result.classList.add("win-glow")

        setTimeout(() => {
            result.classList.remove("win-glow")
        }, 1200)
    } else {
        machineScoreCounter++
        machineScore.textContent = machineScoreCounter
        result.textContent =
            `Siri venceu! ${EMOJIS[machine]} derrota ${EMOJIS[human]} | 🤖`
    }

    choicesDisplay.textContent =
        `Você: ${EMOJIS[human]} | Siri: ${EMOJIS[machine]}`
}

const reset = () => {
    myScoreCounter = 0
    machineScoreCounter = 0

    myScore.textContent = 0
    machineScore.textContent = 0

    result.textContent = ""
    choicesDisplay.textContent = ""
}

