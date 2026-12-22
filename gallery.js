(() => {
  const dialog = document.querySelector('#source-dialog');
  const code = document.querySelector('#source-code');
  const status = document.querySelector('#source-status');
  const copy = document.querySelector('#copy-code');
  let source = '';
  document.querySelector('#view-code').addEventListener('click', async () => {
    if (!dialog.open) dialog.showModal();
    if (source) return;
    status.textContent = 'جاري فتح الكود…';
    try {
      const response = await fetch('./source/preloader-studio.html');
      if (!response.ok) throw new Error('Source unavailable');
      source = await response.text();
      code.textContent = source;
      copy.disabled = false;
      status.textContent = '';
    } catch {
      status.textContent = 'ما قدرنا نفتح الكود. جرب زر تنزيل HTML.';
    }
  });
  document.querySelector('#close-code').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(source);
      status.textContent = 'تم نسخ الكود.';
    } catch {
      const selection = getSelection(), range = document.createRange();
      range.selectNodeContents(code);
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = 'حددنا الكود. انسخه من قائمة جهازك.';
    }
  });
})();
