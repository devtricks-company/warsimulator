import './style.css'
import * as THREE from 'three';



const canvas = document.querySelector<HTMLCanvasElement>("#scene");
if(!canvas) throw new Error("Canvas Scene not found");
console.log(`Three.js r${THREE.REVISION}`, canvas);




