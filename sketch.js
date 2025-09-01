let bg = true;
let pace = 10000;
let k = 1000.0;        // spring stiffness
let c = -200;        // damping (viscosity)
let dt = 0.00005;
let mass = 1.0;

let minLength = 100
let maxLength = 100
let numberOfNodes = 6;

let nodes = []
let springs = []

function setup() {
  colorMode(HSL)
  createCanvas(windowWidth, windowHeight-50);
  for(let i = 0 ; i < numberOfNodes ; i++){
    nodes.push(new Node(createVector(random(width),random(height),)))
  }
  
  for(let n of nodes){
    for(let m of nodes){
      if(n!=m){
        springs.push(new Spring(n,m,random(minLength,maxLength)))
      }
    }
  }
}

function draw() {
  if(bg){
    background(0);
  }

  for(let s of springs){
    s.display()
    s.update()
  }
  
  for(let n of nodes){
    n.display()
    for(let i = 0 ; i < pace ; i++){ 
      n.update()
    }
  }
}

function toggleBackground(){
	bg = !bg
}
