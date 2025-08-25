let buttons = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".resetBtn");
let newBtn = document.querySelector(".newBtn");
let msgContainer = document.querySelector(".msgContainer");
let msg = document.querySelector("#msg");


let turno = true;

let winningPatterns = [[0, 1, 2],[3, 4, 5],[6, 7, 8],[0, 3, 6],[1, 4, 7],[2, 5, 8],[0, 4, 8],[2, 4, 6]];


let resetGame = () => {
    turno = true;
    enableButtons();
    msgContainer.classList.add("hide");
    buttons.forEach((box) => {
        box.style.backgroundColor = "";
    resetBtn.style.display = "inline";
    })

// buttons.forEach((box) => {
//     if(pos1Val && pos2Val && pos3Val !== pos1Val) {
//         console.log("match is draw");
//     }

    
// });
    
}


const colorChange =(() => {
     buttons.addEventListener("mouseover",() => {
        buttons.style.background = "red";
    })

})


buttons.forEach((box) => {
    box.addEventListener("click",() => {
        if(turno === true) {
            box.innerText = "o";
            box.style.color = "#31081f";
            box.style.backgroundColor = "#a3cef1";
            turno = false;
            box.disabled = true;
            
        } else {
            box.innerText = "x";
            box.style.color = "#09263D";
            box.style.backgroundColor = "#959EC9";
            turno = true;
            box.disabled = true;
        
        }

        checkWinner();
    })
})



const disableButtons = () => {
    for(let box of buttons) {
        box.disabled = true;
        
    }
}


const enableButtons = () => {
    for(let box of buttons) {
        box.disabled = false;
        box.innerText = "";
    }    
}

const showWinner = (winner) => {
    msg.innerText = `congratulations, winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableButtons();
    
}


const checkWinner = () => {
    for (let pattern of winningPatterns) {
        pos1Val = buttons[pattern[0]].innerText,
        pos2Val = buttons[pattern[1]].innerText,
        pos3Val = buttons[pattern[2]].innerText;

        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
            showWinner(pos1Val);
            disableButtons();
            resetBtn.style.display = "none";
             
                
            }
        }
    }
}

resetBtn.addEventListener("click",resetGame);
newBtn.addEventListener("click",resetGame);
  


// buttons.EventListener("mouseover",() => {
// box.style.backgroundColor = "red";
// })
