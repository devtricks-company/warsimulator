import './style.css';
import * as THREE from 'three';



const canvas = document.querySelector<HTMLCanvasElement>("#scene");
if(!canvas) throw new Error("Canvas Scene not found");

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05070d);

const camera = new THREE.PerspectiveCamera(45
    , canvas.clientWidth / canvas.clientHeight,0.1, 100);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({canvas, antialias:true});

const geometry = new THREE.SphereGeometry(1,32,16);
const material = new THREE.MeshNormalMaterial({wireframe:true});
const sphere = new THREE.Mesh(geometry,material);
scene.add(sphere);

const resize = () => {
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
    renderer.setSize(width,height,false);
    camera.aspect  = width / height;
    camera.updateProjectionMatrix();
}

window.addEventListener('resize', resize);
resize();

const timer = new THREE.Timer();
timer.connect(document);

renderer.setAnimationLoop((time) => {
    timer.update(time);
    sphere.rotation.y += 0.3 * timer.getDelta();
    renderer.render(scene,camera);

})




