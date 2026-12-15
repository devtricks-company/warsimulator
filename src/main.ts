import './style.css';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EARTH_RADIUS, latLonToVector3, vector3ToLatLon } from './globe/geo.ts';

const canvas = document.querySelector<HTMLCanvasElement>('#scene');
if (!canvas) throw new Error('Canvas Scene not found');

const readout = document.querySelector<HTMLDivElement>('#readout');
if (!readout) throw new Error('Readout element not found');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x05070d);

const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
camera.position.z = 4;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });

const earthTexture = await new THREE.TextureLoader().loadAsync('/textures/earth-day.jpg');
earthTexture.colorSpace = THREE.SRGBColorSpace;
earthTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();

const geometry = new THREE.SphereGeometry(EARTH_RADIUS, 64, 32);
const material = new THREE.MeshStandardMaterial({ map: earthTexture });
const earth = new THREE.Mesh(geometry, material);

scene.add(earth);

const places = [
  { name: 'Null Island', lat: 0, lon: 0 },
  { name: 'North Pole', lat: 90, lon: 0 },
  { name: 'New York', lat: 40.71, lon: -74.01 },
  { name: 'Rio de Janeiro', lat: -22.91, lon: -43.17 },
  { name: 'Cairo', lat: 30.04, lon: 31.24 },
  { name: 'Sydney', lat: -33.87, lon: 151.21 },
];

const markerGeometry = new THREE.SphereGeometry(0.015, 16, 8);
const markerMaterial = new THREE.MeshBasicMaterial({ color: 0xff3344 });

for (const place of places) {
  const marker = new THREE.Mesh(markerGeometry, markerMaterial);
  marker.position.copy(latLonToVector3(place.lat, place.lon));
  earth.add(marker);
}

const sun = new THREE.DirectionalLight(0xffffff, 2.5);
sun.position.set(5, 3, 5);
scene.add(sun);

const ambient = new THREE.AmbientLight(0xffffff, 1);
scene.add(ambient);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.enablePan = false;
controls.minDistance = 1.2;
controls.maxDistance = 8;

const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();

canvas.addEventListener('pointermove', (event) => {
  const rect = canvas.getBoundingClientRect();
  pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

  raycaster.setFromCamera(pointer, camera);
  const [hit] = raycaster.intersectObject(earth, false);

  if (!hit) {
    readout.textContent = '';
    return;
  }

  const { lat, lon } = vector3ToLatLon(earth.worldToLocal(hit.point));
  readout.textContent = `${lat.toFixed(2)}, ${lon.toFixed(2)}`;
});

const resize = () => {
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
};

window.addEventListener('resize', resize);
resize();

const timer = new THREE.Timer();
timer.connect(document);

renderer.setAnimationLoop((time) => {
  timer.update(time);
  controls.update(timer.getDelta());
  renderer.render(scene, camera);
});
