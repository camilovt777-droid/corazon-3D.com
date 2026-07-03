// ===============================
// CONFIGURACIÓN AVANZADA
// ===============================

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x000000);

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    2000
);

camera.position.set(0, 0, 70);

const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector("#bg"),
    antialias: true
});

renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);

// ===============================
// LUCES
// ===============================

scene.add(new THREE.AmbientLight(0xffffff, 1.4));

const light1 = new THREE.PointLight(0xff0000, 4, 300);
light1.position.set(30, 20, 40);
scene.add(light1);

const light2 = new THREE.PointLight(0x0066ff, 4, 300);
light2.position.set(-30, -20, 40);
scene.add(light2);

// ===============================
// GALAXIA
// ===============================

const galaxy = new THREE.BufferGeometry();
const galaxyVertices = [];
const galaxyColors = [];

for (let i = 0; i < 20000; i++) {

    galaxyVertices.push(
        (Math.random() - 0.5) * 700,
        (Math.random() - 0.5) * 700,
        (Math.random() - 0.5) * 700
    );

    if (Math.random() > 0.5) {
        galaxyColors.push(1, 0.15, 0.15);
    } else {
        galaxyColors.push(0.15, 0.45, 1);
    }

}

galaxy.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(galaxyVertices, 3)
);

galaxy.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(galaxyColors, 3)
);

const galaxyMaterial = new THREE.PointsMaterial({
    size: 0.22,
    vertexColors: true,
    transparent: true,
    opacity: 0.9
});

const stars = new THREE.Points(galaxy, galaxyMaterial);

scene.add(stars)
// ===============================
// CORAZÓN DE PARTÍCULAS
// ===============================

const heartGeometry = new THREE.BufferGeometry();

const positions = [];
const colors = [];

const totalParticles = 20000;

for (let i = 0; i < totalParticles; i++) {

    const t = Math.random() * Math.PI * 2;

    const x = 16 * Math.pow(Math.sin(t), 3);

    const y =
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t);

    const z = (Math.random() - 0.5) * 12;

    positions.push(
        x * 1.5 + (Math.random() - 0.5) * 0.4,
        y * 1.5 + (Math.random() - 0.5) * 0.4,
        z
    );

    if (Math.random() > 0.5) {
        // Azul
        colors.push(0.1, 0.4, 1);
    } else {
        // Rojo
        colors.push(1, 0.1, 0.1);
    }
}

heartGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(positions, 3)
);

heartGeometry.setAttribute(
    "color",
    new THREE.Float32BufferAttribute(colors, 3)
);

const heartMaterial = new THREE.PointsMaterial({
    size: 0.18,
    vertexColors: true,
    transparent: true,
    opacity: 1
});

const heart = new THREE.Points(
    heartGeometry,
    heartMaterial
);

scene.add(heart);
// ===============================
// PLANETA Y ANIMACIÓN
// ===============================

const planetGeometry = new THREE.SphereGeometry(8, 64, 64);

const planetMaterial = new THREE.MeshStandardMaterial({
    color: 0x1a4dff,
    emissive: 0x0a1a55,
    roughness: 0.8,
    metalness: 0.2
});

const planet = new THREE.Mesh(planetGeometry, planetMaterial);

planet.position.set(2, 50, 50);

scene.add(planet);

// Movimiento del mouse
let mouseX = 2;
let mouseY = 2;

document.addEventListener("mousemove", (e) => {
    mouseX = (e.clientX / window.innerWidth - 1) * 2;
    mouseY = (e.clientY / window.innerHeight - 1) * 2;
});

// Animación principal
function animate() {

    requestAnimationFrame(animate);

    // Giro de la galaxia
    stars.rotation.y += 0.0005;

   // Girar solo hacia la derecha hasta 45°
if (heart.rotation.y < Math.PI / 4) {
    heart.rotation.y += 0.004;
}
    // Latido
    const scale = 1 + Math.sin(Date.now() * 0.004) * 0.08;
    heart.scale.set(scale, scale, scale);

    // Giro del planetas
    planet.rotation.y += 0.003;

    // Movimiento de cámara
    camera.position.x += (mouseX * 10 - camera.position.x) * 0.03;
    camera.position.y += (-mouseY * 6 - camera.position.y) * 0.03;

    camera.lookAt(scene.position);

    renderer.render(scene, camera);
}

animate();

// Ajustar tamaño de la ventana
window.addEventListener("resize", () => {

    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);

});
// ===============================
// BRILLO Y PARTÍCULAS FLOTANTES
// ===============================

// Luces de colores
const redLight = new THREE.PointLight(0xff2222, 6, 150);
redLight.position.set(12, 10, 15);
scene.add(redLight);

const blueLight = new THREE.PointLight(0x2266ff, 6, 150);
blueLight.position.set(-12, -10, 15);
scene.add(blueLight);

// Partículas flotantes
const dustGeometry = new THREE.BufferGeometry();
const dustVertices = [];

for (let i = 0; i < 5000; i++) {
    dustVertices.push(
        (Math.random() - 0.5) * 500,
        (Math.random() - 0.5) * 500,
        (Math.random() - 0.5) * 500
    );
}

dustGeometry.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(dustVertices, 3)
);

const dustMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.12,
    transparent: true,
    opacity: 0.7
});

const dust = new THREE.Points(dustGeometry, dustMaterial);
scene.add(dust);

// Animación de las partículas
function animateDust() {
    requestAnimationFrame(animateDust);

    dust.rotation.y += 0.0008;
    dust.rotation.x += 0.0003;

    redLight.intensity = 5 + Math.sin(Date.now() * 0.005);
    blueLight.intensity = 5 + Math.cos(Date.now() * 0.005);
}

animateDust();