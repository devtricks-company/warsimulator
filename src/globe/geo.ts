import * as THREE from 'three';

export const EARTH_RADIUS = 1;

export function latLonToVector3(lat: number, lon: number, radius = EARTH_RADIUS): THREE.Vector3 {
  const latRad = THREE.MathUtils.degToRad(lat);
  const lonRad = THREE.MathUtils.degToRad(lon);

  return new THREE.Vector3(
    radius * Math.cos(latRad) * Math.cos(lonRad),
    radius * Math.sin(latRad),
    -radius * Math.cos(latRad) * Math.sin(lonRad),
  );
}

export type LatLon = { lat: number; lon: number };

export function vector3ToLatLon(position: THREE.Vector3): LatLon {
  const radius = position.length();

  return {
    lat: THREE.MathUtils.radToDeg(Math.asin(position.y / radius)),
    lon: THREE.MathUtils.radToDeg(Math.atan2(-position.z, position.x)),
  };
}
