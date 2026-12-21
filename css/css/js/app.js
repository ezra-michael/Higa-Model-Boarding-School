/* PAGE ROUTING + MENU + SLIDERS */

const pages = document.querySelectorAll('.page');
const menuLinks = document.querySelectorAll('.side-menu a[data-page]');
const allPageLinks = document.querySelectorAll('a[data-page]');

const menuToggle = document.getElementById('menuToggle');
const closeMenu = document.getElementById('closeMenu');
const sideMenu = document.getElementById('sideMenu');
const menuOverlay = document.getElementById('menuOverlay');

const aboutToggle = document.getElementById('aboutToggle');
const aboutSubMenu = document.getElementById('aboutSubMenu');
const aboutPages = ['about-intro','about-leadership','about-founder','about-faqs'];

const campusToggle = document.getElementById('campusToggle');
const campusSubMenu = document.getElementById('campusSubMenu');
const campusPages = ['campus','campus-sustainability'];

const academicsToggle = document.getElementById('academicsToggle');
const academicsSubMenu = document.getElementById('academicsSubMenu');
const academicsPages = ['academics','academics-facility','academics-thinking'];

const studentLifeToggle = document.getElementById('studentLifeToggle');
const studentLifeSubMenu = document.getElementById('studentLifeSubMenu');
const studentLifePages = [
  'student-life-residential',
  'student-life-clubs',
  'student-life-service',
  'student-life-newspaper',
  'student-life-meet'
];

/* MENU OPEN / CLOSE */
function openMenu(){
  sideMenu.classList.add('open');
  menuOverlay.classList.add('open');
  menuToggle.setAttribute('aria-expanded','true');
}

function closeMenuFn(){
  sideMenu.classList.remove('open');
  menuOverlay.classList.remove('open');
  menuToggle.setAttribute('aria-expanded','false');
}

function toggleSubMenu(toggleBtn, subMenu, forceOpen){
  const shouldOpen = typeof forceOpen === 'boolean'
    ? forceOpen
    : !subMenu.classList.contains('open');

  subMenu.classList.toggle('open', shouldOpen);
  toggleBtn.setAttribute('aria-expanded', shouldOpen ? 'true' : 'false');
}

/* SHOW PAGE */
function showPage(pageId){
  if(!document.getElementById(pageId)) pageId = 'home';

  pages.forEach(p => p.classList.toggle('active', p.id === pageId));
  menuLinks.forEach(a => a.classList.toggle('active', a.dataset.page === pageId));

  const inAbout = aboutPages.includes(pageId);
  aboutToggle.classList.toggle('active', inAbout);
  if(inAbout) toggleSubMenu(aboutToggle, aboutSubMenu, true);

  const inCampus = campusPages.includes(pageId);
  campusToggle.classList.toggle('active', inCampus);
  if(inCampus) toggleSubMenu(campusToggle, campusSubMenu, true);

  const inAcademics = academicsPages.includes(pageId);
  academicsToggle.classList.toggle('active', inAcademics);
  if(inAcademics) toggleSubMenu(academicsToggle, academicsSubMenu, true);

  const inStudentLife = studentLifePages.includes(pageId);
  studentLifeToggle.classList.toggle('active', inStudentLife);
  if(inStudentLife) toggleSubMenu(studentLifeToggle, studentLifeSubMenu, true);

  window.scrollTo(0, 0);
}

function getPageFromHash(){
  const id = window.location.hash.replace('#','');
  if(id === 'about') return 'about-intro';
  if(id === 'student-life') return 'student-life-residential';
  return document.getElementById(id) ? id : 'home';
}

/* EVENTS */
menuToggle.addEventListener('click', () => {
  sideMenu.classList.contains('open') ? closeMenuFn() : openMenu();
});

closeMenu.addEventListener('click', closeMenuFn);
menuOverlay.addEventListener('click', closeMenuFn);

aboutToggle.addEventListener('click', () => toggleSubMenu(aboutToggle, aboutSubMenu));
campusToggle.addEventListener('click', () => toggleSubMenu(campusToggle, campusSubMenu));
academicsToggle.addEventListener('click', () => toggleSubMenu(academicsToggle, academicsSubMenu));
studentLifeToggle.addEventListener('click', () => toggleSubMenu(studentLifeToggle, studentLifeSubMenu));

allPageLinks.forEach(link => {
  link.addEventListener('click', () => {
    closeMenuFn();
  });
});

window.addEventListener('hashchange', () => showPage(getPageFromHash()));

if(!window.location.hash) window.location.hash = '#home';
showPage(getPageFromHash());

/* PHOTO SLIDERS */
const topPhotos = [
  "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1600&q=80"
];

const bottomPhotos = [
  "https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=1600&q=80",
  "https://images.unsplash.com/photo-1544531586-fde5298cdd40?auto=format&fit=crop&w=1600&q=80"
];

function setupSlider(sliderEl, photos, imgId){
  let index = 0;
  const img = document.getElementById(imgId);
  const prevBtn = sliderEl.querySelector('.prev');
  const nextBtn = sliderEl.querySelector('.next');

  function update(){
    img.style.opacity = 0;
    setTimeout(() => {
      img.src = photos[index];
      img.style.opacity = 1;
    }, 120);
  }

  nextBtn.addEventListener('click', () => {
    index = (index + 1) % photos.length;
    update();
  });

  prevBtn.addEventListener('click', () => {
    index = (index - 1 + photos.length) % photos.length;
    update();
  });
}

const topSlider = document.querySelector('[data-slider="top"]');
const bottomSlider = document.querySelector('[data-slider="bottom"]');

if(topSlider) setupSlider(topSlider, topPhotos, 'topSlideImg');
if(bottomSlider) setupSlider(bottomSlider, bottomPhotos, 'bottomSlideImg');
