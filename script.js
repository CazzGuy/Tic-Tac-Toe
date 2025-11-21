const input = document.querySelectorAll(".text-content")
const btn = document.getElementById('reset-btn')
const players = ['X', 'O']

let player = players[0]


const winning_combinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
]

for(let i = 0; i<input.length; i++) {
    input[i].addEventListener('click', () =>{
        if(input[i].textContent != '') return
        input[i].textContent = player
        if(checkWin(player)) {
            alert(`Game is over ${player} have won`)
            return
        }
        if(checkTie()) {
            alert(`Game's over. It's a tie`)
            return
        }
        player = (player === players[0]) ? player = players[1] : player = players[0] 
        
    })
}

btn.addEventListener('click', reset)

function checkWin(player) {
    for(let i = 0; i<winning_combinations.length; i++) {
        const[a,b,c] = winning_combinations[i];
        if(input[a].textContent === player && input[b].textContent === player && input[c].textContent === player) {
            return true;
        }
    }

    return false;
}

function checkTie() {
    for(let i = 0; i<input.length; i++) {
        if(input[i].textContent === '') return false
    }
    
    return true
}


function reset() {
    for(let i = 0; i<input.length; i++) {
        input[i].textContent = ''
    }
}


