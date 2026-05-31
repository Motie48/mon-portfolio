// ===== SCENE DE BASE =====
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('bg'), antialias: true });

renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
camera.position.z = 5;

// ===== ÉTOILES =====
function creerEtoiles() {
  const geometry = new THREE.BufferGeometry();
  const positions = [];

  for (let i = 0; i < 3000; i++) {
    positions.push(
      (Math.random() - 0.5) * 300,  // x
      (Math.random() - 0.5) * 300,  // y
      (Math.random() - 0.5) * 300   // z
    );
  }

  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));

  const material = new THREE.PointsMaterial({
    color: 0xa78bfa,
    size: 0.3,
    transparent: true,
    opacity: 0.8,
  });

  const etoiles = new THREE.Points(geometry, material);
  scene.add(etoiles);
  return etoiles;
}

const etoiles = creerEtoiles();

// ===== TORE 3D (objet décoratif) =====
const torusGeo = new THREE.TorusGeometry(2, 0.5, 16, 100);
const torusMat = new THREE.MeshStandardMaterial({
  color: 0x7c3aed,
  wireframe: true,
});
const torus = new THREE.Mesh(torusGeo, torusMat);
scene.add(torus);

// ===== LUMIÈRES =====
const lumiere = new THREE.PointLight(0xa78bfa, 2, 100);
lumiere.position.set(5, 5, 5);
scene.add(lumiere);

const lumiereAmbiante = new THREE.AmbientLight(0x404040, 0.5);
scene.add(lumiereAmbiante);

// ===== MOUVEMENT AVEC LA SOURIS =====
let mouseX = 0;
let mouseY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
  mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
});

// ===== SCROLL =====
document.addEventListener('scroll', () => {
  const t = document.body.getBoundingClientRect().top;
  camera.position.z = 5 + t * -0.01;
  camera.position.x = t * -0.0002;
  camera.rotation.y = t * -0.0002;
});

// ===== ANIMATION =====
function animer() {
  requestAnimationFrame(animer);

  // Rotation du tore
  torus.rotation.x += 0.003;
  torus.rotation.y += 0.005;

  // Rotation des étoiles
  etoiles.rotation.y += 0.0003;

  // Réaction à la souris
  camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
  camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.05;
  camera.lookAt(scene.position);

  renderer.render(scene, camera);
}

animer();

// ===== REDIMENSIONNEMENT =====
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
// ===== ANIMATION AU SCROLL =====
const reveals = document.querySelectorAll('.reveal');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

reveals.forEach(el => observer.observe(el));
// ===== FORMULAIRE CONTACT =====
document.getElementById('contactForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const status = document.getElementById('formStatus');
  const nom = document.getElementById('nom').value;
  status.textContent = '✅ Merci ' + nom + ' ! Votre message a été envoyé.';
  this.reset();
  setTimeout(() => status.textContent = '', 4000);
});