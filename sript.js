// ... dentro do loop de criação dos cubos ...

// 1. Mudamos para BasicMaterial para cor sólida
const material = new THREE.MeshBasicMaterial({ color: 0xffffff }); 

const smallGeometry = new THREE.BoxGeometry(size, size, size);
const edges = new THREE.EdgesGeometry(smallGeometry);
const lineMaterial = new THREE.LineBasicMaterial({ color: 0x000000 });

// O resto do loop permanece igual...