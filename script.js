const disc = document.getElementById("disc");
const arm = document.getElementById("arm");
const bars = Array.from(document.querySelectorAll(".bar"));
const toggleBtn = document.getElementById("toggleBtn");
const statusEl = document.getElementById("status");

let running = true;
let t = 0;

function loop(){
  if(!running) return;

  t += 0.045;

  const rot = (t * 90) % 360;
  disc.style.transform = `rotate(${rot}deg)`;

  const armRot = -18 + Math.sin(t) * 6;
  arm.style.transform = `rotate(${armRot}deg)`;

  bars.forEach((bar, i) => {
    const h = 10 + Math.abs(Math.sin(t + i * 0.7)) * 34;
    bar.style.height = `${h}px`;
  });

  requestAnimationFrame(loop);
}

toggleBtn.addEventListener("click", () => {
  running = !running;

  if(running){
    toggleBtn.textContent = "Pause animation";
    statusEl.textContent = "Running";
    requestAnimationFrame(loop);
  } else {
    toggleBtn.textContent = "Resume animation";
    statusEl.textContent = "Paused";
  }
});

requestAnimationFrame(loop);

