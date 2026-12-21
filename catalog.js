const brandInput = document.querySelector('#brand');
const sampleSelect = document.querySelector('#option');
const inquiries = Array.from(document.querySelectorAll('.ask'), link => ({
  link, template: new URL(link.href).searchParams.get('text')
}));
function updatePreview() {
  const brand = brandInput?.value.trim() || '';
  document.querySelectorAll('.mock b').forEach(mark => {
    mark.textContent = brand || 'Your brand';
    mark.style.fontSize = brand.length > 12 ? '13px' : '';
  });
  for (const {link, template} of inquiries) {
    const detail = sampleSelect ? 'Sample preference: ' + sampleSelect.value :
      brand ? 'Brand for discussion: ' + brand : '';
    link.href = 'https://wa.me/8615079210251?text=' +
      encodeURIComponent(template.replace('\nQuantity', () => (detail ? '\n' + detail : '') + '\nQuantity'));
  }
}
brandInput?.addEventListener('input', updatePreview);
sampleSelect?.addEventListener('change', updatePreview);
window.addEventListener('pageshow', updatePreview);
updatePreview();
