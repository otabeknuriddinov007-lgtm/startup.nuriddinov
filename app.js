// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const metricPanels = document.querySelectorAll('.metric-panel');

const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) {
      e.target.classList.add('is-on');

      // timeline sequential markers
      const timelineItems = e.target.querySelectorAll('.t-item');
      if (timelineItems.length) {
        timelineItems.forEach((item, i) => {
          setTimeout(() => item.classList.add('is-on'), 120 * i);
        });
      }

      // milestone nodes sequential
      const miles = e.target.querySelectorAll('.mile');
      if (miles.length) {
        miles.forEach((m, i) => {
          setTimeout(() => m.classList.add('is-on'), 160 * i);
        });
      }
    }
  });
}, { threshold: 0.18 });

revealEls.forEach(el => io.observe(el));
metricPanels.forEach(el => io.observe(el));

// Donut charts: set CSS variable from data-pct
document.querySelectorAll('.donut').forEach(d => {
  const pct = Number(d.dataset.pct || 0);
  d.style.setProperty('--pct', pct);
});

// Tabs
const tabs = document.querySelectorAll('.tab');
const indicator = document.querySelector('.tab-indicator');
const panels = document.querySelectorAll('[data-tabpanel]');

function moveIndicator(btn){
  const rect = btn.getBoundingClientRect();
  const parentRect = btn.parentElement.getBoundingClientRect();
  const w = rect.width;
  const x = rect.left - parentRect.left;
  indicator.style.width = `${w}px`;
  indicator.style.transform = `translateX(${x}px)`;
}

function showPanel(name){
  panels.forEach(p => {
    const match = p.getAttribute('data-tabpanel') === name;
    p.classList.toggle('is-hidden', !match);
  });
}

tabs.forEach(t => {
  t.addEventListener('click', () => {
    tabs.forEach(x => x.classList.remove('is-active'));
    t.classList.add('is-active');
    moveIndicator(t);
    showPanel(t.dataset.tab);
  });
});

// init indicator position
const activeTab = document.querySelector('.tab.is-active');
if (activeTab && indicator) moveIndicator(activeTab);

// Reduce motion button
const btn = document.getElementById('reduceMotionBtn');
btn?.addEventListener('click', () => {
  document.body.classList.toggle('reduce-motion');
  btn.textContent = document.body.classList.contains('reduce-motion')
    ? 'Motion reduced'
    : 'Reduce motion';
});
