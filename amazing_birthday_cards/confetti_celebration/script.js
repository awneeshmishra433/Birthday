const canvas = document.getElementById('confetti');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Confetti {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.size = Math.random() * 8 + 2;
    this.speedY = Math.random() * 3 + 2;
    this.color = `hsl(${Math.random()*360},100%,50%)`;
  }
  update() {
    this.y += this.speedY;
    if (this.y > canvas.height) this.y = -10;
  }
  draw() {
    ctx.fillStyle = this.color;
    ctx.fillRect(this.x, this.y, this.size, this.size);
  }
}

const confettis = Array.from({length:150}, ()=>new Confetti());
function animate() {
  ctx.clearRect(0,0,canvas.width,canvas.height);
  confettis.forEach(c=>{c.update();c.draw();});
  requestAnimationFrame(animate);
}
animate();
