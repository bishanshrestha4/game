let paper = document.getElementById("paper")
let rock = document.getElementById("rock")
let scissor = document.getElementById("scissor")

function paperwin() {
    let random = Math.floor(Math.random() * 3)
    let computer

    if (random === 0) computer = "rock"
    if (random === 1) computer = "paper"
    if (random === 2) computer = "scissor"

    if (computer == "paper") {
        alert("Draw! Computer chose paper");
    }
    else if (computer === "rock") {
        alert("You Win! Computer chose rock")
    }
    else {
        alert("Computer Wins! Computer chose scissor")
    }

}
function rockwin() {
    let random = Math.floor(Math.random() * 3)
    let computer
    if (random === 0) computer = "rock"
    if (random === 1) computer = "paper"
    if (random === 2) computer = "scissor"

    if (computer == "rock") {
        alert("Draw! Computer chose rock");
    }
    else if (computer === "scissor") {
        alert("You Win! Computer chose scissor ")
    }
    else {
        alert("Computer Wins! Computer chose paper")
    }

}
function scissorwin() {
    let random = Math.floor(Math.random() * 3)
    let computer
    if (random === 0) computer = "rock"
    if (random === 1) computer = "paper"
    if (random === 2) computer = "scissor"

    if (computer == "scissor") {
        alert("Draw! Computer chose scissor");
    }
    else if (computer === "paper") {
        alert("You Win! Computer chose paper")
    }
    else {
        alert("Computer Wins! Computer chose rock ")
    }

}
paper.addEventListener("click", paperwin)
rock.addEventListener("click", rockwin)
scissor.addEventListener("click", scissorwin)

