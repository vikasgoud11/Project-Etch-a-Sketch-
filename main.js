const container = document.querySelector(".container");
const btn = document.querySelector("button");

const gridLayout = () => {
  const input = prompt("enter a number b/w 1 and 100:");
  const num = Number(input);
  const squared = num * num;
  const sizePercent = 100 / num;

  container.innerHTML = "";

  if (input > 100) {
    alert("please enter number only b/w 1 and 100:");
    return;
  }

  for (let i = 1; i <= squared; i++) {
    const newDiv = document.createElement("div");
    newDiv.classList.add("box");

    newDiv.style.width = `${sizePercent}%`;
    newDiv.style.height = `${sizePercent}%`;

    container.appendChild(newDiv);
  }
};

btn.addEventListener("click", gridLayout);

// for color change
container.addEventListener("mouseover", (event) => {
  if (event.target.classList.contains("box")) {
    event.target.style.backgroundColor = "darkblue";
  }
});
