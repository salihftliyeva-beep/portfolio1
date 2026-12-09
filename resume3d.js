const stage = document.querySelector("#museum-stage");
const canvas = document.querySelector("#museum-canvas");
const entryScreen = document.querySelector("#entry-screen");
const startButton = document.querySelector("#start-game");
const museumHud = document.querySelector("#museum-hud");
const runtimeError = document.querySelector("#runtime-error");
const nearbyPanel = document.querySelector("#nearby-exhibit");
const nearbyKicker = document.querySelector("#nearby-kicker");
const nearbyTitle = document.querySelector("#nearby-title");
const exploreButton = document.querySelector("#explore-exhibit");
const modal = document.querySelector("#exhibition-modal");
const modalKicker = document.querySelector("#modal-kicker");
const modalTitle = document.querySelector("#modal-title");
const modalBody = document.querySelector("#modal-body");
const modalClose = document.querySelector("#close-exhibition");
const progressCount = document.querySelector("#progress-count");
const progressFill = document.querySelector("#progress-fill");
const hudOverline = document.querySelector("#hud-overline");
const hudTitle = document.querySelector("#hud-title");
const miniMapPlayer = document.querySelector("#minimap-player");
const miniMapExhibitions = document.querySelector("#minimap-exhibitions");
const controlButtons = [...document.querySelectorAll(".direction-button")];

const exhibits = [
  {
    id: "about", order: "EXHIBITION 01 · ABOUT ME", title: "SALIHA FATALIYEVA",
    wallRadius: 12.5, approachRadius: 10.1, angle: Math.PI / 8, side: "inner",
    posterTitle: "SALIHA\nFATALIYEVA", posterSub: "MATHEMATICS STUDENT · ADA UNIVERSITY",
    content: `<p class="modal-subtitle">Mathematics Student | ADA University</p>
      <p class="modal-note">“Curious by nature, creative in thinking, and always eager to explore new possibilities.”</p>
      <p>I am a Mathematics student at ADA University with an interest in technology, programming, data analytics, and creative problem-solving. Through academic projects, volunteering, and professional experiences, I aim to develop new skills and turn ideas into meaningful projects.</p>`
  },
  {
    id: "education", order: "EXHIBITION 02 · EDUCATION", title: "My Educational Journey",
    wallRadius: 12.5, approachRadius: 10.1, angle: Math.PI * 3 / 8, side: "inner",
    posterTitle: "EDUCATION", posterSub: "LEARNING, ONE IDEA AT A TIME",
    content: `<div class="modal-facts"><span>ADA UNIVERSITY</span><strong>Mathematics Major</strong><span>Started in 2025</span></div>
      <div class="modal-facts"><span>SECONDARY EDUCATION · SCHOOL NO. 275</span><strong>DIM Examination Score: 666/700</strong></div>
      <p>My academic journey has helped me develop analytical thinking, logical reasoning, and problem-solving skills.</p>`
  },
  {
    id: "technical", order: "EXHIBITION 03 · SKILLS · TECHNICAL", title: "Technical Skills",
    wallRadius: 17.5, approachRadius: 15.1, angle: Math.PI / 8, side: "inner",
    posterTitle: "TOOLS &\nTECHNOLOGY", posterSub: "A DIGITAL TOOLKIT",
    content: `<p>Software and digital tools I enjoy exploring:</p>
      <ul class="modal-list"><li>Microsoft Word</li><li>Microsoft PowerPoint</li><li>Microsoft Excel</li><li>Adobe Photoshop</li><li>Adobe Illustrator</li><li>CorelDRAW</li><li>Adobe InDesign</li><li>CapCut</li></ul>`
  },
  {
    id: "creative", order: "EXHIBITION 03 · SKILLS · CREATIVE", title: "Creative Skills",
    wallRadius: 17.5, approachRadius: 15.1, angle: Math.PI * 3 / 8, side: "inner",
    posterTitle: "CREATIVE\nPRACTICE", posterSub: "GIVING IDEAS A SHAPE",
    content: `<p>Ways I explore visual ideas and creative communication:</p>
      <ul class="modal-list"><li>Graphic Design</li><li>Visual Content Creation</li><li>Poster and Social Media Design</li><li>Creative Thinking</li><li>Idea Development</li></ul>`
  },
  {
    id: "communication", order: "EXHIBITION 03 · SKILLS · COMMUNICATION", title: "Communication & Personal Skills",
    wallRadius: 17.5, approachRadius: 15.1, angle: Math.PI * 5 / 8, side: "inner",
    posterTitle: "PEOPLE &\nPERSPECTIVE", posterSub: "HOW I WORK AND GROW",
    content: `<p>Skills I continue to develop through learning, teamwork, and new experiences:</p>
      <ul class="modal-list"><li>Teamwork and Collaboration</li><li>Public Speaking</li><li>Presentation Skills</li><li>Research</li><li>Adaptability</li><li>Time Management</li></ul>`
  },
  {
    id: "languages", order: "EXHIBITION 03 · SKILLS · LANGUAGES", title: "Languages",
    wallRadius: 17.5, approachRadius: 15.1, angle: Math.PI * 7 / 8, side: "inner",
    posterTitle: "LANGUAGES", posterSub: "WORDS CONNECT WORLDS",
    content: `<div class="modal-chip-row"><span class="modal-chip">Azerbaijani <b>· Native</b></span><span class="modal-chip">English <b>· Intermediate</b></span><span class="modal-chip">Russian <b>· Beginner</b></span></div>`
  },
  {
    id: "experience", order: "EXHIBITION 04 · PROFESSIONAL EXPERIENCE", title: "SOCAR Midstream Gas Operations",
    wallRadius: 23.5, approachRadius: 20.25, angle: Math.PI / 8, side: "inner",
    posterTitle: "FIRST-HAND\nEXPERIENCE", posterSub: "SOCAR MIDSTREAM GAS OPERATIONS",
    content: `<div class="modal-facts"><span>SOCAR MIDSTREAM GAS OPERATIONS (MGO)</span><strong>Intern · Financial Accounting Department</strong><span>July 13 – September 4, 2026</span></div>
      <p>During my two-month internship, I gained practical workplace experience, supported departmental activities, worked with team members, and developed a better understanding of professional working environments.</p>
      <p class="modal-section-label">Key learning outcomes</p>
      <ul class="modal-list"><li>Teamwork</li><li>Professional Communication</li><li>Attention to Detail</li><li>Organizational Skills</li></ul>`
  },
  {
    id: "volunteering", order: "EXHIBITION 05 · VOLUNTEERING", title: "ADA Volunteer Movement",
    wallRadius: 23.5, approachRadius: 20.25, angle: Math.PI * 3 / 8, side: "inner",
    posterTitle: "SHOWING UP\nTOGETHER", posterSub: "ADA VOLUNTEER MOVEMENT",
    content: `<div class="modal-facts"><span>POSITION · VOLUNTEER</span><strong>2025 – Present</strong></div>
      <p>I have participated in university events and volunteer activities, contributed to event preparation and social media management, and supported the Media Team through visual content and design.</p>`
  },
  {
    id: "project-one", order: "EXHIBITION 06 · PROJECT 01", title: "Beyond the Logic Gates: NOT, AND & OR Gates",
    wallRadius: 23.5, approachRadius: 20.25, angle: Math.PI * 5 / 8, side: "inner",
    posterTitle: "BEYOND THE\nLOGIC GATES", posterSub: "NOT · AND · OR",
    image: "assets/images/project-01.jpg",
    content: `<img class="modal-project-image" src="assets/images/project-01.jpg" alt="Project 01: logic gates and circuits">
      <p>Explored digital logic gates and created circuits using AND, OR, and NOT gates to understand Boolean logic and the connection between mathematics and computing.</p>
      <p class="modal-section-label">My contribution</p><ul class="modal-list"><li>Project implementation</li><li>Video editing using CapCut</li></ul>
      <a class="video-button" href="https://youtu.be/ZUbLoW-O3JI" target="_blank" rel="noreferrer">Watch project video <span aria-hidden="true">↗</span></a>`
  },
  {
    id: "project-two", order: "EXHIBITION 06 · PROJECT 02", title: "Hour of Code / Hour of AI",
    wallRadius: 23.5, approachRadius: 20.25, angle: Math.PI * 7 / 8, side: "inner",
    posterTitle: "HOUR OF\nCODE / AI", posterSub: "LEARNING THROUGH PLAY",
    image: "assets/images/project-02.jpg",
    content: `<img class="modal-project-image" src="assets/images/project-02.jpg" alt="Project 02: Hour of Code and Hour of AI activities">
      <p>Participated in an educational initiative at ADA University, introducing children to basic coding concepts through BugArena on Microsoft MakeCode.</p>
      <p class="modal-section-label">My contribution</p><ul class="modal-list"><li>Helped organize educational activities</li><li>Introduced children to basic coding concepts</li><li>Supported a friendly coding competition</li><li>Helped distribute certificates and gifts</li></ul>
      <a class="video-button" href="https://youtu.be/yKE3ACr9y38?si=DhAASKb_L2hyC_VF" target="_blank" rel="noreferrer">Watch project video <span aria-hidden="true">↗</span></a>`
  },
  {
    id: "project-three", order: "EXHIBITION 06 · PROJECT 03", title: "Robotics Project",
    wallRadius: 23.5, approachRadius: 20.25, angle: Math.PI * 9 / 8, side: "inner",
    posterTitle: "ROBOTICS\nPROJECT", posterSub: "A PATH TO FOLLOW",
    image: "assets/images/project-03.jpg",
    content: `<img class="modal-project-image" src="assets/images/project-03.jpg" alt="Project 03: a robot built to follow a black path">
      <p>Built and programmed a robot to follow a designated black path.</p>
      <p class="modal-section-label">My contribution</p><ul class="modal-list"><li>Robot programming</li><li>Testing movements</li><li>Identifying errors</li><li>Improving performance through repeated testing</li></ul>
      <p class="modal-section-label">Technologies</p><div class="modal-chip-row"><span class="modal-chip">Sensors and Movement Control</span><span class="modal-chip">Path-Following Logic</span><span class="modal-chip">Testing and Debugging</span></div>
      <p class="project-achievement">✳ &nbsp; 70+ TESTING ATTEMPTS</p>
      <a class="video-button" href="https://youtu.be/KFPruHo1As0?si=O4Wx7fXNNq8X3pM1" target="_blank" rel="noreferrer">Watch project video <span aria-hidden="true">↗</span></a>`
  },
  {
    id: "certificate", order: "EXHIBITION 07 · CERTIFICATES", title: "A Creative Milestone",
    wallRadius: 23.5, approachRadius: 20.25, angle: Math.PI * 11 / 8, side: "inner",
    posterTitle: "A CREATIVE\nMILESTONE", posterSub: "CERTIFICATE ON DISPLAY",
    content: `<div class="certificate-placeholder" role="img" aria-label="Placeholder for the Graphic Design Training Certificate">
        <div><span>✿</span><br><strong>Certificate image<br>will be displayed here</strong><br><small>A place reserved for a future memory</small></div>
      </div>
      <p class="modal-facts"><strong>Graphic Design Training Certificate</strong><span>Yeni Üfüq Projects</span></p>`
  }
];

const finalExhibit = {
  id: "future", order: "THE FINAL EXHIBITION · CONTACT & THE JOURNEY AHEAD",
  title: "THE JOURNEY CONTINUES", wallRadius: 7.5, approachRadius: 5.4, angle: Math.PI * 9 / 8, side: "inner",
  posterTitle: "THE JOURNEY\nCONTINUES", posterSub: "THERE IS ALWAYS MORE TO DISCOVER",
  content: `<p class="modal-note">“My goal is to develop my mathematical and technological skills, gain practical experience, explore different career opportunities, and combine analytical thinking with creativity.”</p>
    <a class="linkedin-button" href="https://www.linkedin.com/in/saliha-fataliyeva-aa90a1391" target="_blank" rel="noreferrer">Connect on LinkedIn <span aria-hidden="true">↗</span></a>
    <p class="modal-subtitle">Thank you for visiting My Resume Museum!</p>`
};

const museumColors = {
  ivory: 0xfaf4e8,
  mocha: 0x876b58,
  blue: 0xb8cfe2,
  beige: 0xd9c5a8,
  brown: 0x542d1c,
  butter: 0xe8ddaf,
  darkText: 0x302820
};
const wallPalettes = {
  7.5: [museumColors.ivory, museumColors.ivory, museumColors.ivory, museumColors.ivory, museumColors.brown, museumColors.mocha, museumColors.ivory, museumColors.ivory],
  12.5: [museumColors.brown, museumColors.blue, museumColors.ivory, museumColors.beige, museumColors.ivory, museumColors.ivory, museumColors.ivory, museumColors.mocha],
  17.5: [museumColors.beige, museumColors.brown, museumColors.ivory, museumColors.brown, museumColors.blue, museumColors.ivory, museumColors.mocha, museumColors.ivory],
  23.5: [museumColors.mocha, museumColors.blue, museumColors.brown, museumColors.blue, museumColors.brown, museumColors.butter, museumColors.ivory, museumColors.mocha]
};
const displayThemes = {
  about: {
    frame: museumColors.brown, frameCss: "#542d1c", paper: "#faf4e8", accent: museumColors.mocha, accentCss: "#876b58",
    border: "#d9c5a8", glow: museumColors.butter, flower: museumColors.butter
  },
  education: {
    frame: museumColors.blue, frameCss: "#b8cfe2", paper: "#faf4e8", accent: museumColors.brown, accentCss: "#542d1c",
    border: "#d9c5a8", glow: museumColors.butter, flower: museumColors.butter
  },
  skills: {
    frame: museumColors.beige, frameCss: "#d9c5a8", paper: "#faf4e8", accent: museumColors.brown, accentCss: "#542d1c",
    border: "#bba78e", glow: museumColors.butter, flower: museumColors.blue
  },
  experience: {
    frame: museumColors.mocha, frameCss: "#876b58", paper: "#faf4e8", accent: museumColors.brown, accentCss: "#542d1c",
    border: "#c5ad8c", glow: museumColors.butter, flower: museumColors.blue
  },
  volunteering: {
    frame: museumColors.blue, frameCss: "#b8cfe2", paper: "#faf4e8", accent: museumColors.brown, accentCss: "#542d1c",
    border: "#c8bdab", glow: museumColors.butter, flower: museumColors.mocha
  },
  projects: {
    frame: museumColors.brown, frameCss: "#542d1c", paper: "#faf4e8", accent: museumColors.mocha, accentCss: "#876b58",
    border: "#b8cfe2", glow: museumColors.blue, flower: museumColors.butter
  },
  certificate: {
    frame: museumColors.butter, frameCss: "#e8ddaf", paper: "#faf4e8", accent: museumColors.brown, accentCss: "#542d1c",
    border: "#d9c5a8", glow: museumColors.butter, flower: museumColors.mocha
  },
  future: {
    frame: museumColors.ivory, frameCss: "#faf4e8", paper: "#faf4e8", accent: museumColors.brown, accentCss: "#542d1c",
    border: "#d9c5a8", glow: museumColors.butter, flower: museumColors.blue
  }
};

function getDisplayTheme(exhibit) {
  if (exhibit.id === "about") return displayThemes.about;
  if (exhibit.id === "education") return displayThemes.education;
  if (exhibit.id === "experience") return displayThemes.experience;
  if (exhibit.id === "volunteering") return displayThemes.volunteering;
  if (exhibit.id.startsWith("project")) return displayThemes.projects;
  if (exhibit.id === "certificate") return displayThemes.certificate;
  if (exhibit.id === "future") return displayThemes.future;
  return displayThemes.skills;
}

const exhibitionCount = exhibits.length;
const discovered = new Set();
const activeControls = new Set();
const controlSources = new Map();
const controlKeyMap = {
  ArrowUp: "forward", w: "forward", W: "forward",
  ArrowDown: "backward", s: "backward", S: "backward",
  ArrowLeft: "left", a: "left", A: "left",
  ArrowRight: "right", d: "right", D: "right"
};
const galleryRadii = [10, 15, 20];
const spokeAngles = Array.from({ length: 8 }, (_, index) => index * Math.PI / 4);
const characterRadius = 0.54;
const walkSpeed = 3.05;
const turnSpeed = 3.1;
const player = { x: 0, z: -24.8, yaw: 0 };
let targetYaw = player.yaw;
let moveVelocity = 0;
let turnStepPending = false;
let turnStepRemaining = 0;
let scene;
let camera;
let renderer;
let playerGroup;
let panelRecords = [];
let currentPromptId = "";
let mode = "intro";
let animationFrame = 0;
let previousTime = 0;
let gaitTime = 0;
let cameraTarget;
let transitionElapsed = 0;

function showRuntimeError(message) {
  runtimeError.textContent = message;
  runtimeError.hidden = false;
  startButton.disabled = true;
}

if (!window.THREE) {
  showRuntimeError("The 3D renderer could not be loaded. Please check your internet connection and reload the museum.");
} else {
  const webgl = canvas.getContext("webgl", { alpha: false, antialias: true, powerPreference: "high-performance" });
  if (!webgl) {
    showRuntimeError("This browser does not have WebGL enabled. Open the museum in a WebGL-enabled browser to explore it.");
  } else {
    renderer = new THREE.WebGLRenderer({ canvas, context: webgl, antialias: true, powerPreference: "high-performance" });
    initializeMuseum();
  }
}

function initializeMuseum() {
  cameraTarget = new THREE.Vector3();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 680 ? 1.25 : 1.65));
  renderer.setSize(stage.clientWidth, stage.clientHeight, false);
  renderer.outputEncoding = THREE.sRGBEncoding;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.84;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene = new THREE.Scene();
  scene.background = new THREE.Color(museumColors.ivory);
  scene.fog = new THREE.Fog(museumColors.ivory, 39, 78);

  camera = new THREE.PerspectiveCamera(54, stage.clientWidth / stage.clientHeight, 0.1, 120);
  camera.position.set(0, 40, -40);
  camera.lookAt(0, 0.8, -9);

  createLighting();
  createArchitecture();
  createCharacter();
  createExhibitions();
  createMiniMap();
  resizeRenderer();
  renderFrame(0);
}

function createLighting() {
  scene.add(new THREE.HemisphereLight(0xfff0d7, 0x725743, 0.52));

  const keyLight = new THREE.DirectionalLight(0xffe6c6, 0.72);
  keyLight.position.set(-11, 22, 14);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.left = -30;
  keyLight.shadow.camera.right = 30;
  keyLight.shadow.camera.top = 30;
  keyLight.shadow.camera.bottom = -30;
  keyLight.shadow.bias = -0.0003;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0xd7e3ed, 0.12);
  fillLight.position.set(13, 11, -18);
  scene.add(fillLight);

  const ceilingPoints = [
    [0, 4.7, -15], [15, 4.7, 0], [0, 4.7, 15], [-15, 4.7, 0],
    [0, 4.8, 0], [14, 4.8, -14], [-14, 4.8, 14]
  ];
  const ceilingColors = [
    museumColors.butter, museumColors.blue, museumColors.mocha, museumColors.ivory,
    museumColors.blue, museumColors.butter, museumColors.mocha
  ];
  ceilingPoints.forEach(([x, y, z], index) => {
    const light = new THREE.PointLight(ceilingColors[index], 0.11, 13, 1.5);
    light.position.set(x, y, z);
    scene.add(light);
  });
}

function createArchitecture() {
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(27, 27, 0.24, 144),
    new THREE.MeshStandardMaterial({ color: museumColors.beige, roughness: 0.94 })
  );
  base.position.y = -0.17;
  base.receiveShadow = true;
  scene.add(base);

  addFloorDisc(0, 7.35, museumColors.ivory, 0.0);
  addFloorRing(7.35, 12.65, museumColors.beige, 0.012);
  addFloorRing(12.65, 17.65, museumColors.ivory, 0.014);
  addFloorRing(17.65, 23.55, museumColors.blue, 0.016);
  addFloorDisc(23.55, 27, museumColors.beige, 0.005);

  const corridorColors = [
    museumColors.ivory, museumColors.beige, museumColors.blue, museumColors.ivory,
    museumColors.butter, museumColors.blue, museumColors.ivory, museumColors.mocha
  ];
  spokeAngles.forEach((angle, index) => {
    const walkway = new THREE.Mesh(
      new THREE.BoxGeometry(4.7, 0.025, 18.3),
      new THREE.MeshStandardMaterial({ color: corridorColors[index], roughness: 0.9 })
    );
    const midRadius = 14.55;
    walkway.position.set(Math.sin(angle) * midRadius, 0.025, -Math.cos(angle) * midRadius);
    walkway.rotation.y = Math.PI - angle;
    walkway.receiveShadow = true;
    scene.add(walkway);
  });

  [7.5, 12.5, 17.5].forEach((radius) => addCircularWall(radius, spokeAngles, 0.225, 5.1));
  addCircularWall(23.5, [0], 0.135, 5.1);
  addBaseLightRing(7.35, 0.06, 0.025, museumColors.butter);
  addBaseLightRing(12.65, 0.055, 0.024, museumColors.mocha);
  addBaseLightRing(17.65, 0.055, 0.024, museumColors.beige);
  addBaseLightRing(23.55, 0.055, 0.024, museumColors.blue);
  createEntrance();
  createCentralSculpture();
  createCeilingDetails();
}

function addFloorDisc(innerRadius, outerRadius, color, height) {
  const geometry = innerRadius === 0
    ? new THREE.CircleGeometry(outerRadius, 128)
    : new THREE.RingGeometry(innerRadius, outerRadius, 144);
  const floor = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({ color, roughness: 0.88, side: THREE.DoubleSide })
  );
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = height;
  floor.receiveShadow = true;
  scene.add(floor);
}

function addFloorRing(innerRadius, outerRadius, color, height) {
  addFloorDisc(innerRadius, outerRadius, color, height);
}

function addCircularWall(radius, doors, gapHalf, height) {
  const normalizedDoors = doors.map((angle) => (angle + Math.PI * 2) % (Math.PI * 2)).sort((a, b) => a - b);
  let colorIndex = 0;
  for (let index = 0; index < normalizedDoors.length; index += 1) {
    const current = normalizedDoors[index];
    const next = index === normalizedDoors.length - 1 ? normalizedDoors[0] + Math.PI * 2 : normalizedDoors[index + 1];
    const start = current + gapHalf;
    const end = next - gapHalf;
    for (let sectionStart = start; sectionStart < end; sectionStart += Math.PI / 4) {
      const sectionEnd = Math.min(sectionStart + Math.PI / 4, end);
      const midpoint = (sectionStart + sectionEnd) / 2;
      const sectionPalette = wallPalettes[radius] || wallPalettes[23.5];
      const paletteIndex = Math.floor(midpoint / (Math.PI / 4)) % sectionPalette.length;
      addWallArc(radius, sectionStart, sectionEnd, height, 0.42, sectionPalette[paletteIndex]);
      colorIndex += 1;
    }
  }
}

function addWallArc(radius, startAngle, endAngle, height, thickness, color) {
  const segmentCount = Math.max(8, Math.ceil((endAngle - startAngle) * radius * 2.4));
  const innerRadius = radius - thickness / 2;
  const outerRadius = radius + thickness / 2;
  const vertices = [];
  const indices = [];

  for (let step = 0; step <= segmentCount; step += 1) {
    const angle = startAngle + (endAngle - startAngle) * step / segmentCount;
    const sin = Math.sin(angle);
    const cos = Math.cos(angle);
    vertices.push(
      innerRadius * sin, 0, -innerRadius * cos,
      outerRadius * sin, 0, -outerRadius * cos,
      innerRadius * sin, height, -innerRadius * cos,
      outerRadius * sin, height, -outerRadius * cos
    );
  }

  const quad = (a, b, c, d) => indices.push(a, b, c, a, c, d);
  for (let step = 0; step < segmentCount; step += 1) {
    const baseIndex = step * 4;
    const nextIndex = baseIndex + 4;
    quad(baseIndex + 1, nextIndex + 1, nextIndex + 3, baseIndex + 3);
    quad(baseIndex, baseIndex + 2, nextIndex + 2, nextIndex);
    quad(baseIndex + 2, baseIndex + 3, nextIndex + 3, nextIndex + 2);
    quad(baseIndex, nextIndex, nextIndex + 1, baseIndex + 1);
  }
  quad(0, 2, 3, 1);
  const last = segmentCount * 4;
  quad(last, last + 1, last + 3, last + 2);

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  const wall = new THREE.Mesh(
    geometry,
    new THREE.MeshStandardMaterial({ color, roughness: 0.76, metalness: 0.015, side: THREE.DoubleSide })
  );
  wall.castShadow = true;
  wall.receiveShadow = true;
  scene.add(wall);
}

function addBaseLightRing(radius, y, tubeRadius, color) {
  const lightRing = new THREE.Mesh(
    new THREE.TorusGeometry(radius, tubeRadius, 7, 180),
    new THREE.MeshStandardMaterial({ color, emissive: color, emissiveIntensity: 0.24, roughness: 0.5 })
  );
  lightRing.rotation.x = Math.PI / 2;
  lightRing.position.y = y;
  scene.add(lightRing);
}

function createEntrance() {
  [-2.4, 2.4].forEach((x) => {
    const columnMaterial = new THREE.MeshStandardMaterial({
      color: x < 0 ? museumColors.blue : museumColors.mocha,
      roughness: 0.55
    });
    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.24, 4.7, 20), columnMaterial);
    column.position.set(x, 2.35, -23.45);
    column.castShadow = true;
    scene.add(column);
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.34, 0.34, 0.16, 24),
      new THREE.MeshStandardMaterial({ color: x < 0 ? museumColors.beige : museumColors.butter, roughness: 0.8 })
    );
    plinth.position.set(x, 0.08, -23.45);
    scene.add(plinth);
  });

  const archPoints = [];
  for (let index = 0; index <= 18; index += 1) {
    const angle = Math.PI - Math.PI * index / 18;
    archPoints.push(new THREE.Vector3(2.4 * Math.cos(angle), 4.55 + 1.45 * Math.sin(angle), -23.45));
  }
  const arch = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(archPoints), 48, 0.15, 8, false),
    new THREE.MeshStandardMaterial({ color: museumColors.brown, roughness: 0.72, metalness: 0.01 })
  );
  arch.castShadow = true;
  scene.add(arch);

  const threshold = new THREE.Mesh(
    new THREE.BoxGeometry(4.5, 0.04, 2.8),
    new THREE.MeshStandardMaterial({ color: museumColors.blue, roughness: 0.84, metalness: 0.01 })
  );
  threshold.position.set(0, 0.04, -24.25);
  scene.add(threshold);

  const sign = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 0.55, 0.12),
    new THREE.MeshStandardMaterial({ color: museumColors.ivory, roughness: 0.7 })
  );
  sign.position.set(0, 4.9, -23.35);
  scene.add(sign);
  const signCanvas = document.createElement("canvas");
  signCanvas.width = 512;
  signCanvas.height = 144;
  const context = signCanvas.getContext("2d");
  context.fillStyle = "#faf4e8";
  context.fillRect(0, 0, 512, 144);
  context.fillStyle = "#542d1c";
  context.font = "600 30px 'DM Sans', sans-serif";
  context.textAlign = "center";
  context.fillText("MUSEUM ENTRANCE", 256, 83);
  const texture = new THREE.CanvasTexture(signCanvas);
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.encoding = THREE.sRGBEncoding;
  const signFace = new THREE.Mesh(
    new THREE.PlaneGeometry(1.95, 0.47),
    new THREE.MeshBasicMaterial({ map: texture })
  );
  signFace.position.set(0, 4.9, -23.27);
  scene.add(signFace);
}

function createCentralSculpture() {
  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(1.15, 1.45, 0.4, 48),
    new THREE.MeshStandardMaterial({ color: museumColors.beige, roughness: 0.76 })
  );
  pedestal.position.y = 0.23;
  pedestal.receiveShadow = true;
  scene.add(pedestal);

  const blueDisc = new THREE.Mesh(
    new THREE.TorusGeometry(0.78, 0.075, 12, 64),
    new THREE.MeshStandardMaterial({ color: museumColors.blue, emissive: museumColors.blue, emissiveIntensity: 0.05, metalness: 0.02, roughness: 0.72 })
  );
  blueDisc.rotation.x = Math.PI / 2;
  blueDisc.position.y = 1.05;
  scene.add(blueDisc);

  const orbit = new THREE.Mesh(
    new THREE.TorusGeometry(0.94, 0.035, 10, 64),
    new THREE.MeshStandardMaterial({ color: museumColors.mocha, emissive: museumColors.mocha, emissiveIntensity: 0.025, roughness: 0.7 })
  );
  orbit.rotation.set(0.85, 0.4, 0.22);
  orbit.position.y = 1.3;
  scene.add(orbit);

  const sculpture = new THREE.Mesh(
    new THREE.SphereGeometry(0.49, 28, 20),
    new THREE.MeshStandardMaterial({ color: museumColors.ivory, roughness: 0.62, metalness: 0.01 })
  );
  sculpture.scale.set(0.72, 1.55, 0.72);
  sculpture.position.y = 1.22;
  sculpture.castShadow = true;
  scene.add(sculpture);

  [
    [-0.88, 0.98, 0, museumColors.butter],
    [0.87, 1.36, 0.12, museumColors.blue],
    [0.13, 1.82, -0.58, museumColors.mocha]
  ].forEach(([x, y, z, color]) => {
    const ornament = new THREE.Mesh(
      new THREE.SphereGeometry(0.17, 20, 16),
      new THREE.MeshStandardMaterial({ color, roughness: 0.42, metalness: 0.06 })
    );
    ornament.position.set(x, y, z);
    ornament.castShadow = true;
    scene.add(ornament);
  });
}

function createCeilingDetails() {
  const lampColors = [museumColors.butter, museumColors.blue, museumColors.mocha, museumColors.ivory];
  spokeAngles.forEach((angle, index) => {
    const r = 14.95;
    const color = lampColors[index % lampColors.length];
    const lampMaterial = new THREE.MeshStandardMaterial({
      color: museumColors.ivory, emissive: color, emissiveIntensity: 0.24, roughness: 0.62
    });
    const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 12), lampMaterial);
    lamp.position.set(Math.sin(angle) * r, 4.87, -Math.cos(angle) * r);
    scene.add(lamp);
  });
}

function createCharacter() {
  playerGroup = new THREE.Group();
  const makeFabricTexture = (baseColor, pattern) => {
    const fabricCanvas = document.createElement("canvas");
    fabricCanvas.width = 256;
    fabricCanvas.height = 256;
    const context = fabricCanvas.getContext("2d");
    context.fillStyle = baseColor;
    context.fillRect(0, 0, 256, 256);
    if (pattern === "stripes") {
      context.save();
      context.translate(128, 128);
      context.rotate(-Math.PI / 4);
      context.fillStyle = "rgba(255,255,255,.82)";
      for (let offset = -400; offset <= 400; offset += 62) {
        context.fillRect(-400, offset, 800, 13);
      }
      context.restore();
    } else {
      context.save();
      context.globalAlpha = 0.07;
      context.strokeStyle = "#ffffff";
      context.lineWidth = 1;
      for (let offset = -256; offset <= 512; offset += 9) {
        context.beginPath();
        context.moveTo(offset, 0);
        context.lineTo(offset - 256, 256);
        context.stroke();
      }
      context.restore();
    }
    const texture = new THREE.CanvasTexture(fabricCanvas);
    texture.generateMipmaps = false;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.encoding = THREE.sRGBEncoding;
    return texture;
  };
  const hoodieTexture = makeFabricTexture("#9bd9c5", "weave");
  const tightsTexture = makeFabricTexture("#8fd1bd", "stripes");
  const materials = {
    skin: new THREE.MeshStandardMaterial({ color: 0xf0c6a9, roughness: 0.78 }),
    hair: new THREE.MeshPhysicalMaterial({ color: 0x17171b, roughness: 0.32, clearcoat: 0.35, clearcoatRoughness: 0.28, side: THREE.DoubleSide }),
    hairShine: new THREE.MeshStandardMaterial({ color: 0x54424b, roughness: 0.38, metalness: 0.03 }),
    hoodie: new THREE.MeshStandardMaterial({ map: hoodieTexture, roughness: 0.84 }),
    hoodieShade: new THREE.MeshStandardMaterial({ color: 0x76b8a4, roughness: 0.8 }),
    hoodieLight: new THREE.MeshStandardMaterial({ color: 0xc5eadc, roughness: 0.76 }),
    skirt: new THREE.MeshStandardMaterial({ color: 0x4b302b, roughness: 0.78 }),
    skirtLight: new THREE.MeshStandardMaterial({ color: 0x63433a, roughness: 0.73 }),
    tights: new THREE.MeshStandardMaterial({ map: tightsTexture, roughness: 0.82 }),
    stripe: new THREE.MeshStandardMaterial({ color: museumColors.ivory, roughness: 0.72 }),
    shoe: new THREE.MeshPhysicalMaterial({ color: 0x1d1b20, roughness: 0.3, clearcoat: 0.58, clearcoatRoughness: 0.2 }),
    bow: new THREE.MeshPhysicalMaterial({ color: 0xd94e6d, roughness: 0.36, clearcoat: 0.38, clearcoatRoughness: 0.22, side: THREE.DoubleSide }),
    bowLight: new THREE.MeshPhysicalMaterial({ color: 0xf47d92, roughness: 0.36, clearcoat: 0.42, clearcoatRoughness: 0.22, side: THREE.DoubleSide }),
    eyeWhite: new THREE.MeshPhysicalMaterial({ color: 0xfffcf8, roughness: 0.17, clearcoat: 0.4 }),
    iris: new THREE.MeshStandardMaterial({ color: 0x87542f, roughness: 0.24 }),
    irisInner: new THREE.MeshStandardMaterial({ color: 0xb67a42, roughness: 0.3 }),
    pupil: new THREE.MeshStandardMaterial({ color: 0x241a18, roughness: 0.18 }),
    eyeShine: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    brow: new THREE.MeshStandardMaterial({ color: 0x322522, roughness: 0.78 }),
    blush: new THREE.MeshStandardMaterial({ color: 0xe99496, transparent: true, opacity: 0.4, depthWrite: false }),
    accentBlue: new THREE.MeshStandardMaterial({ color: 0x9fc8eb, roughness: 0.45 }),
    accentGold: new THREE.MeshStandardMaterial({ color: 0xe9bd72, roughness: 0.45 }),
    star: new THREE.MeshStandardMaterial({ color: 0xe6b768, roughness: 0.52, side: THREE.DoubleSide })
  };
  const sphere = (parent, material, position, scale, segments = 20) => {
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, segments, Math.max(12, segments - 4)), material);
    mesh.position.set(position[0], position[1], position[2]);
    mesh.scale.set(scale[0], scale[1], scale[2]);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const makeTubeGeometry = (points, radius, material, parent) => {
    const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(point[0], point[1], point[2])));
    const mesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 32, radius, 10, false), material);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  };
  const tube = (parent, points, radius, material) => {
    return makeTubeGeometry(points, radius, material, parent);
  };
  const taperedTube = (parent, points, radius, material) => {
    const curve = new THREE.CatmullRomCurve3(points.map((point) => new THREE.Vector3(point[0], point[1], point[2])));
    const segments = 40;
    const radialSegments = 12;
    const frames = curve.computeFrenetFrames(segments, false);
    const vertices = [];
    const uvs = [];
    const indices = [];
    for (let ring = 0; ring <= segments; ring += 1) {
      const t = ring / segments;
      const center = curve.getPointAt(t);
      const ringRadius = radius * (1 - 0.9 * t) + 0.012;
      for (let side = 0; side <= radialSegments; side += 1) {
        const angle = side / radialSegments * Math.PI * 2;
        const normal = frames.normals[ring].clone().multiplyScalar(Math.cos(angle))
          .add(frames.binormals[ring].clone().multiplyScalar(Math.sin(angle)));
        const point = center.clone().addScaledVector(normal, ringRadius);
        vertices.push(point.x, point.y, point.z);
        uvs.push(side / radialSegments, t);
      }
    }
    for (let ring = 0; ring < segments; ring += 1) {
      for (let side = 0; side < radialSegments; side += 1) {
        const a = ring * (radialSegments + 1) + side;
        const b = a + radialSegments + 1;
        indices.push(a, a + 1, b, a + 1, b + 1, b);
      }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setAttribute("uv", new THREE.Float32BufferAttribute(uvs, 2));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    parent.add(mesh);
    return mesh;
  };

  const skirtTop = 1.28;
  const skirtBottom = 0.73;
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.37, 0.55, skirtTop - skirtBottom, 32, 1), materials.skirt);
  skirt.position.y = (skirtTop + skirtBottom) / 2;
  playerGroup.add(skirt);
  const pleatPoint = (radius, y, angle) => [Math.sin(angle) * radius, y, -Math.cos(angle) * radius];
  for (let index = 0; index < 16; index += 1) {
    const center = index * Math.PI * 2 / 16;
    const halfWidth = 0.075;
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.Float32BufferAttribute([
      ...pleatPoint(0.378, skirtTop - 0.015, center - halfWidth),
      ...pleatPoint(0.557, skirtBottom + 0.015, center - halfWidth),
      ...pleatPoint(0.557, skirtBottom + 0.015, center + halfWidth),
      ...pleatPoint(0.378, skirtTop - 0.015, center + halfWidth)
    ], 3));
    geometry.setIndex([0, 1, 2, 0, 2, 3]);
    geometry.computeVertexNormals();
    const pleat = new THREE.Mesh(geometry, index % 2 ? materials.skirtLight : materials.skirt);
    pleat.material.side = THREE.DoubleSide;
    pleat.castShadow = true;
    playerGroup.add(pleat);
  }
  const waistband = new THREE.Mesh(new THREE.CylinderGeometry(0.38, 0.38, 0.09, 32), materials.skirtLight);
  waistband.position.y = 1.28;
  playerGroup.add(waistband);
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.545, 0.018, 8, 48), materials.skirtLight);
  hem.rotation.x = Math.PI / 2;
  hem.position.y = skirtBottom + 0.01;
  playerGroup.add(hem);

  const legPivots = [];
  [-1, 1].forEach((side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.19, 0.66, 0);
    const leg = createCapsuleMesh(0.105, 0.43, materials.tights);
    leg.position.y = -0.22;
    pivot.add(leg);
    const kneeBand = new THREE.Mesh(new THREE.TorusGeometry(0.097, 0.012, 6, 20), materials.stripe);
    kneeBand.rotation.x = Math.PI / 2;
    kneeBand.position.y = -0.08;
    pivot.add(kneeBand);
    sphere(pivot, materials.shoe, [0, -0.52, -0.075], [0.18, 0.115, 0.27], 24);
    const sole = new THREE.Mesh(new THREE.SphereGeometry(1, 24, 16), materials.shoe);
    sole.position.set(0, -0.59, -0.055);
    sole.scale.set(0.175, 0.035, 0.25);
    pivot.add(sole);
    playerGroup.add(pivot);
    legPivots.push(pivot);
  });

  const upperBody = new THREE.Group();
  upperBody.position.y = 1.3;
  playerGroup.add(upperBody);

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.46, 0.84, 32, 2), materials.hoodie);
  torso.position.y = 0.39;
  torso.castShadow = true;
  upperBody.add(torso);
  sphere(upperBody, materials.hoodieShade, [0, 0.7, 0.23], [0.38, 0.31, 0.18], 24);
  const hoodOpening = new THREE.Mesh(new THREE.TorusGeometry(0.235, 0.028, 8, 28), materials.hoodieLight);
  hoodOpening.rotation.x = Math.PI / 2;
  hoodOpening.position.set(0, 0.76, -0.035);
  upperBody.add(hoodOpening);

  const pocketShape = new THREE.Shape();
  pocketShape.moveTo(-0.2, 0.08);
  pocketShape.quadraticCurveTo(-0.2, 0.11, -0.17, 0.11);
  pocketShape.lineTo(0.17, 0.11);
  pocketShape.quadraticCurveTo(0.2, 0.11, 0.2, 0.08);
  pocketShape.lineTo(0.17, -0.07);
  pocketShape.quadraticCurveTo(0, -0.13, -0.17, -0.07);
  pocketShape.closePath();
  const pocket = new THREE.Mesh(
    new THREE.ShapeGeometry(pocketShape),
    new THREE.MeshStandardMaterial({ color: 0x84c3ae, roughness: 0.82, side: THREE.DoubleSide })
  );
  pocket.position.set(0, 0.17, -0.445);
  upperBody.add(pocket);
  tube(upperBody, [
    [-0.17, 0.16, -0.448], [-0.18, 0.11, -0.448], [-0.16, 0.06, -0.448],
    [0, 0.03, -0.448], [0.16, 0.06, -0.448], [0.18, 0.11, -0.448], [0.17, 0.16, -0.448]
  ], 0.006, materials.hoodieLight);
  const starShape = new THREE.Shape();
  for (let point = 0; point < 10; point += 1) {
    const radius = point % 2 ? 0.028 : 0.058;
    const angle = -Math.PI / 2 + point * Math.PI / 5;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;
    if (point === 0) starShape.moveTo(x, y);
    else starShape.lineTo(x, y);
  }
  starShape.closePath();
  const star = new THREE.Mesh(new THREE.ShapeGeometry(starShape), materials.star);
  star.position.set(-0.12, 0.4, -0.43);
  upperBody.add(star);

  const hemSeam = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.012, 6, 32), materials.hoodieLight);
  hemSeam.rotation.x = Math.PI / 2;
  hemSeam.position.set(0, -0.02, 0);
  upperBody.add(hemSeam);
  const drawstringMaterial = materials.bowLight;
  [-1, 1].forEach((side) => {
    tube(upperBody, [
      [side * 0.078, 0.75, -0.355],
      [side * 0.09, 0.56, -0.405],
      [side * 0.105, 0.34, -0.415]
    ], 0.016, drawstringMaterial);
    sphere(upperBody, materials.bow, [side * 0.105, 0.32, -0.415], [0.025, 0.036, 0.025], 14);
  });

  const armPivots = [];
  [-1, 1].forEach((side) => {
    const pivot = new THREE.Group();
    pivot.position.set(side * 0.4, 0.65, 0);
    const sleeve = createCapsuleMesh(0.15, 0.47, materials.hoodie);
    sleeve.position.set(side * 0.025, -0.27, 0);
    sleeve.rotation.z = side * -0.12;
    pivot.add(sleeve);
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.145, 0.11, 20), materials.hoodieLight);
    cuff.position.set(side * 0.045, -0.54, 0);
    cuff.rotation.z = side * -0.12;
    pivot.add(cuff);
    const cuffSeam = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.009, 6, 20), materials.hoodieShade);
    cuffSeam.rotation.x = Math.PI / 2;
    cuffSeam.position.set(side * 0.045, -0.54, 0);
    pivot.add(cuffSeam);
    sphere(pivot, materials.skin, [side * 0.05, -0.68, -0.015], [0.105, 0.115, 0.1], 18);
    upperBody.add(pivot);
    armPivots.push(pivot);
  });

  const headPivot = new THREE.Group();
  headPivot.position.set(0, 1.13, 0);
  upperBody.add(headPivot);
  sphere(headPivot, materials.skin, [0, 0, 0], [0.43, 0.48, 0.37], 40);
  [-1, 1].forEach((side) => {
    sphere(headPivot, materials.skin, [side * 0.414, -0.015, -0.005], [0.09, 0.12, 0.09], 24);
  });

  const eyePivots = [];
  [-1, 1].forEach((side) => {
    const eye = new THREE.Group();
    eye.position.set(side * 0.15, 0.055, -0.328);
    sphere(eye, materials.eyeWhite, [0, 0, 0], [0.095, 0.115, 0.06], 28);
    sphere(eye, materials.iris, [0, -0.006, -0.049], [0.056, 0.075, 0.038], 24);
    sphere(eye, materials.irisInner, [0, -0.01, -0.071], [0.039, 0.054, 0.025], 20);
    sphere(eye, materials.pupil, [0, -0.006, -0.088], [0.031, 0.046, 0.022], 20);
    sphere(eye, materials.eyeShine, [-0.018, 0.029, -0.106], [0.018, 0.023, 0.012], 14);
    sphere(eye, materials.eyeShine, [0.023, -0.023, -0.105], [0.008, 0.009, 0.007], 12);
    headPivot.add(eye);
    eyePivots.push(eye);

    tube(headPivot, [
      [side * 0.27, 0.205, -0.385],
      [side * 0.18, 0.235, -0.4],
      [side * 0.075, 0.215, -0.39]
    ], 0.018, materials.brow);
    for (let lash = 0; lash < 3; lash += 1) {
      const x = side * (0.21 + lash * 0.025);
      tube(headPivot, [[x, 0.13, -0.41], [x + side * 0.018, 0.165, -0.405]], 0.008, materials.brow);
    }
    sphere(headPivot, materials.blush, [side * 0.255, -0.105, -0.315], [0.082, 0.038, 0.022], 20);
  });
  sphere(headPivot, materials.skin, [0, -0.04, -0.375], [0.034, 0.04, 0.033], 18);
  tube(headPivot, [[-0.095, -0.155, -0.34], [0, -0.19, -0.365], [0.095, -0.155, -0.34]], 0.014, materials.brow);
  sphere(headPivot, materials.skin, [0, -0.213, -0.35], [0.045, 0.012, 0.012], 16);

  sphere(headPivot, materials.hair, [0, 0.29, 0.035], [0.48, 0.31, 0.4], 40);
  sphere(headPivot, materials.hair, [0, -0.18, 0.19], [0.4, 0.49, 0.28], 32);
  [-1, 1].forEach((side) => {
    const sideVolume = sphere(headPivot, materials.hair, [side * 0.39, -0.11, 0.055], [0.13, 0.4, 0.17], 28);
    sideVolume.rotation.z = side * -0.08;
    taperedTube(headPivot, [
      [side * 0.28, 0.34, -0.22],
      [side * 0.36, 0.14, -0.3],
      [side * 0.38, -0.12, -0.29],
      [side * 0.36, -0.43, -0.21]
    ], 0.055, materials.hair);
  });
  const fringe = sphere(headPivot, materials.hair, [0, 0.34, -0.35], [0.4, 0.085, 0.075], 40);
  fringe.rotation.z = -0.04;

  const ponytailPivot = new THREE.Group();
  ponytailPivot.position.set(0, 0.3, 0.35);
  headPivot.add(ponytailPivot);
  sphere(ponytailPivot, materials.hair, [0, 0.02, 0], [0.2, 0.17, 0.18], 28);
  const ponytailPoints = [
    [0, 0.02, 0.02], [0.05, 0.17, 0.08], [0.13, 0.2, 0.15],
    [0.21, 0.1, 0.22], [0.24, -0.14, 0.24], [0.21, -0.4, 0.21],
    [0.14, -0.67, 0.16], [0.08, -0.88, 0.1]
  ];
  taperedTube(ponytailPivot, ponytailPoints, 0.19, materials.hair);
  tube(ponytailPivot, [
    [0.03, 0.12, 0.14], [0.12, 0.15, 0.23], [0.21, 0.02, 0.4], [0.21, -0.28, 0.39], [0.15, -0.58, 0.32]
  ], 0.012, materials.hairShine);
  const hairTie = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.034, 10, 28), materials.bow);
  hairTie.rotation.x = Math.PI / 2;
  hairTie.position.set(0, 0.04, 0.02);
  ponytailPivot.add(hairTie);
  [
    [-0.11, 0.11, 0.12, materials.accentBlue],
    [0.11, 0.11, 0.12, materials.accentGold],
    [0, 0.17, 0.08, materials.bowLight]
  ].forEach(([x, y, z, material]) => sphere(ponytailPivot, material, [x, y, z], [0.028, 0.034, 0.026], 14));

  const bowPivot = new THREE.Group();
  bowPivot.position.set(0, 0.44, 0.12);
  ponytailPivot.add(bowPivot);
  const createBowLoop = (side, material) => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.bezierCurveTo(side * 0.08, 0.08, side * 0.27, 0.18, side * 0.34, 0.1);
    shape.bezierCurveTo(side * 0.43, -0.01, side * 0.26, -0.14, side * 0.13, -0.12);
    shape.bezierCurveTo(side * 0.06, -0.1, side * 0.03, -0.04, 0, 0);
    const loop = new THREE.Mesh(
      new THREE.ExtrudeGeometry(shape, {
        depth: 0.055, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.02, bevelThickness: 0.018
      }),
      material
    );
    loop.position.set(0, 0.015, -0.015);
    loop.rotation.z = side * -0.08;
    loop.castShadow = true;
    bowPivot.add(loop);
    return loop;
  };
  createBowLoop(-1, materials.bow);
  createBowLoop(1, materials.bowLight);
  sphere(bowPivot, materials.bow, [0, 0.01, -0.045], [0.09, 0.1, 0.09], 20);
  [-1, 1].forEach((side) => {
    const ribbonTail = sphere(bowPivot, side < 0 ? materials.bow : materials.bowLight, [side * 0.07, -0.13, 0.02], [0.06, 0.18, 0.045], 18);
    ribbonTail.rotation.z = side * -0.16;
  });

  playerGroup.userData.armPivots = armPivots;
  playerGroup.userData.legPivots = legPivots;
  playerGroup.userData.characterMotion = {
    upperBody, torso, headPivot, ponytailPivot, bowPivot, eyePivots,
    walkBlend: 0, turnBlend: 0
  };
  playerGroup.position.set(player.x, 0, player.z);
  playerGroup.rotation.y = player.yaw;
  playerGroup.scale.setScalar(1);
  playerGroup.traverse((object) => {
    if (object.isMesh) object.castShadow = true;
  });
  scene.add(playerGroup);
  playerGroup.visible = false;
}

function createCapsuleMesh(radius, length, material) {
  const capsule = new THREE.Group();
  const shaft = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, length, 12),
    material
  );
  capsule.add(shaft);
  [-1, 1].forEach((direction) => {
    const end = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 10), material);
    end.position.y = direction * length / 2;
    capsule.add(end);
  });
  return capsule;
}

function createExhibitions() {
  const stations = [];
  exhibits.forEach((exhibit) => {
    const position = polarPoint(exhibit.wallRadius - 0.18, exhibit.angle);
    const approach = polarPoint(exhibit.approachRadius, exhibit.angle);
    exhibit.position = position;
    exhibit.approach = approach;
    stations.push(createDisplay(exhibit));
  });
  const finalPosition = polarPoint(finalExhibit.wallRadius - 0.18, finalExhibit.angle);
  finalExhibit.position = finalPosition;
  finalExhibit.approach = polarPoint(finalExhibit.approachRadius, finalExhibit.angle);
  stations.push(createDisplay(finalExhibit, true));
  panelRecords = stations;
}

function createDisplay(exhibit, isFinal = false) {
  const group = new THREE.Group();
  const point = exhibit.position;
  const theme = getDisplayTheme(exhibit);
  const radialFace = exhibit.side === "inner"
    ? new THREE.Vector3(-Math.sin(exhibit.angle), 0, Math.cos(exhibit.angle))
    : new THREE.Vector3(Math.sin(exhibit.angle), 0, -Math.cos(exhibit.angle));
  group.position.set(point.x, 0, point.z);
  group.rotation.y = Math.atan2(radialFace.x, radialFace.z);

  const frameMaterial = new THREE.MeshStandardMaterial({
    color: theme.frame, roughness: 0.52, metalness: 0.025, emissive: 0x000000, emissiveIntensity: 0
  });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.68, 3.42, 0.19), frameMaterial);
  frame.position.y = 2.16;
  frame.castShadow = true;
  group.add(frame);

  const posterTexture = createPosterTexture(exhibit, theme);
  const poster = new THREE.Mesh(
    new THREE.PlaneGeometry(2.42, 3.16),
    new THREE.MeshStandardMaterial({
      map: posterTexture, emissive: 0xffffff, emissiveMap: posterTexture, emissiveIntensity: 0.035,
      roughness: 0.82, side: THREE.DoubleSide
    })
  );
  poster.position.set(0, 2.17, 0.104);
  group.add(poster);

  const halo = new THREE.Mesh(
    new THREE.PlaneGeometry(3.05, 3.78),
    new THREE.MeshBasicMaterial({ color: theme.glow, transparent: true, opacity: 0.08, depthWrite: false, side: THREE.DoubleSide })
  );
  halo.position.set(0, 2.17, -0.12);
  group.add(halo);

  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(1.5, 0.28, 0.12),
    new THREE.MeshStandardMaterial({ color: theme.frame, roughness: 0.62, metalness: 0.04 })
  );
  plaque.position.set(0, 0.34, 0.03);
  group.add(plaque);

  const glintMaterial = new THREE.MeshStandardMaterial({ color: theme.accent, metalness: 0.35, roughness: 0.42 });
  [-1, 1].forEach((side) => {
    const pin = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 8), glintMaterial);
    pin.position.set(side * 1.2, 3.66, 0.13);
    group.add(pin);
  });

  const glow = new THREE.PointLight(theme.glow, 0.1, 6, 2);
  glow.position.set(0, 2.7, 1.0);
  group.add(glow);

  if (["about", "education", "volunteering", "certificate", "future"].includes(exhibit.id)) {
    addFlowerAccent(group, 1.02, 3.42, 0.16, theme.flower);
  }
  const diamond = new THREE.Mesh(
    new THREE.BoxGeometry(0.13, 0.13, 0.07),
    new THREE.MeshStandardMaterial({ color: theme.accent, roughness: 0.42, metalness: 0.1 })
  );
  diamond.position.set(-1.06, 3.48, 0.15);
  diamond.rotation.z = Math.PI / 4;
  group.add(diamond);

  group.traverse((object) => {
    if (object.isMesh) object.userData.exhibitId = exhibit.id;
  });
  scene.add(group);
  return { id: exhibit.id, exhibit, group, frameMaterial, haloMaterial: halo.material, glow, theme, isFinal };
}

function addFlowerAccent(group, x, y, z, color) {
  const flower = new THREE.Group();
  const petalMaterial = new THREE.MeshStandardMaterial({ color, roughness: 0.56 });
  const centerMaterial = new THREE.MeshStandardMaterial({ color: museumColors.butter, roughness: 0.68 });
  for (let index = 0; index < 5; index += 1) {
    const angle = index * Math.PI * 2 / 5;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 10), petalMaterial);
    petal.position.set(Math.cos(angle) * 0.09, Math.sin(angle) * 0.09, 0);
    petal.scale.set(1, 1.2, 0.48);
    flower.add(petal);
  }
  const center = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 10), centerMaterial);
  center.position.z = 0.025;
  flower.add(center);
  flower.position.set(x, y, z);
  group.add(flower);
}

function createPosterTexture(exhibit, theme) {
  const posterCanvas = document.createElement("canvas");
  posterCanvas.width = 768;
  posterCanvas.height = 1000;
  const texture = new THREE.CanvasTexture(posterCanvas);
  texture.generateMipmaps = false;
  texture.minFilter = THREE.LinearFilter;
  texture.encoding = THREE.sRGBEncoding;
  texture.anisotropy = Math.min(renderer.capabilities.getMaxAnisotropy(), 4);

  const drawPoster = (image) => {
    const context = posterCanvas.getContext("2d");
    context.fillStyle = theme.paper;
    context.fillRect(0, 0, posterCanvas.width, posterCanvas.height);
    context.strokeStyle = theme.border;
    context.lineWidth = 3;
    context.strokeRect(22, 22, posterCanvas.width - 44, posterCanvas.height - 44);
    context.strokeStyle = theme.frameCss;
    context.lineWidth = 1;
    context.strokeRect(37, 37, posterCanvas.width - 74, posterCanvas.height - 74);

    if (image) {
      const box = { x: 64, y: 66, width: 640, height: 370 };
      const scale = Math.max(box.width / image.width, box.height / image.height);
      const cropWidth = box.width / scale;
      const cropHeight = box.height / scale;
      const cropX = (image.width - cropWidth) / 2;
      const cropY = (image.height - cropHeight) / 2;
      context.drawImage(image, cropX, cropY, cropWidth, cropHeight, box.x, box.y, box.width, box.height);
      context.strokeStyle = theme.frameCss;
      context.lineWidth = 8;
      context.strokeRect(box.x, box.y, box.width, box.height);
    } else {
      drawPosterIllustration(context, exhibit, theme);
    }

    const textStart = image ? 505 : 250;
    context.fillStyle = "#8b7557";
    context.font = "600 19px 'DM Sans', sans-serif";
    context.textAlign = "left";
    context.fillText(exhibit.order.toUpperCase(), 65, textStart);
    context.fillStyle = "#542d1c";
    context.font = "400 48px 'Playfair Display', Georgia, serif";
    const titleLines = exhibit.posterTitle.split("\n");
    titleLines.forEach((line, index) => context.fillText(line, 65, textStart + 66 + index * 58));
    const subY = textStart + 72 + titleLines.length * 58;
    context.fillStyle = "#85745f";
    context.font = "500 18px 'DM Sans', sans-serif";
    drawWrappedCanvasText(context, exhibit.posterSub.toUpperCase(), 65, subY, 630, 29);
    context.fillStyle = "#ad8958";
    context.fillRect(65, 897, 64, 3);
    context.fillStyle = "#8b7b68";
    context.font = "italic 17px 'Playfair Display', Georgia, serif";
    context.fillText(isFinalPoster(exhibit) ? "A journey still unfolding" : "Saliha Fataliyeva · Resume Museum", 65, 935);
    texture.needsUpdate = true;
  };

  if (exhibit.image) {
    drawPosterIllustration(posterCanvas.getContext("2d"), exhibit, theme);
    const image = new Image();
    image.onload = () => drawPoster(image);
    image.onerror = () => drawPoster(null);
    image.src = exhibit.image;
  } else {
    drawPoster(null);
  }
  return texture;
}

function drawPosterIllustration(context, exhibit, theme) {
  const background = context.createLinearGradient(64, 66, 704, 436);
  background.addColorStop(0, theme.frameCss);
  background.addColorStop(1, theme.paper);
  context.fillStyle = background;
  context.fillRect(64, 66, 640, 370);
  context.strokeStyle = theme.accentCss;
  context.lineWidth = 2;
  context.beginPath();
  context.arc(384, 249, 112, 0, Math.PI * 2);
  context.stroke();
  context.beginPath();
  context.arc(384, 249, 76, 0, Math.PI * 2);
  context.stroke();
  context.fillStyle = theme.frameCss;
  context.beginPath();
  context.arc(384, 249, 38, 0, Math.PI * 2);
  context.fill();
  for (let index = 0; index < 5; index += 1) {
    const angle = index * Math.PI * 2 / 5;
    context.beginPath();
    context.ellipse(556 + Math.cos(angle) * 20, 148 + Math.sin(angle) * 20, 10, 15, angle, 0, Math.PI * 2);
    context.fillStyle = theme.accentCss;
    context.globalAlpha = 0.52;
    context.fill();
  }
  context.globalAlpha = 1;
  context.fillStyle = theme.frameCss;
  context.beginPath();
  context.arc(556, 148, 8, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#725b40";
  context.font = "italic 32px 'Playfair Display', Georgia, serif";
  context.textAlign = "center";
  context.fillText(exhibit.posterSub.split("·")[0].slice(0, 30), 384, 406);
  context.textAlign = "left";
}

function drawWrappedCanvasText(context, text, x, y, maxWidth, lineHeight) {
  const words = text.split(/\s+/);
  let line = "";
  let lineY = y;
  words.forEach((word) => {
    const candidate = line ? `${line} ${word}` : word;
    if (context.measureText(candidate).width > maxWidth && line) {
      context.fillText(line, x, lineY);
      line = word;
      lineY += lineHeight;
    } else {
      line = candidate;
    }
  });
  if (line) context.fillText(line, x, lineY);
}

function isFinalPoster(exhibit) {
  return exhibit.id === "future";
}

function createMiniMap() {
  exhibits.forEach((exhibit, index) => {
    const point = polarPoint(exhibit.approachRadius, exhibit.angle);
    const marker = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    marker.setAttribute("cx", String(110 + point.x * 3.6));
    marker.setAttribute("cy", String(110 + point.z * 3.6));
    marker.setAttribute("r", index < 2 ? "3.1" : "2.7");
    marker.dataset.exhibit = exhibit.id;
    marker.dataset.tone = exhibit.id.startsWith("project")
      ? "projects"
      : ["technical", "creative", "communication", "languages"].includes(exhibit.id)
        ? "skills"
        : exhibit.id;
    miniMapExhibitions.append(marker);
  });
  const finalPoint = polarPoint(finalExhibit.approachRadius, finalExhibit.angle);
  const finalMarker = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  finalMarker.setAttribute("cx", String(110 + finalPoint.x * 3.6));
  finalMarker.setAttribute("cy", String(110 + finalPoint.z * 3.6));
  finalMarker.setAttribute("r", "3.6");
  finalMarker.dataset.tone = "future";
  finalMarker.classList.add("is-final");
  miniMapExhibitions.append(finalMarker);
}

function polarPoint(radius, angle) {
  return { x: Math.sin(angle) * radius, z: -Math.cos(angle) * radius };
}

function resizeRenderer() {
  if (!renderer) return;
  const width = Math.max(1, stage.clientWidth);
  const height = Math.max(1, stage.clientHeight);
  camera.aspect = width / height;
  camera.updateProjectionMatrix();
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 680 ? 1.25 : 1.65));
  renderer.setSize(width, height, false);
}

function startExploration() {
  if (mode !== "intro") return;
  mode = "transition";
  transitionElapsed = 0;
  playerGroup.visible = true;
  startButton.disabled = true;
  entryScreen.classList.add("is-leaving");
  museumHud.hidden = true;
  window.setTimeout(() => { entryScreen.hidden = true; }, 820);
}

function returnToEntrance() {
  closeExhibition(false);
  clearControls();
  currentPromptId = "";
  panelRecords.forEach((record) => setPanelHighlight(record, false));
  player.x = 0;
  player.z = -24.8;
  player.yaw = 0;
  targetYaw = player.yaw;
  playerGroup.position.set(player.x, 0, player.z);
  playerGroup.rotation.y = player.yaw;
  playerGroup.visible = false;
  camera.position.set(0, 40, -40);
  camera.lookAt(0, 0.8, -9);
  entryScreen.hidden = false;
  entryScreen.classList.remove("is-leaving");
  museumHud.hidden = true;
  nearbyPanel.hidden = true;
  hudOverline.textContent = "THE MUSEUM";
  hudTitle.textContent = "Follow the curved gallery";
  startButton.disabled = false;
  mode = "intro";
}

function restartExploration() {
  discovered.clear();
  exhibits.forEach((exhibit) => {
    const marker = miniMapExhibitions.querySelector(`[data-exhibit="${exhibit.id}"]`);
    if (marker) marker.classList.remove("is-discovered");
  });
  updateProgress();
  panelRecords.forEach((record) => setPanelHighlight(record, false));
  returnToEntrance();
}

function updateProgress() {
  progressCount.textContent = String(discovered.size);
  progressFill.style.width = `${discovered.size / exhibitionCount * 100}%`;
}

function setPanelHighlight(record, isActive) {
  record.haloMaterial.opacity = isActive ? 0.4 : 0.08;
  record.glow.intensity = isActive ? 0.9 : 0.1;
  record.frameMaterial.emissive.setHex(isActive ? record.theme.accent : 0x000000);
  record.frameMaterial.emissiveIntensity = isActive ? 0.18 : 0;
}

function updateNearbyExhibit() {
  if (mode !== "play") return;
  let closest = null;
  let closestDistance = Infinity;
  [...exhibits, finalExhibit].forEach((exhibit) => {
    const distance = Math.hypot(player.x - exhibit.approach.x, player.z - exhibit.approach.z);
    if (distance < closestDistance) {
      closest = exhibit;
      closestDistance = distance;
    }
  });
  const nextId = closestDistance <= 4.25 && closest ? closest.id : "";
  if (nextId === currentPromptId) return;
  currentPromptId = nextId;
  panelRecords.forEach((record) => setPanelHighlight(record, record.id === nextId));
  nearbyPanel.hidden = !closest || !nextId;
  if (closest && nextId) {
    const theme = getDisplayTheme(closest);
    nearbyPanel.style.setProperty("--nearby-accent", theme.accentCss);
    nearbyPanel.style.setProperty("--nearby-paper", theme.paper);
    nearbyKicker.textContent = closest.order;
    nearbyTitle.textContent = closest.title;
    hudOverline.textContent = closest.order;
    hudTitle.textContent = closest.title;
  } else {
    hudOverline.textContent = "THE MUSEUM";
    hudTitle.textContent = "Follow the curved gallery";
  }
}

function openExhibition(exhibit) {
  if (mode !== "play" || !exhibit) return;
  mode = "modal";
  clearControls();
  const theme = getDisplayTheme(exhibit);
  modal.style.setProperty("--modal-paper", theme.paper);
  modal.style.setProperty("--modal-accent", theme.accentCss);
  modal.style.setProperty("--modal-frame", theme.frameCss);
  modalKicker.textContent = exhibit.order;
  modalTitle.textContent = exhibit.title;
  modalBody.innerHTML = exhibit.content;
  modal.hidden = false;
  if (exhibit !== finalExhibit && !discovered.has(exhibit.id)) {
    discovered.add(exhibit.id);
    const marker = miniMapExhibitions.querySelector(`[data-exhibit="${exhibit.id}"]`);
    if (marker) marker.classList.add("is-discovered");
    updateProgress();
  }
  modalClose.focus();
}

function closeExhibition(restoreFocus = true) {
  if (modal.hidden) return;
  modal.hidden = true;
  modalBody.replaceChildren();
  if (mode === "modal") mode = "play";
  if (restoreFocus && !nearbyPanel.hidden) exploreButton.focus();
  updateNearbyExhibit();
}

function clearControls() {
  activeControls.clear();
  controlSources.clear();
  controlButtons.forEach((button) => button.classList.remove("is-pressed"));
  targetYaw = player.yaw;
  moveVelocity = 0;
  turnStepPending = false;
  turnStepRemaining = 0;
}

function isWalkable(x, z) {
  const radius = Math.hypot(x, z);
  if (radius <= 6.35) return true;
  if (radius > 26.1) return false;
  if (galleryRadii.some((galleryRadius) => Math.abs(radius - galleryRadius) <= 2.4)) return true;

  const angle = Math.atan2(x, -z);
  const isEntrancePath = angularDistance(angle, 0) <= 0.115 && radius >= 22.1 && radius <= 26.1;
  if (isEntrancePath) return true;

  return spokeAngles.some((spoke) => {
    const along = x * Math.sin(spoke) - z * Math.cos(spoke);
    const across = Math.abs(x * Math.cos(spoke) + z * Math.sin(spoke));
    return along >= 5.4 && along <= 23.0 && across <= 2.5;
  });
}

function angularDistance(first, second) {
  const difference = Math.atan2(Math.sin(first - second), Math.cos(first - second));
  return Math.abs(difference);
}

function canOccupy(x, z) {
  for (let index = 0; index < 8; index += 1) {
    const angle = index * Math.PI / 4;
    if (!isWalkable(x + Math.cos(angle) * characterRadius, z + Math.sin(angle) * characterRadius)) return false;
  }
  return isWalkable(x, z);
}

function movePlayer(deltaTime, time) {
  const left = activeControls.has("left");
  const right = activeControls.has("right");
  const turning = left !== right;
  const yawDifference = Math.atan2(Math.sin(targetYaw - player.yaw), Math.cos(targetYaw - player.yaw));
  const yawStep = Math.max(-turnSpeed * deltaTime, Math.min(turnSpeed * deltaTime, yawDifference));
  player.yaw = Math.atan2(Math.sin(player.yaw + yawStep), Math.cos(player.yaw + yawStep));

  if (turnStepPending && Math.abs(yawDifference) <= Math.abs(yawStep) + 0.001) {
    turnStepPending = false;
    turnStepRemaining = 0.36;
  }

  const forwardInput = Number(activeControls.has("forward")) - Number(activeControls.has("backward"));
  const turnWalkInput = !turnStepPending && turning ? 1 : 0;
  const turnStepInput = turnStepRemaining > 0 ? 1 : 0;
  const movementInput = forwardInput || turnWalkInput || turnStepInput;
  const targetSpeed = movementInput * walkSpeed;
  const responseRate = targetSpeed === 0 ? 7.5 : 9;
  moveVelocity += (targetSpeed - moveVelocity) * (1 - Math.exp(-deltaTime * responseRate));

  if (turnStepRemaining > 0 && !turning) {
    turnStepRemaining = Math.max(0, turnStepRemaining - deltaTime);
  }

  const startX = player.x;
  const startZ = player.z;
  const forwardX = -Math.sin(player.yaw);
  const forwardZ = -Math.cos(player.yaw);
  const moveX = forwardX * moveVelocity * deltaTime;
  const moveZ = forwardZ * moveVelocity * deltaTime;
  const nextX = player.x + moveX;
  const nextZ = player.z + moveZ;
  if (canOccupy(nextX, nextZ)) {
    player.x = nextX;
    player.z = nextZ;
  } else {
    if (canOccupy(nextX, player.z)) player.x = nextX;
    if (canOccupy(player.x, nextZ)) player.z = nextZ;
  }

  const displacementX = player.x - startX;
  const displacementZ = player.z - startZ;
  const actualSpeed = deltaTime > 0
    ? (displacementX * forwardX + displacementZ * forwardZ) / deltaTime
    : 0;
  const turnAmount = deltaTime > 0 ? yawStep / (deltaTime * turnSpeed) : 0;
  playerGroup.rotation.y = player.yaw;
  animateCharacter(deltaTime, actualSpeed / walkSpeed, turnAmount, time);
}

function animateCharacter(deltaTime, travel, turn, time) {
  const motion = playerGroup.userData.characterMotion;
  const blendSpeed = Math.min(1, deltaTime * 9);
  const walkTarget = Math.max(-1, Math.min(1, travel));
  motion.walkBlend += (walkTarget - motion.walkBlend) * blendSpeed;
  motion.turnBlend += (turn - motion.turnBlend) * blendSpeed;
  if (Math.abs(travel) > 0.01) gaitTime += deltaTime * walkSpeed * travel * (Math.PI * 2 / 1.45);

  const walk = motion.walkBlend;
  const stride = Math.sin(gaitTime) * walk;
  const idleBreath = Math.sin(time * 1.8);
  playerGroup.position.set(
    player.x,
    Math.abs(walk) > 0.01 ? Math.abs(Math.sin(gaitTime * 2)) * 0.045 * Math.abs(walk) : idleBreath * 0.012,
    player.z
  );
  motion.upperBody.rotation.z = -motion.turnBlend * 0.045 - stride * 0.025;
  motion.torso.scale.y = 1 + idleBreath * 0.008;
  motion.headPivot.rotation.y = Math.sin(time * 0.8) * 0.012;
  motion.headPivot.rotation.z = Math.sin(time * 1.1) * 0.008;
  motion.ponytailPivot.rotation.x = Math.sin(gaitTime * 0.55) * 0.15 * Math.abs(walk) + Math.sin(time * 1.5) * 0.025;
  motion.ponytailPivot.rotation.z = Math.cos(gaitTime * 0.48) * 0.12 * Math.abs(walk) - motion.turnBlend * 0.08;
  motion.bowPivot.rotation.z = Math.sin(gaitTime * 0.7) * 0.05 * Math.abs(walk) + Math.sin(time * 1.3) * 0.012;

  playerGroup.userData.armPivots[0].rotation.x = stride * 0.42 - motion.turnBlend * 0.04;
  playerGroup.userData.armPivots[1].rotation.x = -stride * 0.42 - motion.turnBlend * 0.04;
  playerGroup.userData.legPivots[0].rotation.x = -stride * 0.55;
  playerGroup.userData.legPivots[1].rotation.x = stride * 0.55;
  const blink = Math.pow(Math.max(0, Math.sin(time * 1.7 + 1)), 40);
  motion.eyePivots.forEach((eye) => { eye.scale.y = 1 - blink * 0.9; });
}

function updateCamera(deltaTime) {
  const forwardX = -Math.sin(player.yaw);
  const forwardZ = -Math.cos(player.yaw);
  const behindX = -forwardX * 7.6;
  const behindZ = -forwardZ * 7.6;
  const desiredPosition = new THREE.Vector3(player.x + behindX, 6.2, player.z + behindZ);
  const desiredTarget = new THREE.Vector3(player.x + forwardX * 3.6, 1.8, player.z + forwardZ * 3.6);
  const smooth = 1 - Math.exp(-deltaTime * 5.5);
  camera.position.lerp(desiredPosition, smooth);
  cameraTarget.lerp(desiredTarget, smooth);
  camera.lookAt(cameraTarget);
}

function updateMap() {
  miniMapPlayer.setAttribute("transform", `translate(${110 + player.x * 3.6} ${110 + player.z * 3.6}) rotate(${player.yaw * 180 / Math.PI})`);
}

function updateTransition(deltaTime) {
  transitionElapsed += deltaTime;
  const linear = Math.min(transitionElapsed / 2.1, 1);
  const eased = linear * linear * (3 - 2 * linear);
  player.z = -24.8 + eased * 9.8;
  const turnLinear = Math.min(transitionElapsed / 0.65, 1);
  const turnEased = turnLinear * turnLinear * (3 - 2 * turnLinear);
  player.yaw = Math.PI * turnEased;
  playerGroup.position.set(player.x, 0, player.z);
  playerGroup.rotation.y = player.yaw;

  const targetPosition = new THREE.Vector3(player.x, 6.2, player.z - 7.6);
  const targetLook = new THREE.Vector3(player.x, 1.8, player.z + 3.6);
  const overviewPosition = new THREE.Vector3(0, 40, -40);
  const overviewLook = new THREE.Vector3(0, 0.8, -9);
  camera.position.copy(overviewPosition).lerp(targetPosition, eased);
  camera.lookAt(overviewLook.clone().lerp(targetLook, eased));

  if (linear >= 1) {
    player.z = -15;
    player.yaw = Math.PI;
    targetYaw = player.yaw;
    playerGroup.position.set(player.x, 0, player.z);
    playerGroup.rotation.y = player.yaw;
    mode = "play";
    museumHud.hidden = false;
    cameraTarget.copy(targetLook);
  }
}

function renderFrame(time) {
  animationFrame = requestAnimationFrame(renderFrame);
  const deltaTime = previousTime ? Math.min((time - previousTime) / 1000, 0.045) : 0;
  previousTime = time;

  if (mode === "transition") {
    updateTransition(deltaTime);
    animateCharacter(deltaTime, transitionElapsed < 2.1 ? 1 : 0, 0, time / 1000);
  } else if (mode === "play") {
    movePlayer(deltaTime, time / 1000);
    updateCamera(deltaTime);
    updateNearbyExhibit();
  } else if (mode === "modal") {
    updateCamera(deltaTime);
  } else if (mode === "intro") {
    animateCharacter(deltaTime, 0, 0, time / 1000);
  }

  updateMap();
  renderer.render(scene, camera);
}

function setControl(control, isDown, source = "default") {
  if (!control) return;
  const sources = controlSources.get(control) || new Set();
  const wasDown = sources.size > 0;
  if (isDown) {
    sources.add(source);
  } else {
    sources.delete(source);
  }
  if (sources.size) {
    controlSources.set(control, sources);
    activeControls.add(control);
  } else {
    controlSources.delete(control);
    activeControls.delete(control);
  }
  const isActive = sources.size > 0;
  const button = controlButtons.find((item) => item.dataset.control === control);
  if (button) button.classList.toggle("is-pressed", isActive);

  if (isActive && !wasDown && (control === "left" || control === "right")) {
    const oppositeControl = control === "right" ? "left" : "right";
    if (activeControls.has(oppositeControl)) {
      targetYaw = player.yaw;
      turnStepPending = false;
      turnStepRemaining = 0;
    } else {
      const direction = control === "right" ? -1 : 1;
      targetYaw = Math.atan2(
        Math.sin(player.yaw + direction * Math.PI / 2),
        Math.cos(player.yaw + direction * Math.PI / 2)
      );
      turnStepPending = true;
      turnStepRemaining = 0;
    }
  }
}

startButton.addEventListener("click", startExploration);
exploreButton.addEventListener("click", () => {
  const exhibit = exhibits.find((item) => item.id === currentPromptId);
  if (exhibit) openExhibition(exhibit);
  else if (currentPromptId === "future") openExhibition(finalExhibit);
});
document.querySelector("#close-exhibition").addEventListener("click", () => closeExhibition());
document.querySelector("#modal-backdrop").addEventListener("click", () => closeExhibition());
document.querySelector("#return-entrance").addEventListener("click", returnToEntrance);
document.querySelector("#restart-game").addEventListener("click", restartExploration);

controlButtons.forEach((button) => {
  const control = button.dataset.control;
  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    setControl(control, true, `pointer:${event.pointerId}`);
    button.setPointerCapture(event.pointerId);
  });
  const release = (event) => setControl(control, false, `pointer:${event.pointerId}`);
  button.addEventListener("pointerup", release);
  button.addEventListener("pointercancel", release);
  button.addEventListener("lostpointercapture", release);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mode === "modal") {
    closeExhibition();
    return;
  }
  if ((event.key === "Enter" || event.key === " ") && mode === "intro" && event.target !== startButton) {
    startExploration();
    return;
  }
  if (event.key.toLowerCase() === "e" && mode === "play") {
    if (currentPromptId === "future") openExhibition(finalExhibit);
    else openExhibition(exhibits.find((item) => item.id === currentPromptId));
    return;
  }
  if (mode !== "play") return;
  const control = controlKeyMap[event.key];
  if (!control) return;
  event.preventDefault();
  if (event.repeat) return;
  setControl(control, true, `key:${event.code}`);
});

document.addEventListener("keyup", (event) => {
  const control = controlKeyMap[event.key];
  if (control) setControl(control, false, `key:${event.code}`);
});

window.addEventListener("blur", () => clearControls());
window.addEventListener("resize", resizeRenderer);

canvas.addEventListener("pointerdown", (event) => {
  if (mode !== "intro") return;
  const bounds = canvas.getBoundingClientRect();
  const pointer = new THREE.Vector2(
    (event.clientX - bounds.left) / bounds.width * 2 - 1,
    -((event.clientY - bounds.top) / bounds.height) * 2 + 1
  );
  const raycaster = new THREE.Raycaster();
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObject(playerGroup, true);
  if (hits.length) startExploration();
});

function initializeMapStation() {
  updateMap();
  updateProgress();
}

initializeMapStation();
