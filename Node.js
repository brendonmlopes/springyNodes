
class Node {
  constructor(pos){
    this.pos = pos.copy();
    this.vel = createVector(0, 0);
    this.acc = createVector(0, 0);
  }
  applyForce(f){
    this.acc.add(p5.Vector.div(f, mass)); // F = m a  -> a += F/m
  }
  update(){
    // semi-implicit (symplectic) Euler: v += a*dt; x += v*dt
    this.vel.add(p5.Vector.mult(this.acc, dt));
    this.pos.add(p5.Vector.mult(this.vel, dt));
    this.acc.set(0, 0);
  }
  display(){
    circle(this.pos.x, this.pos.y, 10);
  }
}

function createNode(){
	nodes.push(new Node(createVector(random(width),random(height))))
	springs.push(new Spring(nodes[nodes.length-1],random(nodes),random(minLength,maxLength)))
}
