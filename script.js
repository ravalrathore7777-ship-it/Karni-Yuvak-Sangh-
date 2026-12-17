const $ = (id) => document.getElementById(id);
$('year').textContent = new Date().getFullYear();

const toggle = $('menuToggle');
const nav = $('nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false');
}));

$('cardForm').addEventListener('submit', (event) => {
  event.preventDefault();
  $('previewName').textContent = $('memberName').value.trim() || 'Your Name';
  $('previewMobile').textContent = $('memberMobile').value.trim() || '—';
  const dob = $('memberDob').value;
  $('previewDob').textContent = dob ? new Date(dob + 'T00:00:00').toLocaleDateString() : '—';
  $('previewAddress').textContent = $('memberAddress').value.trim() || '—';
});

function previewImage(file, img, placeholder) {
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = () => {
    img.src = reader.result;
    img.style.display = 'block';
    if (placeholder) placeholder.style.display = 'none';
  };
  reader.readAsDataURL(file);
}
$('memberPhoto').addEventListener('change', e => {
  previewImage(e.target.files[0], $('previewPhoto'), $('photoPlaceholder'));
});
document.querySelectorAll('[data-gallery]').forEach(input => {
  input.addEventListener('change', e => {
    const img = input.parentElement.querySelector('img');
    previewImage(e.target.files[0], img, input.parentElement.querySelector('span'));
  });
});
$('printCard').addEventListener('click', () => window.print());
