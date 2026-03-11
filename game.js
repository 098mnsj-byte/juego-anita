let scene,camera,renderer,player,anita
let items=[]
let recuerdos=0

function startGame(){

document.getElementById("menu").style.display="none"
document.getElementById("ui").style.display="block"

init()

}

function init(){

scene=new THREE.Scene()

camera=new THREE.PerspectiveCamera(
75,
window.innerWidth/window.innerHeight,
0.1,
1000
)

renderer=new THREE.WebGLRenderer({antialias:true})

renderer.setSize(window.innerWidth,window.innerHeight)

document.body.appendChild(renderer.domElement)

scene.background=new THREE.Color(0x000015)

let light=new THREE.DirectionalLight(0xffffff,1)

light.position.set(10,20,10)

scene.add(light)

let ambient=new THREE.AmbientLight(0x888888)

scene.add(ambient)

let floor=new THREE.Mesh(

new THREE.PlaneGeometry(200,200),

new THREE.MeshStandardMaterial({color:0x0a3d22})

)

floor.rotation.x=-Math.PI/2

scene.add(floor)

player=new THREE.Mesh(

new THREE.BoxGeometry(1,2,1),

new THREE.MeshStandardMaterial({color:0x222222})

)

player.position.y=1

scene.add(player)

anita=new THREE.Mesh(

new THREE.BoxGeometry(1,2,1),

new THREE.MeshStandardMaterial({color:0xff66aa})

)

anita.position.set(0,1,-20)

scene.add(anita)

spawnItems()

document.addEventListener("touchstart",move)
document.addEventListener("click",move)

animate()

}

function spawnItems(){

for(let i=0;i<4;i++){

let item=new THREE.Mesh(

new THREE.TorusGeometry(0.5,0.2,10,20),

new THREE.MeshStandardMaterial({color:0xff0000})

)

item.position.set(

(Math.random()-0.5)*40,
1,
(Math.random()-0.5)*40

)

scene.add(item)

items.push(item)

}

}

function move(){

player.position.x+=(Math.random()*4-2)
player.position.z+=(Math.random()*4-2)

}

function update(){

items.forEach((i,index)=>{

let dx=player.position.x-i.position.x
let dz=player.position.z-i.position.z
let d=Math.sqrt(dx*dx+dz*dz)

if(d<1.5){

scene.remove(i)
items.splice(index,1)

recuerdos++

document.getElementById("ui").innerText=
"Recuerdos encontrados "+recuerdos+"/4 💕"

}

})

let dx=player.position.x-anita.position.x
let dz=player.position.z-anita.position.z
let d=Math.sqrt(dx*dx+dz*dz)

if(recuerdos>=4 && d<2){

renderer.domElement.style.display="none"
document.getElementById("ui").style.display="none"
document.getElementById("carta").style.display="block"

}

camera.position.x=player.position.x
camera.position.z=player.position.z+8
camera.position.y=5

camera.lookAt(player.position)

}

function animate(){

requestAnimationFrame(animate)

update()

renderer.render(scene,camera)

}
