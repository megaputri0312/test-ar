let scene, camera, renderer;
let sphere, textureLoader;
let isDay = true; // mulai siang

// Daftar foto panorama
const rooms = [
  "1.jpg", "2.jpg", "3.jpg",
  "4a.jpg", "4b.jpg",
  "5_a.jpg", "5.jpg", "5b.jpg", "5c.jpg", "5d.jpg", "5e.jpg", "5f.jpg", "5g.jpg",
  "6.jpg", "6a.jpg",
  "7.jpg", "7a.jpg", "7b.jpg",
  "8.jpg", "9.jpg",
  "11.jpg", "11a.jpg", "11b.jpg",
  "12.jpg", "13.jpg", "14.jpg"
];
let currentRoom = 0;

init();

function init() {
  // Scene
  scene = new THREE.Scene();

  // Camera
  camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.01, 20);

  // Renderer
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.xr.enabled = true;
  document.body.appendChild(renderer.domElement);

  // Loader texture
  textureLoader = new THREE.TextureLoader();
  const initialTexture = textureLoader.load(`assets/foto360/${rooms[currentRoom]}`);

  // Sphere 360
  const geometry = new THREE.SphereGeometry(1, 60, 40);
  geometry.scale(-1, 1, 1); // flip normals
  const material = new THREE.MeshBasicMaterial({ map: initialTexture });
  sphere = new THREE.Mesh(geometry, material);
  sphere.position.set(0, 1.6, -2); // posisi di depan user
  scene.add(sphere);

  // Tombol mulai AR
  const startButton = document.getElementById("start-ar");
  startButton.addEventListener("click", () => {
    document.body.appendChild(THREE.ARButton.createButton(renderer, { requiredFeatures: ['hit-test'] }));
  });

  // Dropdown ganti foto
  const selector = document.getElementById("photo-selector");
  selector.addEventListener("change", (e) => {
    const newTexture = textureLoader.load(`assets/foto360/${e.target.value}`);
    sphere.material.map = newTexture;
    sphere.material.needsUpdate = true;
    console.log(`✅ Menampilkan: ${e.target.value}`);
  });

  // Interval toggle siang/malam tiap 2 detik
  setInterval(toggleLighting, 2000);

  // Event resize
  window.addEventListener("resize", onWindowResize);

  // Render loop
  renderer.setAnimationLoop(render);
}

// Fungsi siang/malam
function toggleLighting() {
  if (isDay) {
    sphere.material.color.set(0x555555); // redup (malam)
    console.log("🌙 Mode: Malam (redup)");
  } else {
    sphere.material.color.set(0xffffff); // terang (siang)
    console.log("☀️ Mode: Siang (terang)");
  }
  isDay = !isDay;
}

// Resize
function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
}

// Render
function render() {
  renderer.render(scene, camera);
}
