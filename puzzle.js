window.addEventListener("DOMContentLoaded", () => {

    const bgMusic = document.getElementById("bgMusic");

    let musicStarted = false;

    document.addEventListener("click", function () {

        if (!musicStarted) {

            bgMusic.play().catch(() => {});
            musicStarted = true;

            const hint = document.getElementById("musicHint");
            if (hint) {
                hint.style.display = "none";
            }

        }

    }, { once: true });

});
const SIZE = 4;
const IMAGE = "images/sister.png";

const board = document.getElementById("board");
const piecesContainer = document.getElementById("pieces");

let pieces = [];
let placed = 0;
let timer = 0;
let interval;

// ---------------- START ----------------

window.onload = () => {

    createBoard();

    createPieces();

    startTimer();

};

// ---------------- BOARD ----------------

function createBoard(){

    for(let i=0;i<SIZE*SIZE;i++){

        const cell=document.createElement("div");

        cell.className="cell";

        cell.dataset.index=i;

        board.appendChild(cell);

    }

}

// ---------------- PIECES ----------------

function createPieces(){

    let order=[];

    for(let i=0;i<SIZE*SIZE;i++){

        order.push(i);
        

    }

    shuffle(order);

    order.forEach(index=>{

        const piece=document.createElement("div");

        piece.className="piece";

        piece.draggable=true;

        piece.dataset.correct=index;

        let x=index%SIZE;

        let y=Math.floor(index/SIZE);

        piece.style.backgroundImage=`url(${IMAGE})`;

        piece.style.backgroundPosition=
        `${x*33.333}% ${y*33.333}%`;

        piece.style.backgroundSize=`${SIZE*100}% ${SIZE*100}%`;

        piecesContainer.appendChild(piece);

        pieces.push(piece);

    });
    enableDrag();

}

// ---------------- SHUFFLE ----------------

function shuffle(arr){

    for(let i=arr.length-1;i>0;i--){

        let j=Math.floor(Math.random()*(i+1));

        [arr[i],arr[j]]=[arr[j],arr[i]];

    }

}

// ---------------- TIMER ----------------

function startTimer(){

    interval=setInterval(()=>{

        timer++;

        let min=Math.floor(timer/60);

        let sec=timer%60;

        document.getElementById("timer").innerText=

        `${String(min).padStart(2,"0")}:${String(sec).padStart(2,"0")}`;

    },1000);

}
// ---------------- DRAG & DROP ----------------

let draggedPiece = null;

// Add events to every piece
function enableDrag() {

    document.querySelectorAll(".piece").forEach(piece => {

        piece.addEventListener("dragstart", () => {

            draggedPiece = piece;

        });

    });

    document.querySelectorAll(".cell").forEach(cell => {

        cell.addEventListener("dragover", e => {

            e.preventDefault();

        });

        cell.addEventListener("drop", dropPiece);

    });

}

// Call it after creating pieces
enableDrag();
function dropPiece(e){

    e.preventDefault();

    if(!draggedPiece) return;

    const cell = e.target;

    if(cell.children.length > 0){

        return;

    }

    const correct = Number(draggedPiece.dataset.correct);

    const index = Number(cell.dataset.index);

    if(correct === index){

        cell.appendChild(draggedPiece);

        draggedPiece.draggable = false;

        draggedPiece.style.cursor = "default";

        placed++;

        document.getElementById("progress").innerHTML =
        placed + " / 16";

        checkWin();

    }else{

        cell.animate([
            {transform:"translateX(-6px)"},
            {transform:"translateX(6px)"},
            {transform:"translateX(-6px)"},
            {transform:"translateX(0)"}
        ],{
            duration:250
        });

    }

}
function checkWin(){

    if(placed===16){

        clearInterval(interval);

        document.getElementById("success").style.display="flex";

    }

}
const bgMusic = document.getElementById("bgMusic");

window.addEventListener("load", () => {

    if(localStorage.getItem("music") === "on"){

        bgMusic.play().catch(()=>{});

    }

});
function nextPage() {
    window.location.href = "surprise.html";
}