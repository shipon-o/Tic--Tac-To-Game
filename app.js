let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset");
let newgamebutton = document.querySelector("#new-bu");
let messegecontainer = document.querySelector(".msgcon");
let messege = document.querySelector("#msg");

let turn0 = true; //Player x;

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

const resetgane = () => {
  turn0 = true;

  enablebtn();

  messegecontainer.classList.add("hide");
};

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("Box was clicked");
    if (turn0) {
      box.innerText = "0";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }

    box.disabled = true;

    checkwinner();
  });
});

const disablebtn = () => {
  for (let box of boxes) {
    box.disabled = true;
  }
};

const enablebtn = () => {
  for (let box of boxes) {
    box.disabled = false;
    box.innerText = "";
  }
};

const showwinner = (winner) => {
  messege.innerText = `Congratulations, Winner is ${winner}`;
  messegecontainer.classList.remove("hide");
  disablebtn();
};

const checkwinner = () => {
  for (let pattern of winpatterns) {
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;

    if (pos1val != "" && pos1val == pos2val && pos2val == pos3val) {
      if (pos1val == pos2val && pos2val == pos3val) {
        console.log("Winner ", pos1val);

        showwinner(pos1val);
      }
    }
  }
};

newgamebutton.addEventListener("click", resetgane);
reset.addEventListener("click", resetgane);
