import "./style.css";
import { PageFlip } from "page-flip";
import * as THREE from "three";

const BASE = import.meta.env.BASE_URL;
const ASSET = BASE + "assets/";
const SOURCE_PAGE_COUNT = 53;
const titles = {
  2: "Contenus",
  3: "À propos",
  4: "Engagements & initiatives",
  5: "Parcours académique & maîtrise logicielle",
  6: "Expériences professionnelles",
  7: "Projets sélectionnés",
  8: "Projet 01 · Hôpital général de référence",
  9: "Hôpital · documents techniques",
  10: "Hôpital · perspectives",
  11: "Hôpital · vue aérienne",
  12: "Hôpital · plans & coupes",
  13: "Hôpital · croquis",
  14: "Projet 02 · NOVA.KIN",
  15: "NOVA.KIN · processus conceptuel",
  16: "NOVA.KIN · documents techniques",
  17: "NOVA.KIN · perspective",
  18: "NOVA.KIN · développement",
  19: "NOVA.KIN · croquis",
  20: "NOVA.KIN · présentation",
  21: "Projet 03 · Galerie marchande, Limete 7e rue",
  22: "Galerie marchande · plans & élévations",
  23: "Galerie marchande · site existant",
  24: "Galerie marchande · perspective",
  25: "Galerie marchande · documents techniques",
  26: "Galerie marchande · vue aérienne",
  27: "Galerie marchande · espaces intérieurs",
  28: "Galerie marchande · croquis",
  29: "Projet 04 · Maison de l’Eau",
  30: "Maison de l’Eau · paysage & parcours",
  31: "Maison de l’Eau · plans",
  32: "Maison de l’Eau · perspective",
  33: "Maison de l’Eau · plan paysager",
  34: "Maison de l’Eau · développement",
  35: "Maison de l’Eau · perspectives",
  36: "Maison de l’Eau · ambiances",
  37: "Maison de l’Eau · esquisses",
  38: "Collaboration",
  39: "École maternelle, primaire & secondaire",
  40: "Projet scolaire · perspectives",
  41: "Projet scolaire · images du projet",
  42: "Concours",
  43: "Mémorial Vuluka · esquisses",
  44: "Mémorial Vuluka · concept",
  45: "Regard architectural",
  46: "Photographie architecturale · introduction",
  47: "Regard architectural · photographie",
  48: "Regard architectural · photographie",
  49: "Regard architectural · photographie",
  50: "Regard architectural · photographie",
  51: "Au-delà des projets",
  52: "Au-delà des projets · texte",
  53: "Merci"
};
const chapters = [
  { page: 2, title: "Contenus" },
  { page: 3, title: "À propos" },
  { page: 4, title: "Engagements & initiatives" },
  { page: 5, title: "Parcours académique & maîtrise logicielle" },
  { page: 6, title: "Expériences professionnelles" },
  { page: 7, title: "Projets sélectionnés" },
  { page: 8, title: "Projet 01 · Hôpital général de référence" },
  { page: 14, title: "Projet 02 · NOVA.KIN" },
  { page: 21, title: "Projet 03 · Galerie marchande, Limete" },
  { page: 29, title: "Projet 04 · Maison de l’Eau" },
  { page: 38, title: "Collaboration" },
  { page: 42, title: "Concours · Mémorial Vuluka" },
  { page: 45, title: "Regard architectural" },
  { page: 51, title: "Au-delà des projets" },
  { page: 54, title: "Médias complémentaires" },
  { page: 55, title: "Contact" }
];

const stage = document.getElementById("bookStage");
const host = document.getElementById("flipbookHost");
const loadMessage = document.getElementById("pageLoading");
const loadedPages = [];
const imageNodes = [];

function makePage(src, alt, density) {
  const page = document.createElement("div");
  page.className = "book-page";
  if (density) page.dataset.density = density;
  page.setAttribute("role", "img");
  page.setAttribute("aria-label", alt);
  const image = document.createElement("img");
  image.alt = alt;
  image.decoding = "async";
  image.loading = "lazy";
  image.dataset.src = src;
  imageNodes.push(image);
  page.appendChild(image);
  loadedPages.push(page);
  return page;
}

function addSpreadPage(sourceNumber, side) {
  const label = titles[sourceNumber] || ("Portfolio · page " + String(sourceNumber).padStart(2, "0"));
  const sideLabel = side === "left" ? "page gauche" : "page droite";
  return makePage(
    ASSET + "spreads/spread-" + String(sourceNumber).padStart(2, "0") + "-" + side + ".jpg",
    label + " · " + sideLabel,
    ""
  );
}

for (let number = 2; number <= SOURCE_PAGE_COUNT; number += 1) {
  host.appendChild(addSpreadPage(number, "left"));
  host.appendChild(addSpreadPage(number, "right"));
}
host.appendChild(makePage(ASSET + "media-page.svg", "Médias complémentaires à intégrer ultérieurement", ""));
host.appendChild(makePage(ASSET + "contact-page.svg", "Coordonnées de Michelange Matabaro à compléter", ""));
host.appendChild(makePage(ASSET + "endpaper.svg", "Page de garde intérieure", ""));
host.appendChild(makePage(ASSET + "back-cover.svg", "Quatrième de couverture · Michelange Matabaro, 2026", "hard"));

function loadNear(center, radius) {
  const first = Math.max(0, center - radius);
  const last = Math.min(imageNodes.length - 1, center + radius);
  for (let index = first; index <= last; index += 1) {
    const image = imageNodes[index];
    if (!image.getAttribute("src") && image.dataset.src) {
      image.setAttribute("src", image.dataset.src);
    }
  }
  for (let index = 0; index < imageNodes.length; index += 1) {
    if (Math.abs(index - center) > radius + 4) {
      const image = imageNodes[index];
      if (image.getAttribute("src")) image.removeAttribute("src");
    }
  }
}

function sourcePageFromIndex(index) {
  if (index >= 104) return index === 104 ? 54 : index === 105 ? 55 : index === 106 ? 56 : 57;
  return Math.floor(index / 2) + 2;
}

function titleFromIndex(index) {
  const sourcePage = sourcePageFromIndex(index);
  if (sourcePage === 54) return "Médias complémentaires";
  if (sourcePage === 55) return "Contact";
  if (sourcePage === 56) return "Quatrième de couverture";
  return titles[sourcePage] || "Portfolio architectural";
}

function setProgress(index) {
  const safeIndex = Math.max(0, Math.min(loadedPages.length - 1, index));
  const sourcePage = sourcePageFromIndex(safeIndex);
  document.getElementById("progressFill").style.width =
    ((safeIndex + 1) / loadedPages.length) * 100 + "%";
  document.getElementById("currentTitle").textContent = titleFromIndex(safeIndex);
  document.getElementById("counter").textContent =
    sourcePage >= 54 ? (sourcePage === 54 ? "MÉDIAS" : sourcePage === 55 ? "CONTACT" : "FIN") :
    "PAGE " + String(sourcePage).padStart(2, "0") + " / 53";
  document.getElementById("pageInput").value = String(Math.min(sourcePage, 53));
  document.getElementById("prevButton").disabled = safeIndex <= 0;
  document.getElementById("nextButton").disabled = safeIndex >= loadedPages.length - 1;
}

let pageFlip;
const pageTurnAudio = new Audio(ASSET + "magazine-page-turn.mp3");
pageTurnAudio.preload = "auto";
pageTurnAudio.volume = 0.92;
pageTurnAudio.setAttribute("aria-hidden", "true");
pageTurnAudio.tabIndex = -1;
pageTurnAudio.style.display = "none";
document.body.appendChild(pageTurnAudio);
let pageSoundStopTimer = 0;
function playPageTurn() {
  window.clearTimeout(pageSoundStopTimer);
  pageTurnAudio.pause();
  pageTurnAudio.currentTime = 0;
  pageTurnAudio.play().catch(function () {
    console.info("Le bruitage de feuilletage n’est pas disponible sur cet appareil.");
  });
  pageSoundStopTimer = window.setTimeout(function () {
    pageTurnAudio.pause();
    pageTurnAudio.currentTime = 0;
  }, 1700);
}
let currentIndex = 0;
let isOpen = false;
let isAnimating = false;
let zoom = 1;

function startPageBook() {
  try {
    pageFlip = new PageFlip(host, {
      width: 400,
      height: 450,
      size: "stretch",
      minWidth: 280,
      maxWidth: 720,
      minHeight: 315,
      maxHeight: 810,
      maxShadowOpacity: 0.38,
      flippingTime: 850,
      drawShadow: true,
      usePortrait: window.matchMedia("(max-width: 760px)").matches,
      startZIndex: 1,
      startPage: 0,
      autoSize: false,
      showCover: false,
      mobileScrollSupport: false,
      swipeDistance: 28
    });
    loadNear(0, 6);
    pageFlip.loadFromHTML(loadedPages);
    pageFlip.on("init", function (event) {
      currentIndex = event.data.page || 0;
      setProgress(currentIndex);
      loadNear(currentIndex, 6);
      loadMessage.classList.add("hidden");
    });
    pageFlip.on("flip", function (event) {
      currentIndex = Number(event.data);
      setProgress(currentIndex);
      loadNear(currentIndex, 6);
    });
    pageFlip.on("changeOrientation", function (event) {
      setBookOrientation(event.data);
    });
    pageFlip.on("changeState", function (event) {
      const flipping = event.data === "flipping";
      if (flipping && !isAnimating) playPageTurn();
      isAnimating = flipping;
    });
  } catch (error) {
    console.error("Le livre feuilletable n’a pas pu démarrer.", error);
    loadMessage.textContent = "Le livre n’a pas pu être chargé.";
    loadMessage.classList.remove("hidden");
  }
}

function gotoSourcePage(number) {
  if (!pageFlip || !isOpen) return;
  const n = Math.max(2, Math.min(53, Number(number) || 2));
  const index = (n - 2) * 2;
  loadNear(index, 6);
  pageFlip.turnToPage(index);
  currentIndex = index;
  setProgress(currentIndex);
  closeToc();
}

function nextPage() {
  if (pageFlip && isOpen && !isAnimating) pageFlip.flipNext("bottom");
}
function previousPage() {
  if (pageFlip && isOpen && !isAnimating) pageFlip.flipPrev("bottom");
}

function openToc() {
  document.getElementById("tocPanel").classList.add("open");
  document.getElementById("closeToc").focus();
}
function closeToc() {
  document.getElementById("tocPanel").classList.remove("open");
}
function buildToc() {
  const list = document.getElementById("tocList");
  chapters.forEach(function (chapter) {
    const button = document.createElement("button");
    button.className = "toc-item";
    button.type = "button";
    const pageTag = chapter.page > 53 ? "rubrique à compléter" : "page " + String(chapter.page).padStart(2, "0");
    const numberLabel = chapter.page > 53 ? "—" : String(chapter.page).padStart(2, "0");
    button.innerHTML =
      "<b>" + numberLabel + "</b>" +
      "<span>" + chapter.title + "<small>" + pageTag + "</small></span>";
    button.addEventListener("click", function () {
      if (chapter.page === 54) {
        loadNear(104, 4);
        pageFlip.turnToPage(104);
        currentIndex = 104;
        setProgress(currentIndex);
        closeToc();
      } else if (chapter.page === 55) {
        loadNear(105, 4);
        pageFlip.turnToPage(105);
        currentIndex = 105;
        setProgress(currentIndex);
        closeToc();
      } else {
        gotoSourcePage(chapter.page);
      }
    });
    list.appendChild(button);
  });
}

buildToc();
startPageBook();

const rendererCanvas = document.getElementById("bookModel");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 40);
let renderer;
function addFallbackCover() {
  stage.classList.add("no-webgl");
  if (stage.querySelector(".cover-fallback")) return;
  const fallback = document.createElement("img");
  fallback.className = "cover-fallback";
  fallback.src = ASSET + "cover-art.jpg";
  fallback.alt = "Couverture architecturale de Michelange Matabaro, portfolio 2026";
  stage.prepend(fallback);
}
try {
  renderer = new THREE.WebGLRenderer({ canvas: rendererCanvas, alpha: true, antialias: true, powerPreference: "low-power" });
} catch (error) {
  addFallbackCover();
  console.warn("WebGL est indisponible, le livre restera feuilletable.", error);
}
const webglAvailable = Boolean(renderer);
if (!renderer) {
  renderer = {
    capabilities: { getMaxAnisotropy: function () { return 1; } },
    shadowMap: {},
    setPixelRatio: function () {},
    setClearColor: function () {},
    setSize: function () {},
    setAnimationLoop: function () {},
    render: function () {}
  };
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.setClearColor(0x000000, 0);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
scene.add(new THREE.HemisphereLight(0xfff6ed, 0x705347, 1.8));
const keyLight = new THREE.DirectionalLight(0xfff4e9, 3.1);
keyLight.position.set(-2.5, 3.5, 4);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.camera.left = -2;
keyLight.shadow.camera.right = 2;
keyLight.shadow.camera.top = 2;
keyLight.shadow.camera.bottom = -2;
scene.add(keyLight);
const fillLight = new THREE.DirectionalLight(0xffffff, 1.1);
fillLight.position.set(2.5, -1, 3);
scene.add(fillLight);

const pageW = 1.02;
const pageH = 1.145;
const clayMat = new THREE.MeshStandardMaterial({ color: 0xb9917f, roughness: 0.84 });
const edgeMat = new THREE.MeshStandardMaterial({ color: 0xe8ded5, roughness: 0.95 });
const paperMat = new THREE.MeshStandardMaterial({ color: 0xf6f2ed, roughness: 0.96 });
const spineMat = new THREE.MeshStandardMaterial({ color: 0x92705f, roughness: 0.88 });
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(4.8, 4),
  new THREE.ShadowMaterial({ opacity: 0.19 })
);
ground.position.z = -0.28;
ground.receiveShadow = true;
scene.add(ground);

function makeBox(width, height, depth, material, x, y, z, parent) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  (parent || scene).add(mesh);
  return mesh;
}
const closedStack = makeBox(pageW * 1.02, pageH * 1.02, 0.12, edgeMat, 0, 0, -0.04, scene);
const leftStack = makeBox(pageW, pageH, 0.1, edgeMat, -pageW / 2, 0, -0.08, scene);
const rightStack = makeBox(pageW, pageH, 0.1, edgeMat, pageW / 2, 0, -0.08, scene);
const openSpine = makeBox(0.08, pageH * 1.02, 0.16, spineMat, 0, 0, -0.06, scene);
leftStack.visible = false;
rightStack.visible = false;
openSpine.visible = false;
const leftCover = makeBox(pageW * 1.015, pageH * 1.015, 0.045, clayMat, -pageW / 2, 0, -0.15, scene);
const rightCover = makeBox(pageW * 1.015, pageH * 1.015, 0.045, clayMat, pageW / 2, 0, -0.15, scene);
leftCover.visible = false;
rightCover.visible = false;

const textureLoader = new THREE.TextureLoader();
const coverTexture = textureLoader.load(ASSET + "cover-art.jpg", function () {
  coverTexture.colorSpace = THREE.SRGBColorSpace;
  coverTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
});
const hardCoverMaterials = [
  clayMat, clayMat, clayMat, clayMat,
  new THREE.MeshStandardMaterial({ map: coverTexture, roughness: 0.87 }),
  spineMat
];
const coverGroup = new THREE.Group();
coverGroup.position.set(-pageW / 2, 0, 0.08);
const coverLeaf = makeBox(pageW, pageH, 0.085, hardCoverMaterials, pageW / 2, 0, 0, coverGroup);
coverGroup.visible = true;
scene.add(coverGroup);

function setBookOrientation(mode) {
  const portrait = mode === "portrait";
  leftStack.visible = !portrait && isOpen;
  rightStack.visible = isOpen;
  leftCover.visible = !portrait && isOpen;
  rightCover.visible = isOpen;
  openSpine.visible = isOpen;
  closedStack.visible = !isOpen;
  if (portrait) {
    rightStack.position.x = 0;
    rightCover.position.x = 0;
  } else {
    rightStack.position.x = pageW / 2;
    rightCover.position.x = pageW / 2;
    leftStack.position.x = -pageW / 2;
    leftCover.position.x = -pageW / 2;
  }
}
setBookOrientation("landscape");

function resizeScene() {
  const width = Math.max(1, stage.clientWidth);
  const height = Math.max(1, stage.clientHeight);
  const aspect = width / height;
  renderer.setSize(width, height, false);
  camera.aspect = aspect;
  const portrait = aspect < 1.1;
  const desiredWidth = portrait ? pageW * 1.15 : pageW * 2.13;
  const desiredHeight = pageH * 1.22;
  const fovRadians = (camera.fov * Math.PI) / 180;
  const distanceForHeight = desiredHeight / (2 * Math.tan(fovRadians / 2));
  const distanceForWidth = desiredWidth / (2 * aspect * Math.tan(fovRadians / 2));
  camera.position.set(0, 0, Math.max(distanceForHeight, distanceForWidth) * 1.05);
  camera.lookAt(0, 0, 0);
  camera.updateProjectionMatrix();
}
const observer = new ResizeObserver(resizeScene);
observer.observe(stage);
resizeScene();

let webglReady = webglAvailable;
function renderLoop() {
  requestAnimationFrame(renderLoop);
  if (!webglReady) return;
  renderer.render(scene, camera);
}
try {
  renderer.setAnimationLoop(function () {
    renderer.render(scene, camera);
  });
} catch (error) {
  webglReady = false;
  stage.classList.add("no-webgl");
  console.warn("Rendu 3D indisponible, le livre restera feuilletable.", error);
}

function animateCover(from, to, done) {
  const start = performance.now();
  const duration = 930;
  function frame(now) {
    const t = Math.min(1, (now - start) / duration);
    const eased = 1 - Math.pow(1 - t, 3);
    coverGroup.rotation.y = from + (to - from) * eased;
    coverGroup.position.z = 0.08 + Math.sin(t * Math.PI) * 0.055;
    if (t < 1) requestAnimationFrame(frame);
    else {
      coverGroup.position.z = 0.08;
      if (done) done();
    }
  }
  requestAnimationFrame(frame);
}

function openBook() {
  if (isOpen || isAnimating) return;
  isAnimating = true;
  stage.classList.add("opening");
  document.getElementById("hint").textContent = "FAITES GLISSER LE COIN D’UNE PAGE · FLÈCHES ← →";
  leftStack.visible = true;
  rightStack.visible = true;
  leftCover.visible = true;
  rightCover.visible = true;
  openSpine.visible = true;
  closedStack.visible = false;
  loadNear(0, 6);
  animateCover(0, -Math.PI, function () {
    coverGroup.visible = false;
    isOpen = true;
    stage.classList.remove("closed", "opening");
    stage.classList.add("open");
    setBookOrientation(pageFlip.getOrientation());
    isAnimating = false;
  });
}

function closeBook() {
  if (!isOpen || isAnimating) return;
  isAnimating = true;
  stage.classList.remove("open");
  stage.classList.add("closing");
  currentIndex = 0;
  loadNear(0, 6);
  pageFlip.turnToPage(0);
  setProgress(0);
  coverGroup.visible = true;
  animateCover(-Math.PI, 0, function () {
    isOpen = false;
    stage.classList.remove("closing");
    stage.classList.add("closed");
    document.getElementById("hint").textContent = "CLIQUEZ SUR LA COUVERTURE POUR OUVRIR · FLÈCHES ← →";
    leftStack.visible = false;
    rightStack.visible = false;
    openSpine.visible = false;
    leftCover.visible = false;
    rightCover.visible = false;
    closedStack.visible = true;
    isAnimating = false;
  });
}

document.getElementById("openBook").addEventListener("click", openBook);
document.getElementById("homeButton").addEventListener("click", closeBook);
document.getElementById("brandHome").addEventListener("click", function (event) {
  event.preventDefault();
  closeBook();
});
document.getElementById("tocButton").addEventListener("click", openToc);
document.getElementById("closeToc").addEventListener("click", closeToc);
document.getElementById("tocPanel").addEventListener("click", function (event) {
  if (event.target.id === "tocPanel") closeToc();
});
document.getElementById("prevButton").addEventListener("click", previousPage);
document.getElementById("nextButton").addEventListener("click", nextPage);
document.getElementById("cornerPrev").addEventListener("click", previousPage);
document.getElementById("cornerNext").addEventListener("click", nextPage);
document.getElementById("goPage").addEventListener("click", function () {
  gotoSourcePage(document.getElementById("pageInput").value);
});
document.getElementById("pageInput").addEventListener("keydown", function (event) {
  if (event.key === "Enter") gotoSourcePage(event.currentTarget.value);
});
document.getElementById("zoomIn").addEventListener("click", function () {
  zoom = Math.min(1.18, zoom + 0.06);
  host.style.transform = window.matchMedia("(max-width:760px)").matches
    ? "translate(-50%,-50%) scale(" + zoom + ")"
    : "scale(" + zoom + ")";
});
document.getElementById("zoomOut").addEventListener("click", function () {
  zoom = Math.max(0.86, zoom - 0.06);
  host.style.transform = window.matchMedia("(max-width:760px)").matches
    ? "translate(-50%,-50%) scale(" + zoom + ")"
    : "scale(" + zoom + ")";
});
document.getElementById("fullButton").addEventListener("click", function () {
  if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
    document.documentElement.requestFullscreen();
  } else if (document.exitFullscreen) {
    document.exitFullscreen();
  }
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") closeToc();
  if (event.key === "ArrowRight" || event.key === " ") {
    if (isOpen) {
      event.preventDefault();
      nextPage();
    }
  }
  if (event.key === "ArrowLeft" && isOpen) {
    event.preventDefault();
    previousPage();
  }
  if (event.key === "Home" && isOpen) closeBook();
});

rendererCanvas.addEventListener("webglcontextlost", function () {
  webglReady = false;
  addFallbackCover();
});
rendererCanvas.addEventListener("webglcontextrestored", function () {
  webglReady = true;
});
setProgress(0);

const projectJourneys = [
  {
    page: 8, number: "01", title: "Hôpital général de référence", tag: "Santé · site en pente",
    description: "La topographie devient un principe d’organisation des flux, de l’accessibilité et des espaces de soin.",
    image: "page-11.jpg", model: "hospital"
  },
  {
    page: 14, number: "02", title: "NOVA.KIN", tag: "Innovation · FIKIN, Kinshasa",
    description: "Centre d’incubation et de promotion de l’innovation technologique congolaise.",
    image: "spreads/spread-14-left.jpg", model: "nova"
  },
  {
    page: 21, number: "03", title: "Galerie marchande", tag: "Architecture commerciale · Limete",
    description: "Une séquence d’espaces commerciaux organisée autour d’une structure architecturale expressive.",
    image: "spreads/spread-21-left.jpg", model: "gallery"
  },
  {
    page: 29, number: "04", title: "Maison de l’Eau", tag: "Culture · rivière Djili",
    description: "Centre culturel et pédagogique dédié à l’eau et aux écosystèmes de la rivière Djili.",
    image: "spreads/spread-29-left.jpg", model: "water"
  }
];

const explorePanel = document.getElementById("explorePanel");
const volumePanel = document.getElementById("volumePanel");
let currentJourney = 0;
let volumeRenderer = null;
let volumeScene = null;
let volumeCamera = null;
let volumeWorld = null;
let volumeFrame = 0;
let volumeDragging = false;
let volumeLastPointer = null;
let volumeAutoSpin = true;
let volumeDistance = 13;

function buildJourneyRail() {
  const rail = document.getElementById("chapterRail");
  projectJourneys.forEach(function (project, index) {
    const card = document.createElement("article");
    card.className = "chapter-card";
    card.innerHTML =
      '<div class="chapter-art"><img src="' + ASSET + project.image + '" alt="Vue du projet ' + project.title + '" loading="lazy"><span class="chapter-number">CHAPITRE ' + project.number + '</span></div>' +
      '<div class="chapter-content"><small>' + project.tag + '</small><h2>' + project.title + '</h2><p>' + project.description + '</p>' +
      '<div class="chapter-actions"><button class="book-action" type="button">Feuilleter le dossier ↗</button><button class="model-action" type="button">Voir en 3D ◇</button></div></div>';
    card.querySelector(".book-action").addEventListener("click", function () { openJourneyInBook(index); });
    card.querySelector(".model-action").addEventListener("click", function () { openVolume(index); });
    rail.appendChild(card);
  });
}

function openExplore() {
  explorePanel.classList.add("open");
  explorePanel.setAttribute("aria-hidden", "false");
  document.getElementById("closeExplore").focus();
}
function closeExplore() {
  explorePanel.classList.remove("open");
  explorePanel.setAttribute("aria-hidden", "true");
}
function openJourneyInBook(index) {
  const journey = projectJourneys[index];
  closeVolume();
  closeExplore();
  if (!isOpen) {
    openBook();
    window.setTimeout(function () { gotoSourcePage(journey.page); }, 1020);
  } else {
    gotoSourcePage(journey.page);
  }
}

function material(color, roughness, metalness) {
  return new THREE.MeshStandardMaterial({ color: color, roughness: roughness === undefined ? 0.78 : roughness, metalness: metalness || 0 });
}
function makeVolumeBox(parent, x, y, z, sx, sy, sz, mat, rz) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(sx, sy, sz), mat);
  mesh.position.set(x, y, z);
  if (rz) mesh.rotation.z = rz;
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function makeVolumeCylinder(parent, x, y, z, radius, height, mat, topRadius) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(topRadius === undefined ? radius : topRadius, radius, height, 12), mat);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}
function makeVolumeBeam(parent, a, b, radius, mat) {
  const start = new THREE.Vector3(a[0], a[1], a[2]);
  const end = new THREE.Vector3(b[0], b[1], b[2]);
  const direction = new THREE.Vector3().subVectors(end, start);
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius * 0.7, radius, direction.length(), 8), mat);
  mesh.position.copy(start).add(end).multiplyScalar(0.5);
  mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
  mesh.castShadow = true;
  parent.add(mesh);
  return mesh;
}
function addVolumeGround() {
  const groundMat = material(document.body.dataset.theme === "night" ? 0x393a35 : 0xb9a58d, 0.98);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(24, 18), groundMat);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.18;
  ground.receiveShadow = true;
  volumeWorld.add(ground);
  const grid = new THREE.GridHelper(20, 20, 0x947f6d, 0x8b7a6d);
  grid.position.y = -0.15;
  grid.material.transparent = true;
  grid.material.opacity = 0.18;
  volumeWorld.add(grid);
}
function buildHospitalModel() {
  const brick = material(0xa86f51), plaster = material(0xe4d7c5), glass = material(0x789394, 0.31, 0.12), dark = material(0x443b35);
  const site = makeVolumeBox(volumeWorld, 0, 0, 0, 13, 0.22, 8, material(0x8e7967));
  site.rotation.z = -0.08;
  const blocks = [
    [-3.8, 1.0, -0.25, 4.4, 1.8, 5.7, brick],
    [0.4, 1.55, 0, 4.0, 2.9, 6.1, plaster],
    [4.0, 0.78, 0.35, 3.0, 1.36, 5.2, brick]
  ];
  blocks.forEach(function (b) { makeVolumeBox(volumeWorld, b[0], b[1], b[2], b[3], b[4], b[5], b[6]); });
  for (let level = 0; level < 3; level += 1) {
    for (let i = 0; i < 7; i += 1) makeVolumeBox(volumeWorld, -0.85 + i * 0.47, 0.82 + level * 0.72, 3.09, 0.28, 0.39, 0.035, glass);
  }
  for (let i = 0; i < 6; i += 1) makeVolumeBox(volumeWorld, -5.3 + i * 0.38, 1.02, 2.62, 0.14, 1.55, 0.16, plaster);
  makeVolumeBox(volumeWorld, 0, 0.2, 4.7, 9.8, 0.08, 0.8, dark);
  document.getElementById("volumeCaption").textContent = "Lecture volumétrique · volumes étagés sur la pente du site";
}
function buildNovaModel() {
  const brick = material(0xb8794e), concrete = material(0xe5d5bf), glass = material(0x607e80, 0.28, 0.16), dark = material(0x413831);
  makeVolumeBox(volumeWorld, 0, 0.12, 0, 14, 0.24, 9, material(0x9b8976));
  makeVolumeBox(volumeWorld, -3.7, 1.08, 0, 5.4, 1.9, 5.7, brick);
  makeVolumeBox(volumeWorld, 3.7, 1.08, 0, 5.4, 1.9, 5.7, brick);
  makeVolumeBox(volumeWorld, 0, 1.28, -0.15, 2.4, 2.3, 5.9, concrete);
  makeVolumeBox(volumeWorld, -3.6, 2.15, 0, 5.2, 0.14, 5.6, dark, 0.09);
  makeVolumeBox(volumeWorld, 3.6, 2.15, 0, 5.2, 0.14, 5.6, dark, -0.09);
  for (let row = 0; row < 3; row += 1) for (let col = 0; col < 9; col += 1) makeVolumeBox(volumeWorld, -6 + col * 0.59, 0.55 + row * 0.47, 2.89, 0.36, 0.26, 0.04, glass);
  for (let i = 0; i < 11; i += 1) makeVolumeBox(volumeWorld, -6.2 + i * 0.47, 1.16, 2.96, 0.09, 1.82, 0.12, concrete);
  makeVolumeBox(volumeWorld, 0, 0.25, 3.25, 2.4, 0.5, 0.12, glass);
  document.getElementById("volumeCaption").textContent = "Lecture volumétrique · seuil central et ailes de programme";
}
function buildGalleryModel() {
  const brick = material(0x987353), roof = material(0xe5ddcf), glass = material(0x89999a, 0.28), floor = material(0x51473f);
  makeVolumeBox(volumeWorld, 0, 0.06, 0, 15, 0.12, 7, floor);
  for (let i = 0; i < 8; i += 1) {
    const x = -6.4 + i * 1.83;
    makeVolumeCylinder(volumeWorld, x, 1.3, -2.15, 0.19, 2.5, brick, 0.36);
    makeVolumeCylinder(volumeWorld, x, 1.3, 2.15, 0.19, 2.5, brick, 0.36);
    makeVolumeBeam(volumeWorld, [x, 2.15, -2.12], [x - 0.85, 3.05, -1.5], 0.17, brick);
    makeVolumeBeam(volumeWorld, [x, 2.15, -2.12], [x + 0.85, 3.05, -1.5], 0.17, brick);
    makeVolumeBeam(volumeWorld, [x, 2.15, 2.12], [x - 0.85, 3.05, 1.5], 0.17, brick);
    makeVolumeBeam(volumeWorld, [x, 2.15, 2.12], [x + 0.85, 3.05, 1.5], 0.17, brick);
    makeVolumeBox(volumeWorld, x, 3.15, 0, 1.95, 0.18, 6.1, roof);
    makeVolumeBox(volumeWorld, x, 1.1, 0, 0.12, 0.07, 5.4, glass);
  }
  document.getElementById("volumeCaption").textContent = "Lecture volumétrique · répétition des portées et des colonnes";
}
function buildWaterModel() {
  const concrete = material(0xe2d2bb), timber = material(0x906a47), glass = material(0x799293, 0.25, 0.1), water = material(0x5c8c8b, 0.22, 0.12);
  const river = new THREE.Mesh(new THREE.PlaneGeometry(22, 15), water);
  river.rotation.x = -Math.PI / 2;
  river.position.set(0, -0.24, -1);
  volumeWorld.add(river);
  const island = new THREE.Mesh(new THREE.CylinderGeometry(6.6, 6.6, 0.32, 48), material(0x8e9979));
  island.scale.z = 0.58;
  island.position.set(0, -0.03, 0.1);
  volumeWorld.add(island);
  const ringShape = new THREE.Shape();
  ringShape.absellipse(0, 0, 5.3, 3.1, 0, Math.PI * 2, false, 0);
  const inner = new THREE.Path();
  inner.absellipse(0, 0, 4.25, 2.18, 0, Math.PI * 2, true, 0);
  ringShape.holes.push(inner);
  const ringGeometry = new THREE.ExtrudeGeometry(ringShape, { depth: 1.55, bevelEnabled: false, curveSegments: 48 });
  ringGeometry.rotateX(-Math.PI / 2);
  ringGeometry.translate(0, 0.15, 0);
  const ring = new THREE.Mesh(ringGeometry, concrete);
  ring.castShadow = true;
  ring.receiveShadow = true;
  volumeWorld.add(ring);
  const roofShape = new THREE.Shape();
  roofShape.absellipse(0, 0, 5.7, 3.48, 0, Math.PI * 2, false, 0);
  const roofHole = new THREE.Path();
  roofHole.absellipse(0, 0, 4.05, 1.98, 0, Math.PI * 2, true, 0);
  roofShape.holes.push(roofHole);
  const roofGeometry = new THREE.ExtrudeGeometry(roofShape, { depth: 0.24, bevelEnabled: false, curveSegments: 48 });
  roofGeometry.rotateX(-Math.PI / 2);
  roofGeometry.translate(0, 1.86, 0);
  const roofMesh = new THREE.Mesh(roofGeometry, timber);
  roofMesh.castShadow = true;
  volumeWorld.add(roofMesh);
  for (let i = 0; i < 28; i += 1) {
    const t = (i / 28) * Math.PI * 2;
    const x = 4.68 * Math.cos(t);
    const z = 2.53 * Math.sin(t);
    makeVolumeBox(volumeWorld, x, 0.96, z, 0.13, 1.4, 0.16, i % 2 ? glass : timber, -t);
  }
  document.getElementById("volumeCaption").textContent = "Lecture volumétrique · pavillon, paysage et lisière d’eau";
}
function clearVolumeModel() {
  if (!volumeWorld) return;
  while (volumeWorld.children.length) {
    const child = volumeWorld.children.pop();
    child.traverse(function (node) {
      if (node.geometry) node.geometry.dispose();
      if (node.material) {
        if (Array.isArray(node.material)) node.material.forEach(function (m) { m.dispose(); });
        else node.material.dispose();
      }
    });
  }
}
function resizeVolume() {
  if (!volumeRenderer || !volumePanel.classList.contains("open")) return;
  const rect = document.getElementById("volumeStage").getBoundingClientRect();
  if (!rect.width || !rect.height) return;
  volumeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  volumeRenderer.setSize(rect.width, rect.height, false);
  volumeCamera.aspect = rect.width / rect.height;
  volumeCamera.updateProjectionMatrix();
}
function ensureVolumeRenderer() {
  if (volumeRenderer) return true;
  try {
    volumeRenderer = new THREE.WebGLRenderer({ canvas: document.getElementById("volumeCanvas"), alpha: true, antialias: true, powerPreference: "low-power" });
    volumeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    volumeRenderer.shadowMap.enabled = true;
    volumeRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
    volumeScene = new THREE.Scene();
    volumeCamera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    volumeCamera.position.set(8.8, 7, volumeDistance);
    volumeCamera.lookAt(0, 0.9, 0);
    volumeScene.add(new THREE.HemisphereLight(0xffead4, 0x45403a, 2.15));
    const light = new THREE.DirectionalLight(0xfff0d8, 3.3);
    light.position.set(-5, 10, 7);
    light.castShadow = true;
    volumeScene.add(light);
    const fill = new THREE.DirectionalLight(0x9fb5b0, 1.5);
    fill.position.set(7, 4, -5);
    volumeScene.add(fill);
    volumeWorld = new THREE.Group();
    volumeScene.add(volumeWorld);
    volumeRenderer.setAnimationLoop(function () {
      if (volumePanel.classList.contains("open")) {
        if (volumeAutoSpin && !volumeDragging) volumeWorld.rotation.y += 0.0018;
        volumeRenderer.render(volumeScene, volumeCamera);
      }
    });
    return true;
  } catch (error) {
    document.getElementById("volumeCaption").textContent = "La maquette 3D n’est pas disponible dans ce navigateur.";
    return false;
  }
}
function renderJourneyModel(index) {
  currentJourney = (index + projectJourneys.length) % projectJourneys.length;
  const project = projectJourneys[currentJourney];
  document.getElementById("volumeTitle").textContent = project.title;
  document.getElementById("volumeEyebrow").textContent = "CHAPITRE " + project.number + " · MAQUETTE EXPLORATOIRE";
  document.getElementById("volumeOpenBook").textContent = "Ouvrir le dossier · page " + String(project.page).padStart(2, "0") + " ↗";
  document.getElementById("volumeCaption").textContent = "Faites glisser pour tourner · molette pour rapprocher";
  if (!ensureVolumeRenderer()) return;
  clearVolumeModel();
  addVolumeGround();
  if (project.model === "hospital") buildHospitalModel();
  if (project.model === "nova") buildNovaModel();
  if (project.model === "gallery") buildGalleryModel();
  if (project.model === "water") buildWaterModel();
  volumeWorld.rotation.set(0, -0.48, 0);
  volumeDistance = project.model === "gallery" ? 17 : project.model === "water" ? 14.5 : 13;
  volumeCamera.position.set(volumeDistance * 0.68, volumeDistance * 0.54, volumeDistance);
  volumeCamera.lookAt(0, 0.9, 0);
  resizeVolume();
}
function openVolume(index) {
  closeExplore();
  volumePanel.classList.add("open");
  volumePanel.setAttribute("aria-hidden", "false");
  renderJourneyModel(index);
  document.getElementById("closeVolume").focus();
}
function closeVolume() {
  volumePanel.classList.remove("open");
  volumePanel.setAttribute("aria-hidden", "true");
}
function openExploreAgain() {
  closeVolume();
  openExplore();
}
buildJourneyRail();
document.getElementById("exploreButton").addEventListener("click", openExplore);
document.getElementById("closeExplore").addEventListener("click", closeExplore);
document.getElementById("exploreHome").addEventListener("click", function (event) { event.preventDefault(); closeExplore(); });
document.getElementById("closeVolume").addEventListener("click", openExploreAgain);
document.getElementById("volumePrevious").addEventListener("click", function () { renderJourneyModel(currentJourney - 1); });
document.getElementById("volumeNext").addEventListener("click", function () { renderJourneyModel(currentJourney + 1); });
document.getElementById("volumeOpenBook").addEventListener("click", function () { openJourneyInBook(currentJourney); });
document.getElementById("resetVolume").addEventListener("click", function () {
  volumeDistance = currentJourney === 2 ? 17 : currentJourney === 3 ? 14.5 : 13;
  volumeWorld.rotation.set(0, -0.48, 0);
  volumeCamera.position.set(volumeDistance * 0.68, volumeDistance * 0.54, volumeDistance);
  volumeCamera.lookAt(0, 0.9, 0);
});
document.getElementById("spinVolume").addEventListener("click", function (event) {
  volumeAutoSpin = !volumeAutoSpin;
  event.currentTarget.setAttribute("aria-pressed", String(volumeAutoSpin));
  event.currentTarget.textContent = volumeAutoSpin ? "Rotation · active" : "Rotation · pause";
});
const volumeStage = document.getElementById("volumeStage");
volumeStage.addEventListener("pointerdown", function (event) { volumeDragging = true; volumeLastPointer = [event.clientX, event.clientY]; volumeStage.setPointerCapture(event.pointerId); });
volumeStage.addEventListener("pointermove", function (event) {
  if (!volumeDragging || !volumeLastPointer || !volumeWorld) return;
  const dx = event.clientX - volumeLastPointer[0];
  const dy = event.clientY - volumeLastPointer[1];
  volumeWorld.rotation.y += dx * 0.008;
  volumeWorld.rotation.x = Math.max(-0.22, Math.min(0.32, volumeWorld.rotation.x + dy * 0.003));
  volumeLastPointer = [event.clientX, event.clientY];
});
volumeStage.addEventListener("pointerup", function () { volumeDragging = false; volumeLastPointer = null; });
volumeStage.addEventListener("pointercancel", function () { volumeDragging = false; volumeLastPointer = null; });
volumeStage.addEventListener("wheel", function (event) {
  if (!volumeCamera) return;
  event.preventDefault();
  volumeDistance = Math.max(8, Math.min(24, volumeDistance + event.deltaY * 0.009));
  volumeCamera.position.set(volumeDistance * 0.68, volumeDistance * 0.54, volumeDistance);
  volumeCamera.lookAt(0, 0.9, 0);
}, { passive: false });
window.addEventListener("resize", resizeVolume);

const themeNames = ["argile", "nuit", "papier"];
const storedTheme = localStorage.getItem("matabaro-theme");
let themeIndex = Math.max(0, themeNames.indexOf(storedTheme));
function setTheme(index) {
  themeIndex = (index + themeNames.length) % themeNames.length;
  const name = themeNames[themeIndex];
  document.body.dataset.theme = name;
  document.getElementById("themeButton").textContent = "Thème · " + name;
  localStorage.setItem("matabaro-theme", name);
}
setTheme(themeIndex);
document.getElementById("themeButton").addEventListener("click", function () { setTheme(themeIndex + 1); });

const jazzAudio = new Audio("https://cdn.pixabay.com/audio/2025/05/08/audio_07264c7f8e.mp3");
jazzAudio.loop = true;
jazzAudio.preload = "none";
jazzAudio.volume = 0.24;
jazzAudio.setAttribute("aria-hidden", "true");
jazzAudio.tabIndex = -1;
jazzAudio.style.display = "none";
document.body.appendChild(jazzAudio);
async function toggleJazz() {
  const button = document.getElementById("musicButton");
  if (!jazzAudio.paused) {
    jazzAudio.pause();
    button.setAttribute("aria-pressed", "false");
    button.textContent = "♫ Jazz · écouter";
    return;
  }
  try {
    await jazzAudio.play();
    button.setAttribute("aria-pressed", "true");
    button.textContent = "♫ Jazz · en cours";
  } catch (error) {
    button.textContent = "Jazz · indisponible";
    button.title = "La piste de MaksymMalko est hébergée sur Pixabay et demande une connexion Internet.";
  }
}
document.getElementById("musicButton").title = "Jazz Background Music — MaksymMalko · Pixabay (licence Pixabay)";
document.getElementById("musicButton").addEventListener("click", toggleJazz);
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    if (volumePanel.classList.contains("open")) openExploreAgain();
    else if (explorePanel.classList.contains("open")) closeExplore();
  }
});



