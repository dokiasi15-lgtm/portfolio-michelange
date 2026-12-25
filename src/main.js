import "./style.css";
import { PageFlip } from "page-flip";
import * as THREE from "three";

const BASE = import.meta.env.BASE_URL;
const ASSET = BASE + "assets/";
const SOURCE_PAGE_COUNT = 53;
const desktopSlides = import.meta.glob("../assets/page-[0-9][0-9].jpg", { eager: true, query: "?url", import: "default" });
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
  { page: 4, title: "Démarche & engagements" },
  { page: 5, title: "Formation & maîtrise logicielle" },
  { page: 6, title: "Expériences professionnelles" },
  { page: 7, title: "Projets sélectionnés" },
  { page: 8, title: "Projet 01 · Hôpital général de référence" },
  { page: 15, title: "Processus de conception · NOVA.KIN" },
  { page: 14, title: "Projet 02 · NOVA.KIN" },
  { page: 21, title: "Projet 03 · Galerie marchande, Limete" },
  { page: 29, title: "Projet 04 · Maison de l’Eau" },
  { page: 38, title: "Collaboration" },
  { page: 42, title: "Concours · Mémorial Vuluka" },
  { page: 46, title: "Galerie · regard architectural" },
  { page: 51, title: "Au-delà des projets" },
  { page: 53, title: "Contact & réseaux" }
];

const stage = document.getElementById("bookStage");
const host = document.getElementById("flipbookHost");
const loadMessage = document.getElementById("pageLoading");
const loadedPages = [];
const imageNodes = [];
let mobilePages = window.matchMedia("(max-width: 760px), (orientation: portrait) and (max-width: 1100px)").matches;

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

function makeDesktopPage(sourceNumber) {
  const label = titles[sourceNumber] || ("Portfolio · page " + String(sourceNumber).padStart(2, "0"));
  const page = document.createElement("div");
  page.className = "book-page landscape-page";
  page.setAttribute("role", "img");
  page.setAttribute("aria-label", label);
  const image = document.createElement("img");
  image.alt = label;
  image.decoding = "async";
  image.loading = "lazy";
  image.dataset.src = desktopSlides["../assets/page-" + String(sourceNumber).padStart(2, "0") + ".jpg"];
  imageNodes.push(image);
  page.appendChild(image);
  loadedPages.push(page);
  return page;
}

function populatePages(mobile) {
  host.innerHTML = "";
  loadedPages.length = 0;
  imageNodes.length = 0;
  for (let number = 2; number <= SOURCE_PAGE_COUNT; number += 1) {
    if (mobile) {
      host.appendChild(addSpreadPage(number, "left"));
      host.appendChild(addSpreadPage(number, "right"));
    } else {
      host.appendChild(makeDesktopPage(number));
    }
  }
  host.appendChild(makePage(ASSET + "media-page.svg", "Médias complémentaires du portfolio", ""));
  host.appendChild(makePage(ASSET + "contact-page.svg", "Contact · voir aussi la page 53 du portfolio", ""));
  host.appendChild(makePage(ASSET + "endpaper.svg", "Page de garde intérieure", ""));
  host.appendChild(makePage(ASSET + "back-cover.svg", "Quatrième de couverture · Michelange Matabaro, 2026", "hard"));
}
populatePages(mobilePages);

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
  const mainPageCount = mobilePages ? (SOURCE_PAGE_COUNT - 1) * 2 : SOURCE_PAGE_COUNT - 1;
  if (index >= mainPageCount) return index - mainPageCount + SOURCE_PAGE_COUNT + 1;
  return mobilePages ? Math.floor(index / 2) + 2 : index + 2;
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
let pendingSourcePage = null;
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
      width: mobilePages ? Math.max(280, window.innerWidth) : 560,
      height: mobilePages ? Math.max(315, window.innerHeight) : 396,
      size: "stretch",
      minWidth: mobilePages ? 280 : 420,
      maxWidth: mobilePages ? Math.max(280, window.innerWidth) : 900,
      minHeight: mobilePages ? 315 : 297,
      maxHeight: mobilePages ? Math.max(315, window.innerHeight) : 636,
      maxShadowOpacity: 0.38,
      flippingTime: 850,
      drawShadow: true,
      usePortrait: mobilePages,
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
      if (isOpen && pendingSourcePage !== null) {
        const mainPageCount = mobilePages ? (SOURCE_PAGE_COUNT - 1) * 2 : SOURCE_PAGE_COUNT - 1;
        const resumeIndex = pendingSourcePage <= SOURCE_PAGE_COUNT
          ? (mobilePages ? (pendingSourcePage - 2) * 2 : pendingSourcePage - 2)
          : mainPageCount + pendingSourcePage - SOURCE_PAGE_COUNT - 1;
        currentIndex = Math.max(0, Math.min(loadedPages.length - 1, resumeIndex));
        pageFlip.turnToPage(currentIndex);
        pendingSourcePage = null;
      }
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
  const n = Math.max(2, Math.min(53, Number(number) || 2));
  if (!isOpen) {
    pendingSourcePage = n;
    openBook();
    return;
  }
  if (!pageFlip) return;
  const index = mobilePages ? (n - 2) * 2 : n - 2;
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

let resizeBookTimer = 0;
window.addEventListener("resize", function () {
  window.clearTimeout(resizeBookTimer);
  resizeBookTimer = window.setTimeout(function () {
    const nextMobile = window.matchMedia("(max-width: 760px), (orientation: portrait) and (max-width: 1100px)").matches;
    if (nextMobile === mobilePages) return;
    pendingSourcePage = isOpen ? sourcePageFromIndex(currentIndex) : null;
    if (pageFlip && typeof pageFlip.destroy === "function") pageFlip.destroy();
    pageFlip = null;
    mobilePages = nextMobile;
    populatePages(mobilePages);
    startPageBook();
  }, 180);
});

const rendererCanvas = document.getElementById("bookModel");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 40);
let renderer;
function addFallbackCover() {
  stage.classList.add("no-webgl");
  if (stage.querySelector(".cover-fallback")) return;
  const fallback = document.createElement("img");
  fallback.className = "cover-fallback";
  fallback.src = ASSET + "cover-final.svg";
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
const coverTexture = textureLoader.load(ASSET + "cover-final.svg", function () {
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
  coverGroup.scale.x = portrait ? Math.min(1, aspect / (pageW / pageH)) : 1;
  coverGroup.position.x = -(pageW * coverGroup.scale.x) / 2;
  const desiredWidth = portrait ? pageW * coverGroup.scale.x * 1.05 : pageW * 2.13;
  const desiredHeight = pageH * (portrait ? 1.08 : 1.22);
  const fovRadians = (camera.fov * Math.PI) / 180;
  const distanceForHeight = desiredHeight / (2 * Math.tan(fovRadians / 2));
  const distanceForWidth = desiredWidth / (2 * aspect * Math.tan(fovRadians / 2));
  camera.position.set(0, 0, (portrait ? distanceForHeight : Math.max(distanceForHeight, distanceForWidth)) * 1.02);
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
    if (pendingSourcePage !== null) {
      const mainPageCount = mobilePages ? (SOURCE_PAGE_COUNT - 1) * 2 : SOURCE_PAGE_COUNT - 1;
      const targetIndex = pendingSourcePage <= SOURCE_PAGE_COUNT
        ? (mobilePages ? (pendingSourcePage - 2) * 2 : pendingSourcePage - 2)
        : mainPageCount + pendingSourcePage - SOURCE_PAGE_COUNT - 1;
      loadNear(targetIndex, 6);
      pageFlip.turnToPage(Math.max(0, Math.min(loadedPages.length - 1, targetIndex)));
      currentIndex = targetIndex;
      setProgress(currentIndex);
      pendingSourcePage = null;
    }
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
function makeNovaBrickTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#d2c0ad";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  const colors = ["#a96f4d", "#bb805a", "#c18a64", "#a97859", "#b7825d", "#c18d68"];
  const brickW = 58;
  const brickH = 26;
  for (let row = 0; row < 9; row += 1) {
    const offset = row % 2 ? -brickW / 2 : 0;
    for (let col = -1; col < 10; col += 1) {
      const x = col * brickW + offset + 2;
      const y = row * brickH + 2;
      const color = colors[(row * 5 + col * 3 + 20) % colors.length];
      ctx.fillStyle = color;
      ctx.fillRect(x, y, brickW - 4, brickH - 4);
      ctx.fillStyle = "rgba(255,238,215,.12)";
      ctx.fillRect(x + 2, y + 2, brickW - 8, 2);
      ctx.fillStyle = "rgba(63,43,31,.14)";
      ctx.fillRect(x + 3, y + brickH - 7, brickW - 10, 2);
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(2.4, 1.15);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
function buildNovaModel() {
  const brick = material(0xffffff, 0.92);
  brick.map = makeNovaBrickTexture();
  brick.bumpMap = brick.map;
  brick.bumpScale = 0.075;
  brick.color.set(0xd4b69c);
  const concrete = material(0xe2dbd0, 0.93);
  const frame = material(0xe8e0d3, 0.68);
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x71898a, roughness: 0.17, metalness: 0.12, transmission: 0.12, transparent: true, opacity: 0.84, side: THREE.DoubleSide });
  const mullion = material(0x4d5552, 0.46, 0.38);
  const roofMat = material(0x454847, 0.78, 0.12);
  const mortar = material(0xdbcbb9, 0.98);
  const red = material(0x9f3929, 0.62, 0.08);
  const soil = material(0x7e8068, 0.99);
  const pavingA = material(0xc7b9a7, 0.92);
  const pavingB = material(0xa98f78, 0.94);

  // Raised site and a paved public forecourt matching the frontal project render.
  makeVolumeBox(volumeWorld, 0, 0.02, 0, 18, 0.25, 16, soil);
  makeVolumeBox(volumeWorld, 0, 0.18, -0.25, 15.8, 0.12, 7.2, concrete);
  for (let row = 0; row < 5; row += 1) {
    for (let col = 0; col < 17; col += 1) {
      const x = -7.2 + col * 0.9;
      const z = 3.45 + row * 0.78;
      makeVolumeBox(volumeWorld, x, 0.265, z, 0.84, 0.035, 0.72, (row + col) % 3 === 0 ? pavingB : pavingA);
    }
  }

  // Main public wing and entrance portal.
  makeVolumeBox(volumeWorld, -4.15, 1.35, -0.2, 5.5, 2.25, 6.25, brick);
  makeVolumeBox(volumeWorld, 4.15, 1.35, -0.2, 5.5, 2.25, 6.25, brick);
  makeVolumeBox(volumeWorld, 0, 1.35, -0.35, 3.2, 2.25, 6.35, concrete);

  // Side wings wrap a triangular central courtyard, following the project plan.
  function addCourtyardWing(start, end, side) {
    const dx = end[0] - start[0];
    const dz = end[1] - start[1];
    const length = Math.hypot(dx, dz);
    const angle = -Math.atan2(dz, dx);
    const group = new THREE.Group();
    group.position.set((start[0] + end[0]) * 0.5, 0, (start[1] + end[1]) * 0.5);
    group.rotation.y = angle;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(length, 2.45, 2.55), brick);
    wall.position.y = 1.38;
    wall.castShadow = true;
    wall.receiveShadow = true;
    group.add(wall);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(length + 0.24, 0.18, 2.9), roofMat);
    roof.position.y = 2.69;
    roof.castShadow = true;
    roof.receiveShadow = true;
    group.add(roof);
    for (let bay = 0; bay < 6; bay += 1) {
      const x = -length * 0.38 + bay * length * 0.152;
      const pane = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.22, 0.045), glass);
      pane.position.set(x, 1.08, side * 1.295);
      group.add(pane);
      for (const frameX of [-0.49, 0.49]) {
        const mullionBar = new THREE.Mesh(new THREE.BoxGeometry(0.055, 1.3, 0.075), frame);
        mullionBar.position.set(x + frameX, 1.08, side * 1.32);
        group.add(mullionBar);
      }
      const sill = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.06, 0.08), frame);
      sill.position.set(x, 0.43, side * 1.32);
      group.add(sill);
    }
    volumeWorld.add(group);
  }
  addCourtyardWing([-6.75, 2.8], [0, -5.5], 1);
  addCourtyardWing([6.75, 2.8], [0, -5.5], -1);
  const roofShape = new THREE.Shape();
  roofShape.moveTo(-7.1, 2.6);
  roofShape.lineTo(0, 4.2);
  roofShape.lineTo(7.1, 2.6);
  roofShape.lineTo(7.1, 2.4);
  roofShape.lineTo(-7.1, 2.4);
  roofShape.closePath();
  const roofGeo = new THREE.ExtrudeGeometry(roofShape, { depth: 6.45, bevelEnabled: true, bevelSegments: 1, bevelSize: 0.035, bevelThickness: 0.035, curveSegments: 1 });
  roofGeo.translate(0, 0, -3.55);
  const roof = new THREE.Mesh(roofGeo, roofMat);
  roof.castShadow = true;
  roof.receiveShadow = true;
  volumeWorld.add(roof);
  for (let side = -1; side <= 1; side += 2) {
    const x0 = side < 0 ? -7.1 : 0;
    for (let i = 1; i < 11; i += 1) {
      const x = x0 + side * i * 0.62;
      const y = 4.2 - Math.abs(x) * (1.6 / 7.1);
      const seam = makeVolumeBox(volumeWorld, x, y + 0.014, -0.32, 0.025, 0.025, 6.42, material(0x69706c, 0.68, 0.14));
      seam.rotation.z = x < 0 ? -0.22 : 0.22;
    }
  }

  // Main glazed entrance: a light concrete triangular portal around the lobby.
  function rectBeam(a, b, width, depth, beamMaterial) {
    const start = new THREE.Vector3(a[0], a[1], a[2]);
    const end = new THREE.Vector3(b[0], b[1], b[2]);
    const direction = new THREE.Vector3().subVectors(end, start);
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, direction.length(), depth), beamMaterial);
    mesh.position.copy(start).add(end).multiplyScalar(0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    volumeWorld.add(mesh);
    return mesh;
  }
  const glassShape = new THREE.Shape();
  glassShape.moveTo(-2.05, 0.38);
  glassShape.lineTo(0, 3.28);
  glassShape.lineTo(2.05, 0.38);
  glassShape.closePath();
  const glassPane = new THREE.Mesh(new THREE.ShapeGeometry(glassShape), glass);
  glassPane.position.z = 2.88;
  volumeWorld.add(glassPane);
  rectBeam([-2.35, 0.38, 3.02], [0, 3.63, 3.02], 0.24, 0.32, frame);
  rectBeam([0, 3.63, 3.02], [2.35, 0.38, 3.02], 0.24, 0.32, frame);
  makeVolumeBox(volumeWorld, 0, 0.42, 3.02, 4.75, 0.2, 0.32, frame);
  makeVolumeBox(volumeWorld, 0, 0.52, 3.00, 0.045, 2.15, 0.04, mullion);
  for (let i = -3; i <= 3; i += 1) {
    if (i === 0) continue;
    makeVolumeBeam(volumeWorld, [i * 0.46, 0.5, 2.97], [i * 0.34, 2.48, 2.97], 0.025, mullion);
  }
  makeVolumeBeam(volumeWorld, [-1.66, 1.12, 2.96], [1.66, 1.12, 2.96], 0.023, mullion);

  // Recessed glazed bays and finely spaced brick screens along both wings.
  for (const side of [-1, 1]) {
    const wingCenter = side * 4.12;
    for (let bay = 0; bay < 3; bay += 1) {
      const x = wingCenter + side * (bay - 1) * 1.48;
      makeVolumeBox(volumeWorld, x, 1.08, 2.94, 0.92, 1.18, 0.07, glass);
      makeVolumeBox(volumeWorld, x - 0.49, 1.08, 2.99, 0.055, 1.28, 0.08, frame);
      makeVolumeBox(volumeWorld, x + 0.49, 1.08, 2.99, 0.055, 1.28, 0.08, frame);
      makeVolumeBox(volumeWorld, x, 1.68, 2.99, 1.02, 0.045, 0.08, frame);
    }
    // Open triangular terracotta lattice, matching the Lukasa-inspired screen in the project views.
    for (let col = 0; col < 12; col += 1) {
      const x = side < 0 ? -6.55 + col * 0.48 : 0.79 + col * 0.48;
      if (side < 0 && x > -2.65) continue;
      if (side > 0 && x > 6.55) continue;
      for (let row = 0; row < 4; row += 1) {
        const left = x + (row % 2) * 0.12;
        const y = 2.12 + row * 0.29;
        const right = left + 0.42;
        const apexX = left + 0.21;
        const apexY = y + 0.28;
        const z = 3.09;
        makeVolumeBeam(volumeWorld, [left, y, z], [right, y, z], 0.028, mortar);
        makeVolumeBeam(volumeWorld, [left, y, z], [apexX, apexY, z], 0.028, brick);
        makeVolumeBeam(volumeWorld, [apexX, apexY, z], [right, y, z], 0.028, brick);
        if ((col + row) % 2 === 0) {
          makeVolumeBeam(volumeWorld, [left + 0.21, y, z], [left + 0.105, y + 0.14, z], 0.018, mortar);
          makeVolumeBeam(volumeWorld, [left + 0.21, y, z], [left + 0.315, y + 0.14, z], 0.018, mortar);
        }
      }
    }
    for (let i = 0; i < 6; i += 1) {
      const x = wingCenter + side * (i - 2.5) * 0.76;
      makeVolumeBox(volumeWorld, x, 2.42, 3.12, 0.055, 1.85, 0.08, frame);
    }
  }

  // Broad approach steps, low planting beds and the red meeting-seat motif.
  for (let i = 0; i < 4; i += 1) {
    makeVolumeBox(volumeWorld, 0, 0.34 + i * 0.11, 3.65 + i * 0.43, 8.2 + i * 0.65, 0.14, 0.44, i % 2 ? pavingA : concrete);
  }
  for (const side of [-1, 1]) {
    makeVolumeBox(volumeWorld, side * 5.15, 0.42, 4.35, 2.9, 0.3, 0.68, soil);
    for (let i = 0; i < 7; i += 1) {
      const shrub = new THREE.Mesh(new THREE.SphereGeometry(0.17 + (i % 3) * 0.035, 9, 7), material(i % 2 ? 0x53684d : 0x76805e, 0.96));
      shrub.position.set(side * (4.1 + i * 0.33), 0.68, 4.05 + (i % 2) * 0.3);
      shrub.scale.y = 0.72;
      shrub.castShadow = true;
      volumeWorld.add(shrub);
    }
    makeVolumeBox(volumeWorld, side * 4.95, 0.84, 4.0, 1.45, 0.13, 0.42, red);
    makeVolumeBox(volumeWorld, side * 5.5, 1.05, 4.0, 0.14, 0.52, 0.42, red, side * -0.22);
  }
  for (const x of [-7.8, -6.65, 6.65, 7.8]) {
    makeVolumeCylinder(volumeWorld, x, 0.93, -2.6, 0.08, 1.35, material(0x655344, 0.9));
    const canopy = new THREE.Mesh(new THREE.ConeGeometry(0.58, 1.9, 12), material(0x617255, 0.95));
    canopy.position.set(x, 1.95, -2.6);
    canopy.scale.set(0.82, 1.2, 0.82);
    canopy.castShadow = true;
    volumeWorld.add(canopy);
  }
  // Tall cypress accents frame the entrance, as in the exterior perspectives.
  for (const x of [-3.55, 3.55]) {
    makeVolumeCylinder(volumeWorld, x, 1.1, 4.42, 0.055, 2.2, material(0x5c5143, 0.94));
    const cypress = new THREE.Mesh(new THREE.ConeGeometry(0.32, 2.55, 10), material(0x405b43, 0.96));
    cypress.position.set(x, 2.45, 4.42);
    cypress.scale.x = 0.72;
    cypress.castShadow = true;
    volumeWorld.add(cypress);
  }

  // Shallow reflecting basin in the forecourt, echoing the water feature in the perspective views.
  const basinStone = material(0xaaa294, 0.82);
  const basinWater = new THREE.MeshPhysicalMaterial({ color: 0x6f9292, roughness: 0.16, metalness: 0.12, transparent: true, opacity: 0.82 });
  makeVolumeBox(volumeWorld, 0, 0.12, 6.55, 7.4, 0.24, 2.0, basinStone);
  const waterSurface = new THREE.Mesh(new THREE.PlaneGeometry(7.05, 1.68), basinWater);
  waterSurface.rotation.x = -Math.PI / 2;
  waterSurface.position.set(0, 0.25, 6.55);
  volumeWorld.add(waterSurface);
  for (const side of [-1, 1]) {
    const jet = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 1.55, 0.27, 6.55),
      new THREE.Vector3(side * 1.05, 0.78, 6.55),
      new THREE.Vector3(side * 0.45, 0.32, 6.55)
    ]);
    const stream = new THREE.Mesh(new THREE.TubeGeometry(jet, 16, 0.025, 6, false), basinWater);
    stream.castShadow = true;
    volumeWorld.add(stream);
  }

  // Small site details give the model a human scale and a more complete frontage.
  const wood = material(0x71533d, 0.83);
  const warmMetal = material(0x4b4942, 0.62, 0.34);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 2; i += 1) {
      const x = side * (2.7 + i * 0.9);
      makeVolumeBox(volumeWorld, x, 0.43, 5.35, 1.05, 0.09, 0.38, wood);
      makeVolumeBox(volumeWorld, x, 0.62, 5.35, 0.045, 0.32, 0.045, warmMetal);
      for (const legX of [-0.4, 0.4]) makeVolumeBeam(volumeWorld, [x + legX, 0.25, 5.35], [x + legX, 0.43, 5.35], 0.045, warmMetal);
    }
    for (let i = 0; i < 3; i += 1) {
      const x = side * (7.2 + i * 0.46);
      makeVolumeCylinder(volumeWorld, x, 0.49, 3.05, 0.12, 0.43, material(0x8d7864, 0.92));
      const planter = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), material(i % 2 ? 0x617557 : 0x78815f, 0.95));
      planter.position.set(x, 0.82, 3.05);
      planter.scale.y = 1.2;
      planter.castShadow = true;
      volumeWorld.add(planter);
    }
  }
  // Two subtle scale figures keep the entrance and forecourt dimensions legible.
  const figure = material(0x353633, 0.78);
  for (const x of [-2.9, 3.0]) {
    makeVolumeCylinder(volumeWorld, x, 0.75, 5.45, 0.12, 0.72, figure, 0.8);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.105, 12, 10), material(0x80624c, 0.86));
    head.position.set(x, 1.19, 5.45);
    head.castShadow = true;
    volumeWorld.add(head);
  }
  document.getElementById("volumeCaption").textContent = "NOVA.KIN · entrée triangulaire, brique ajourée et parvis public. Glissez pour tourner, molette ou pincement pour zoomer.";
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
  volumeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  volumeRenderer.setSize(rect.width, rect.height, false);
  volumeCamera.aspect = rect.width / rect.height;
  volumeCamera.updateProjectionMatrix();
}
function ensureVolumeRenderer() {
  if (volumeRenderer) return true;
  try {
    volumeRenderer = new THREE.WebGLRenderer({ canvas: document.getElementById("volumeCanvas"), alpha: true, antialias: true, powerPreference: "low-power" });
    volumeRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    volumeRenderer.outputColorSpace = THREE.SRGBColorSpace;
    volumeRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    volumeRenderer.toneMappingExposure = 1.08;
    volumeRenderer.setClearColor(0x000000, 0);
    volumeRenderer.shadowMap.enabled = true;
    volumeRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
    volumeScene = new THREE.Scene();
    volumeCamera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    volumeCamera.position.set(8.8, 7, volumeDistance);
    volumeCamera.lookAt(0, 0.9, 0);
    volumeScene.add(new THREE.HemisphereLight(0xffead4, 0x45403a, 1.7));
    const light = new THREE.DirectionalLight(0xfff0d8, 3.1);
    light.position.set(-5, 10, 7);
    light.castShadow = true;
    light.shadow.mapSize.set(2048, 2048);
    light.shadow.camera.left = -14;
    light.shadow.camera.right = 14;
    light.shadow.camera.top = 14;
    light.shadow.camera.bottom = -14;
    light.shadow.camera.near = 0.5;
    light.shadow.camera.far = 32;
    light.shadow.bias = -0.00025;
    light.shadow.normalBias = 0.025;
    light.shadow.radius = 3;
    volumeScene.add(light);
    const fill = new THREE.DirectionalLight(0x9fb5b0, 1.2);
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

const portfolioAudio = document.getElementById("portfolioAudio");
const musicStatus = document.getElementById("musicStatus");
const musicButton = document.getElementById("musicButton");
portfolioAudio.loop = true;
portfolioAudio.volume = 0.28;
let pickedAudioUrl = "";
let preferredAudio = localStorage.getItem("matabaro-audio") || "laufey";
let currentMusicLabel = "Laufey · Falling Behind";
async function playPortfolioAudio(src, label) {
  if (src) portfolioAudio.src = src;
  currentMusicLabel = label;
  try {
    await portfolioAudio.play();
    musicButton.setAttribute("aria-pressed", "true");
    musicStatus.textContent = label + " · en cours";
    musicButton.title = "Mettre la musique en pause";
  } catch (error) {
    musicStatus.textContent = "toucher pour lancer";
    musicButton.title = "Le navigateur attend une action pour démarrer la musique.";
  }
}
document.getElementById("playLaufey").addEventListener("click", function () {
  preferredAudio = "laufey";
  localStorage.setItem("matabaro-audio", preferredAudio);
  playPortfolioAudio(ASSET + "music/laufey-falling-behind.m4a", "Laufey");
});
document.getElementById("musicFile").addEventListener("change", function (event) {
  const file = event.currentTarget.files && event.currentTarget.files[0];
  if (!file) return;
  if (pickedAudioUrl) URL.revokeObjectURL(pickedAudioUrl);
  pickedAudioUrl = URL.createObjectURL(file);
  preferredAudio = "custom";
  localStorage.setItem("matabaro-audio", "custom");
  playPortfolioAudio(pickedAudioUrl, file.name.replace(/\.[^.]+$/, "").slice(0, 22));
});
musicButton.addEventListener("click", async function () {
  if (!portfolioAudio.paused) {
    portfolioAudio.pause();
    musicButton.setAttribute("aria-pressed", "false");
    musicStatus.textContent = "en pause";
    musicButton.title = "Reprendre la musique";
  } else if (portfolioAudio.src) {
    await playPortfolioAudio("", currentMusicLabel);
  } else if (preferredAudio === "laufey") {
    await playPortfolioAudio(ASSET + "music/laufey-falling-behind.m4a", "Laufey");
  } else {
    document.getElementById("musicFile").click();
  }
});

const menu = document.getElementById("portfolioMenu");
const menuButton = document.getElementById("menuButton");
function setMenu(open) {
  menu.classList.toggle("open", open);
  document.getElementById("menuScrim").classList.toggle("open", open);
  menu.setAttribute("aria-hidden", String(!open));
  menuButton.setAttribute("aria-expanded", String(open));
  if (open) document.getElementById("closeMenu").focus();
}
menuButton.addEventListener("click", function () { setMenu(!menu.classList.contains("open")); });
document.getElementById("closeMenu").addEventListener("click", function () { setMenu(false); menuButton.focus(); });
document.getElementById("menuScrim").addEventListener("click", function () { setMenu(false); });
document.getElementById("exploreButton").addEventListener("click", function () { setMenu(false); openExplore(); });
document.getElementById("tocButton").addEventListener("click", function () { setMenu(false); openToc(); });
document.getElementById("homeButton").addEventListener("click", function () { setMenu(false); closeBook(); });
document.getElementById("themeButton").addEventListener("click", function () { setTheme(themeIndex + 1); });
if (preferredAudio === "custom") musicStatus.textContent = "choisir à nouveau";
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    if (volumePanel.classList.contains("open")) openExploreAgain();
    else if (explorePanel.classList.contains("open")) closeExplore();
    else if (menu.classList.contains("open")) setMenu(false);
  }
});



