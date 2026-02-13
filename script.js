const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");

const startDate = new Date("2023-02-14");
const today = new Date();

startDate.setHours(0,0,0,0);
today.setHours(0,0,0,0);

const diffDays = Math.floor((today - startDate) / (1000 * 60 * 60 * 24));

document.getElementById("loveCounter").innerText =
"We've been in love for " + diffDays + " days 💕";

noBtn.addEventListener("mouseover", function() {

    const buttonWidth = noBtn.offsetWidth;
    const buttonHeight = noBtn.offsetHeight;

    const maxX = window.innerWidth - buttonWidth - 20;
    const maxY = window.innerHeight - buttonHeight - 20;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
});


yesBtn.addEventListener("click", function() {
    document.body.innerHTML = `
        <h1 style="margin-top: 120px; font-family: 'Great Vibes'; font-size: 70px; color:#ff2e93;">
        YAYYY!!! 💖🥹
        </h1>
        <p style="font-size: 24px;">
        Happy 3rd Anniversary, baby :D 
        </p>
    `;
});

let lastSparkle = 0;

document.addEventListener("mousemove", function(e) {
    const now = Date.now();

    if (now - lastSparkle > 80) {
        lastSparkle = now;

        const sparkle = document.createElement("div");
        sparkle.innerHTML = "✨";
        sparkle.style.position = "fixed";
        sparkle.style.left = e.clientX + "px";
        sparkle.style.top = e.clientY + "px";
        sparkle.style.pointerEvents = "none";
        sparkle.style.fontSize = "12px";
        sparkle.style.opacity = "0.8";
        sparkle.style.animation = "sparkleFade 0.8s ease forwards";
        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 800);
    }
});

const style = document.createElement("style");
style.innerHTML = `
@keyframes sparkleFade {
    0% { opacity: 1; transform: scale(1); }
    100% { opacity: 0; transform: scale(0.5) translateY(-20px); }
}`;
document.head.appendChild(style);
