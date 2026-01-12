const cells=document.querySelectorAll(".cell");
const statusText=document.querySelector("#statusText");
const resetbtn=document.querySelector("#resetbtn");

const winspatten=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

let options=["","","","","","","","",""];
let currentPlayer="O";
let running=false;
initialization();

function initialization(){
    cells.forEach(cell=>cell.addEventListener("click",cellClicked));
    resetbtn.addEventListener("click",resetGame);
    statusText.textContent=`${currentPlayer}'s turn`;
    running=true;
}
function cellClicked(){
    const cellindex=this.getAttribute("cellindex");
    if(options[cellindex]!="" || !running){
        return;
    }
    updatecell(this,cellindex);
    checkWinner();
}
function updatecell(cell,index){
    options[index]=currentPlayer;
    cell.textContent=currentPlayer;
}
function changePlayer(){
    currentPlayer=(currentPlayer=="X") ?"O": "X";
    statusText.textContent=`${currentPlayer}'s turn`;
}
function checkWinner(){
    let roundwon=false;
    for(let i=0;i<winspatten.length;i++){
        const condition=winspatten[i];
        const cellA=options[condition[0]];
        const cellB=options[condition[1]];
        const cellC=options[condition[2]];

        if(cellA==""|| cellB==""|| cellC==""){
            continue;
        }
        if(cellA==cellB && cellB==cellC){
            roundwon=true;
            break;
        }
    }
    if(roundwon){
        statusText.textContent=`${currentPlayer}'win! Congratulation`;
        running=false;
    }
    else if(!options.includes("")){
        statusText.textContent='draw!';
        running=false;
    }
    else{
        changePlayer();
    }
}
function resetGame(){
    currentPlayer="X";
    options=["","","","","","","","",""];
    statusText.textContent=`${currentPlayer}'s turn`;
    cells.forEach(cell=>cell.textContent="");
    running=true;
}