let falling = true; 
let intervalId;

const gifts = [
  "🎁 Một chiếc bánh Trung Thu ngọt ngào dành cho em!",
  "💖 Một lời chúc bình an và hạnh phúc!",
  "🌸 Chúc em luôn may mắn trong học tập!",
  "✨ Một cây son mà em thích!",
  "🍀 May mắn và niềm vui sẽ luôn ở bên em!",
  "🎶 Một món quà mà em thích!"
];

// Tạo sao lung linh
for (let i = 0; i < 50; i++) {
  const star = document.createElement("div");
  star.classList.add("star");
  star.style.top = Math.random() * 100 + "vh";
  star.style.left = Math.random() * 100 + "vw";
  star.style.animationDuration = (1 + Math.random() * 2) + "s";
  document.body.appendChild(star);
}

// Lì xì rơi
function createFallingLiXi() {
  if (!falling) return;

  const liXi = document.createElement("div");
  liXi.classList.add("falling-li-xi");
  liXi.textContent = "🧧";
  liXi.style.left = Math.random() * 100 + "vw";
  liXi.style.animationDuration = (3 + Math.random() * 4) + "s";

  liXi.addEventListener("click", () => {
    falling = false;
    clearInterval(intervalId);
    document.querySelectorAll(".falling-li-xi").forEach(el => {
      if (el !== liXi) el.remove();
    });
    liXi.classList.add("explode");

    document.getElementById("wishText").style.display = "none";

    setTimeout(() => {
      liXi.remove();
      showMessage();
    }, 800);
  });

  document.body.appendChild(liXi);
  setTimeout(() => { if (liXi.parentElement) liXi.remove(); }, 7000);
}

function showMessage() {
  const giftMessage = document.getElementById("giftMessage");
  const randomGift = gifts[Math.floor(Math.random() * gifts.length)];
  giftMessage.textContent = randomGift;
  giftMessage.style.display = "block";
}

intervalId = setInterval(createFallingLiXi, 500);
