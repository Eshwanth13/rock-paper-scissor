let myscore = 0;
let compscore = 0;
let circles = document.querySelectorAll(".circle button");
let mine = document.querySelector(".mine");
let comp = document.querySelector(".comp");
let resultbox = document.querySelector(".resultbox");
let resetbtn = document.querySelector(".resetbtn");
const compchoice = () => {
    const choicearray = ["paper", "sci", "rock"];
    return choicearray[Math.floor(Math.random() * choicearray.length)];
}

circles.forEach((bun) => {
    bun.addEventListener("click", () => {
        let myip1 = bun.getAttribute("id");
        let compip1 = compchoice();
        checkwinner(myip1, compip1);
    })
})

const mywin = () => {
    myscore++;
    mine.innerText = myscore;
    resultbox.innerText = "YAHOO! YOU WON!!!!..";
}

const compwin = () => {
    compscore++;
    comp.innerText = compscore;
    resultbox.innerText = "VERY CLOSE! ROBO WON!!!!..";
}

const draw = () => {
    resultbox.innerText = "GREAT BOTH CHOOSEN THE SAME ONE! NO POINT ADDED FOR BOTH..";
}

const checkwinner = (myip, compip) => {
    console.log(`User choice: ${myip}, Computer choice: ${compip}`);
    if (myip === compip) {
        draw();
    } else if (
        (myip === "paper" && compip === "sci") ||
        (myip === "rock" && compip === "paper") ||
        (myip === "sci" && compip === "rock")
    ) {
        compwin();
    } else {
        mywin();
    }
}

resetbtn.addEventListener("click",()=>{
    mine.innerText="";
    comp.innerText = "";
    resultbox.innerText= "";
    myscore = 0;
    compscore= 0;
})