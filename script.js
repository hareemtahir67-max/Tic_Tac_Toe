let boxes = document.querySelectorAll(".box");
let reset_btn = document.querySelector("#reset_btn");
let new_button = document.querySelector("#new_btn");
let msg_container = document.querySelector(".msg_container");
let msg = document.querySelector("#msg");

let turnO = true; // playerO starts

const winpatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

const resetgame = () => {
  turnO = true;
  enableBoxes();
  msg_container.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerText = "O";
      turnO = false;
    } else {
      box.innerText = "X";
      turnO = true;
    }
    box.disabled = true;
    checkwinner();
  });
});

const enableBoxes = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const disableBoxes = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const showwinner = (winner) => {
  msg.innerText = `Congratulations! Winner is ${winner}`;
  msg_container.classList.remove("hide");
  disableBoxes();
};

const checkwinner = () => {
  for (let pattern of winpatterns) {
    let pos1Val = boxes[pattern[0]].innerText;
    let pos2Val = boxes[pattern[1]].innerText;
    let pos3Val = boxes[pattern[2]].innerText;

    if (pos1Val !== "" && pos2Val !== "" && pos3Val !== "") {
      if (pos1Val === pos2Val && pos2Val === pos3Val) {
        showwinner(pos1Val);
      }
    }
  }
};

new_button.addEventListener("click", resetgame);
reset_btn.addEventListener("click", resetgame);
