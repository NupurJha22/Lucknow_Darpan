const menuBtn = document.getElementById('menuBtn');
const mainNav = document.getElementById('mainNav');
const searchBtn = document.getElementById('searchBtn');
const searchPanel = document.getElementById('searchPanel');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');
const modal = document.getElementById('articleModal');

menuBtn.addEventListener('click', () => mainNav.classList.toggle('open'));

searchBtn.addEventListener('click', () => {
  searchPanel.classList.add('open');
  searchInput.focus();
});
closeSearch.addEventListener('click', () => {
  searchPanel.classList.remove('open');
  searchInput.value = '';
  filterStories('');
});

function filterStories(query) {
  const term = query.trim().toLowerCase();
  document.querySelectorAll('[data-search]').forEach((item) => {
    item.style.display = !term || item.dataset.search.toLowerCase().includes(term) ? '' : 'none';
  });
}
searchInput.addEventListener('input', (event) => filterStories(event.target.value));

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mainNav.querySelectorAll('a').forEach((item) => item.classList.remove('active'));
    link.classList.add('active');
    mainNav.classList.remove('open');
  });
});

document.querySelectorAll('a[href="#article"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  });
});
function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}
document.getElementById('modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', (event) => { if (event.target === modal) closeModal(); });
document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeModal(); });

const newsletterForm = document.getElementById('newsletterForm');
newsletterForm.addEventListener('submit', (event) => {
  event.preventDefault();
  document.getElementById('newsletterMsg').textContent = 'धन्यवाद! आपका सब्सक्रिप्शन जुड़ गया।';
  newsletterForm.reset();
});

document.getElementById('languageBtn').addEventListener('click', (event) => {
  event.currentTarget.textContent = event.currentTarget.textContent === 'ENGLISH' ? 'हिंदी' : 'ENGLISH';
});

const epaperSection = document.getElementById('epaper');
document.getElementById('epaperBtn').addEventListener('click', () => epaperSection.scrollIntoView({behavior:'smooth'}));
document.getElementById('readPaper').addEventListener('click', () => {
  alert('डेमो ई-पेपर: PDF रीडर भविष्य के बैकएंड से जुड़ाया जाएगा।');
});
document.getElementById('downloadPaper').addEventListener('click', () => {
  const pdfText = 'Lucknow Darpan - Demo Edition\n26 December 2026\n\nThis is a demonstration e-paper.';
  const blob = new Blob([pdfText], {type:'application/pdf'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Lucknow-Darpan-Demo.txt';
  a.click();
  URL.revokeObjectURL(url);
});

const date = new Intl.DateTimeFormat('hi-IN', {weekday:'long', day:'numeric', month:'long', year:'numeric'}).format(new Date());
document.getElementById('todayDate').textContent = date;
