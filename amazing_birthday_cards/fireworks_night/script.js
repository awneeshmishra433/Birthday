const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

class Firework {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = canvas.height;
    this.targetY = Math.random() * canvas.height/2;
    this.color = `hsl(${Math.random()*360},100%,50%)`;
    this.trail = [];
  }
  update() {
    this.y -= 5;
    this.trail.push({x:this.x,y:this.y});
    if (this.y < this.targetY) {
      for (let i=0;i<50;i++) {
        particles.push(new Particle(this.x,this.y,this.color));
      }
      fireworks.splice(fireworks.indexOf(this),1);
    }
  }
  draw() {
    ctx.fillStyle=this.color;
    ctx.fillRect(this.x,this.y,2,10);
  }
}
class Particle {
  constructor(x,y,color) {
    this.x=x;this.y=y;this.color=color;
    this.angle=Math.random()*2*Math.PI;
    this.speed=Math.random()*5;
    this.alpha=1;
  }
  update() {
    this.x+=Math.cos(this.angle)*this.speed;
    this.y+=Math.sin(this.angle)*this.speed;
    this.alpha-=0.02;
    if(this.alpha<=0)particles.splice(particles.indexOf(this),1);
  }
  draw(){
    ctx.fillStyle=this.color;
    ctx.globalAlpha=this.alpha;
    ctx.fillRect(this.x,this.y,3,3);
    ctx.globalAlpha=1;
  }
}
let fireworks=[]; let particles=[];
function loop(){
  ctx.fillStyle='rgba(0,0,0,0.2)';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  if(Math.random()<0.05)fireworks.push(new Firework());
  fireworks.forEach(f=>{f.update();f.draw();});
  particles.forEach(p=>{p.update();p.draw();});
  requestAnimationFrame(loop);
}
loop();
