const menu = document.querySelector('#menu');
const navigation = document.querySelector('nav');
menu.hidden = false;
function toggle(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Close' : 'Menu';
  navigation.classList.toggle('open', open);
}
menu.onclick = () => toggle(menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    toggle(false);
    menu.focus();
  }
});

const filters = document.querySelector('#filters');
if (filters) {
  filters.hidden = false;
  const cards = [...document.querySelectorAll('.card')];
  const input = filters.querySelector('input');
  const buttons = filters.querySelectorAll('button');
  input.value = new URLSearchParams(location.search).get('q') || '';
  function update() {
    const category = filters.querySelector('[aria-pressed=true]').textContent;
    const query = input.value.toLowerCase().trim();
    for (const card of cards) {
      const matches = category === 'All' || card.dataset.tags.split('|').includes(category);
      card.hidden = !(matches && card.dataset.search.includes(query));
    }
    const n = cards.filter(card => !card.hidden).length;
    document.querySelector('#count').textContent = n ? n + ' of ' + cards.length + ' projects' : 'No matching projects. Try All or clear your search.';
  }
  for (const button of buttons) button.onclick = () => {
    buttons.forEach(el => el.setAttribute('aria-pressed', String(el === button)));
    update();
  };
  input.oninput = () => {
    const url = new URL(location.href);
    if (input.value.trim()) url.searchParams.set('q',input.value);
    else url.searchParams.delete('q');
    history.replaceState(null, '', url);
    update();
  };
  update();
}

const controls = document.querySelector('#controls');
if (controls) {
  controls.hidden = false;
  const [traffic, server] = controls.querySelectorAll('button');
  const active = button => button.getAttribute('aria-pressed') === 'true';
  for (const button of [traffic,server]) button.onclick = () => {
    button.setAttribute('aria-pressed', String(!active(button)));
    const total = active(traffic) ? 270 : 120;
    const count = active(server) ? 2 : 3;
    const served = Math.min(count*100,total);
    traffic.textContent = active(traffic) ? 'Reset traffic' : 'Spike traffic';
    server.textContent = active(server) ? 'Restore server' : 'Stop server';
    document.querySelectorAll('meter').forEach((meter,i) => {
      meter.value = i < count ? served / count : 0;
      meter.nextElementSibling.textContent = i < count ? meter.value+'%' : 'Offline';
    });
    document.querySelector('#served').textContent = served+' of '+total+' requests served per second.'+
      (served < total ? ' Restore the third server to handle the extra traffic.' : '');
  };
}

const walkthrough = document.querySelector('.walkthrough');
if (walkthrough) {
  const play = walkthrough.querySelector('.play');
  const simulate = walkthrough.querySelector('.experiment button');
  const status = walkthrough.querySelector('[role=status]');
  const steps = [...walkthrough.querySelectorAll('.journey li')];
  const readings = steps.map(step => step.querySelector('.reading'));
  const initial = readings.map(el => el.textContent);
  const question = status.textContent;
  const action = simulate.innerHTML;
  let changed = false;
  let timer;

  function highlight(index) {
    steps.forEach((step, i) => step.classList.toggle('active', i === index));
  }

  function stop() {
    clearTimeout(timer);
    highlight(-1);
    play.disabled = false;
    play.querySelector('span').textContent = 'Replay workflow';
  }

  function run() {
    play.disabled = true;
    const delay = matchMedia('(prefers-reduced-motion: reduce)').matches ? 750 : 1050;
    function advance(i) {
      if (i === steps.length) {
        stop();
        return;
      }
      highlight(i);
      play.querySelector('span').textContent = 'Step ' + (i+1) + ' of 3';
      timer = setTimeout(() => advance(i+1), delay);
    }
    advance(0);
  }

  play.hidden = simulate.hidden = false;
  play.onclick = run;
  simulate.onclick = () => {
    stop();
    changed = !changed;
    readings.forEach((el,i) => el.textContent = changed ? el.dataset.after : initial[i]);
    status.textContent = changed ? status.dataset.result : question;
    simulate.innerHTML = changed ? 'Reset example ↺' : action;
    walkthrough.classList.toggle('changed', changed);
    if (changed) run();
  };
}


const review = document.querySelector('#overview');
if (review && typeof review.showModal === 'function') {
  document.querySelectorAll('[data-review]').forEach(trigger => {
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.onclick = event => {
      event.preventDefault();
      toggle(false);
      review.showModal();
    };
  });
  document.querySelector('.dock').classList.add('ready');
  review.onclick = event => {
    const box = review.getBoundingClientRect();
    if (event.target === review && (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom)) review.close();
  };
}
document.querySelectorAll('[data-copy]').forEach(button => {
  button.hidden = false;
  const label = button.querySelector('span');
  let timeout;
  button.onclick = async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      label.textContent = 'Copied!';
    } catch {
      label.textContent = button.dataset.copy;
      const range = document.createRange();
      range.selectNodeContents(label);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    clearTimeout(timeout);
    timeout = setTimeout(() => {label.textContent = 'Copy email';}, 3500);
  };
});

const sky = document.querySelector('.sky-switch');
if (sky) {
  function setEvening(evening) {
    document.body.classList.toggle('evening', evening);
    sky.title = evening ? 'Switch to daylight' : 'Switch to evening';
    sky.setAttribute('aria-label',sky.title);
  }
  sky.hidden = false;
  try { setEvening(localStorage.getItem('riverfront') === 'evening'); } catch {}
  sky.onclick = () => {
    const evening = !document.body.classList.contains('evening');
    setEvening(evening);
    try { localStorage.setItem('riverfront', evening ? 'evening' : 'day'); } catch {}
  };
}

document.querySelectorAll('.demo').forEach(panel => {
  const button = panel.querySelector('button');
  button.hidden = false;
  const values = [...panel.querySelectorAll('[data-alt]')];
  const before = values.map(el=>el.textContent);
  button.onclick = () => {
    const active = panel.classList.toggle('tested');
    values.forEach((el,i)=>el.textContent = active ? el.dataset.alt : before[i]);
    button.textContent = active ? 'Reset example ↺' : button.dataset.action;
  };
});

