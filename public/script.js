const btn_s = document.querySelector("#scissors");
const btn_r = document.querySelector("#rock");
const btn_p = document.querySelector("#paper");
let player_score = document.querySelector(".you-score");
let comp_score = document.querySelector(".comp-score");
let msg = document.querySelector(".msg");

const choices = ["rock", "paper", "scissors"];
let p_score = 0;
let c_score = 0;
let player_choice;
let computer_choice;

const comp_choice = () => {
  let num = Math.floor(Math.random() * 3) + 1;
  computer_choice = choices[num - 1];
};

const get_score = (p_choice) => {
  comp_choice();
  if (p_choice === computer_choice) {
    player_score.innerText = p_score;
    comp_score.innerText = c_score;
    msg.innerText = "Draw!";
    msg.style.backgroundColor = "blue";
    msg.style.color = "white";
  } else if (p_choice === "rock" && computer_choice === "paper") {
    c_score++;
    player_score.innerText = p_score;
    comp_score.innerText = c_score;
    msg.innerText = "Paper beats Rock!";
    msg.style.backgroundColor = "red";
    msg.style.color = "white";
  } else if (p_choice === "rock" && computer_choice === "scissors") {
    p_score++;
    player_score.innerText = p_score;
    comp_score.innerText = c_score;
    msg.innerText = "Rock beats scissors!";
    msg.style.backgroundColor = "green";
    msg.style.color = "white";
  } else if (p_choice === "paper" && computer_choice === "rock") {
    p_score++;
    player_score.innerText = p_score;
    comp_score.innerText = c_score;
    msg.innerText = "Paper beats rock!";
    msg.style.backgroundColor = "green";
    msg.style.color = "white";
  } else if (p_choice === "paper" && computer_choice === "scissors") {
    c_score++;
    player_score.innerText = p_score;
    comp_score.innerText = c_score;
    msg.innerText = "Scissors beats paper!";
    msg.style.backgroundColor = "red";
    msg.style.color = "white";
  } else if (p_choice === "scissors" && computer_choice === "rock") {
    c_score++;
    player_score.innerText = p_score;
    comp_score.innerText = c_score;
    msg.innerText = "Rock beats scissors!";
    msg.style.backgroundColor = "red";
    msg.style.color = "white";
  } else if ((p_choice === "scissors" && computer_choice === "paper")) {
    p_score++;
    player_score.innerText = p_score;
    comp_score.innerText = c_score;
    msg.innerText = "Scissors beats paper!";
    msg.style.backgroundColor = "green";
    msg.style.color = "white";
  }
};

btn_s.addEventListener("click", () => get_score(choices[2]));
btn_p.addEventListener("click", () => get_score(choices[1]));
btn_r.addEventListener("click", () => get_score(choices[0]));
