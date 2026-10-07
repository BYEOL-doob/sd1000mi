// Posts are generated as HTML so they remain readable without JavaScript.
for (const img of document.querySelectorAll('.post-thumb img')) {
  const fallback = () => {
    const placeholder = document.createElement('div');
    placeholder.className = 'post-placeholder';
    placeholder.textContent = '1000 MISO ART';
    img.replaceWith(placeholder);
  };
  img.addEventListener('error', fallback, { once: true });
  if (img.complete && img.naturalWidth === 0) fallback();
}
