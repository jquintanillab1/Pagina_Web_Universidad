// Menú de navegación móvil
const menu = document.querySelector('.menu'), nav = document.querySelector('#navlinks');
function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); }
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
nav.addEventListener('click', e => { if (e.target.closest('a'))
    closeMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape')
    closeMenu(); });
// Controles del video institucional
const video = document.querySelector('#hero-video'), toggle = document.querySelector('#video-toggle');
function syncVideo() { toggle.textContent = video.paused ? '▶' : 'Ⅱ'; toggle.setAttribute('aria-label', video.paused ? 'Reproducir video' : 'Pausar video'); }
if (video && toggle) {
    video.addEventListener('play', syncVideo);
    video.addEventListener('pause', syncVideo);
    toggle.addEventListener('click', () => { if (video.paused)
        video.play().catch(syncVideo);
    else
        video.pause(); });
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        video.autoplay = false;
        video.pause();
    }
    syncVideo();
}
// Contenido y navegación de las pestañas de experiencia estudiantil
const data = [['Aprender con propósito', 'La propuesta educativa incorpora una metodología israelí y el desarrollo de destrezas lectoras.', '[IMAGEN: metodología en el aula]'], ['Espacios para el deporte', 'Conoce las instalaciones deportivas del colegio.', 'assets/deportes.webp'], ['Aprender haciendo', 'Los estudiantes participan en proyectos comunitarios, sociales y de emprendimiento.', '[IMAGEN: proyectos estudiantiles]'], ['Alianzas académicas', 'Contamos con cursos impartidos directamente por INTECAP. Conoce la sección de formación técnica.', '[IMAGEN: actividades INTECAP]']];
const tabs = [...document.querySelectorAll('[role=tab]')];
function activate(i) { tabs.forEach((t, j) => { t.setAttribute('aria-selected', String(i === j)); t.tabIndex = i === j ? 0 : -1; }); document.querySelector('#experience-panel').setAttribute('aria-labelledby', tabs[i].id); const [title, copy, media] = data[i]; document.querySelector('#experience-title').textContent = title; document.querySelector('#experience-text').textContent = copy; const slot = document.querySelector('#experience-image'); slot.replaceChildren(); slot.className = media.startsWith('assets/') ? '' : 'placeholder'; if (media.startsWith('assets/')) {
    const img = document.createElement('img');
    img.src = media;
    img.alt = 'Cancha deportiva del colegio';
    slot.append(img);
}
else
    slot.textContent = media; }
tabs.forEach((t, i) => { t.addEventListener('click', () => activate(i)); t.addEventListener('keydown', e => { let j; if (e.key === 'ArrowRight')
    j = (i + 1) % tabs.length;
else if (e.key === 'ArrowLeft')
    j = (i + tabs.length - 1) % tabs.length;
else if (e.key === 'Home')
    j = 0;
else if (e.key === 'End')
    j = tabs.length - 1;
else
    return; e.preventDefault(); activate(j); tabs[j].focus(); }); });
// Año automático del copyright
document.querySelector('#year').textContent = new Date().getFullYear();
// Carga las fotos de programas cuando se incorporen a assets; conserva el marcador si faltan.
document.querySelectorAll('[data-image]').forEach(slot => { const img = new Image(); img.alt = slot.textContent.replace(/^\[IMAGEN: |\]$/g, ''); img.onload = () => { slot.replaceChildren(img); slot.classList.remove('placeholder'); slot.classList.add('loaded'); }; img.src = slot.dataset.image; });
