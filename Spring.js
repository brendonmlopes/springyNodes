
class Spring{
  constructor(nodeA, nodeB, restLength){
    this.nodeA = nodeA;
    this.nodeB = nodeB;
    this.rest = restLength;
  }
  display(){
    stroke(map(this.nodeA.pos.copy().add(this.nodeB.pos.copy().mult(-1)).mag(),this.rest-50,this.rest+50,0,200),50,50)
    line(this.nodeA.pos.x, this.nodeA.pos.y, this.nodeB.pos.x, this.nodeB.pos.y);
  }
  update(){
    // vector from A to B
    const delta = p5.Vector.sub(this.nodeB.pos, this.nodeA.pos);
    let dist = delta.mag();
    if (dist === 0) return 0;           // avoid normalize(0)
    const dir = p5.Vector.div(delta, dist); // unit direction

    // Hooke: F_spring = -k (x - L) in the spring direction
    const stretch = -dist + this.rest;
    const Fspring = p5.Vector.mult(dir, -k * stretch);

    // Damping: relative velocity along the spring axis
    const vrel = p5.Vector.sub(this.nodeB.vel, this.nodeA.vel);
    const vrelAlong = vrel.dot(dir);
    const Fdamp = p5.Vector.mult(dir, -c * vrelAlong);

    const F = p5.Vector.add(Fspring, Fdamp);

    // Equal and opposite
    this.nodeA.applyForce(F);
    this.nodeB.applyForce(p5.Vector.mult(F, -1));

    return dist;
  }
}
