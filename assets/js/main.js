const nav = document.querySelector('#nav');
const links = document.querySelector('#navLinks');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const isEnglish = document.documentElement.lang === 'en';
const labels = isEnglish
  ? { open: 'Open menu', close: 'Close menu', pause: 'Pause specialty animation', resume: 'Resume specialty animation' }
  : { open: 'Abrir menu', close: 'Fechar menu', pause: 'Pausar animação das especialidades', resume: 'Retomar animação das especialidades' };

function setupMenu() {
  const button = document.querySelector('#burger');
  const desktop = matchMedia('(min-width: 56rem)');

  function setOpen(open) {
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? labels.close : labels.open);
  }

  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setOpen(false);
  });
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!nav.contains(event.target)) setOpen(false);
  });
  document.addEventListener('click', event => {
    if (!nav.contains(event.target)) setOpen(false);
  });
  desktop.addEventListener('change', () => {
    setOpen(!desktop.matches && links.contains(document.activeElement));
  });

  nav.classList.add('ready');
}

function setupScroll() {
  const topButton = document.querySelector('#topBtn');
  const sections = [...links.querySelectorAll('a[href^="#"]')].map(link => ({
    link,
    target: document.getElementById(link.hash.slice(1)),
  }));
  let current;

  function update() {
    const atEnd = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight;
    let active = sections[0].link;
    for (const { link, target } of sections) {
      if (atEnd || target.getBoundingClientRect().top <= innerHeight * .35) active = link;
    }

    if (active !== current) {
      current?.removeAttribute('aria-current');
      active.setAttribute('aria-current', 'location');
      current = active;
    }
    nav.classList.toggle('stuck', scrollY > 20);
    topButton.hidden = scrollY < 600;
  }

  topButton.classList.add('floating');
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  window.addEventListener('pageshow', update);
  update();
}

function setupReveals() {
  if (!('IntersectionObserver' in window) || reducedMotion.matches) return;

  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll('.rv').forEach(element => observer.observe(element));
}

// A função profissional permanece estática. Só a legenda decorativa é animada.
function setupRotor() {
  const output = document.querySelector('#rotorText');
  const button = document.querySelector('#toggleRotor');
  const labels = [output.textContent, 'Data Quality', 'Informatica IDMC', 'Master Data', 'Data Engineering'];
  let index = 0;
  let timer;
  let paused = false;

  function advance() {
    index = (index + 1) % labels.length;
    const word = labels[index];
    let length = 0;
    function type() {
      output.textContent = word.slice(0, ++length);
      timer = length < word.length ? setTimeout(type, 65) : setTimeout(advance, 3500);
    }
    type();
  }

  function update() {
    clearTimeout(timer);
    output.textContent = labels[index];
    button.hidden = reducedMotion.matches;
    button.classList.toggle('paused', paused);
    button.setAttribute('aria-label', paused ? labels.resume : labels.pause);
    if (!paused && !reducedMotion.matches && !document.hidden) {
      timer = setTimeout(advance, 3500);
    }
  }

  button.addEventListener('click', () => {
    paused = !paused;
    update();
  });
  reducedMotion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  update();
}

document.querySelector('#yr').textContent = new Date().getFullYear();
setupMenu();
setupScroll();
setupReveals();
setupRotor();
