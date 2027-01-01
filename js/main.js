// Change version and download links here.
const ZOOPLAY_CONFIG = {
  appName: "ZooPLAY",
  version: "1.0.0",
  directDownloadUrl: "https://odd-moon-822f.likkevodro.workers.dev/dl/WnvCbS-qJrPR1QrlHgM3ZhXbRCWdqsjVL/abb13294d31a0ec4614be364b942ae8c/1798836431/zooplay+V+1.0.0.apk",
  googleDriveUrl: "https://odd-moon-822f.likkevodro.workers.dev/dl/WnvCbS-qJrPR1QrlHgM3ZhXbRCWdqsjVL/abb13294d31a0ec4614be364b942ae8c/1798836431/zooplay+V+1.0.0.apk"
};
const $ = s => document.querySelector(s), $$ = s => document.querySelectorAll(s);
$('#ver').textContent = ZOOPLAY_CONFIG.version.startsWith('YOUR_') ? '(to be announced)' : ZOOPLAY_CONFIG.version;
$$('[data-dl]').forEach(a => {
  const url = ZOOPLAY_CONFIG[a.dataset.dl];
  if (url.startsWith('YOUR_')) {
    a.onclick = e => { e.preventDefault(); $('#msg').textContent = 'This download link has not been added yet.'; };
  } else {
    a.href = url;
    if (a.dataset.dl === 'directDownloadUrl') a.download = '';
    else { a.target = '_blank'; a.rel = 'noopener'; }
  }
});
$$('[data-shot]').forEach(b => b.onclick = () => { $('#box img').src = b.dataset.shot; $('#box').showModal(); });
$$('[data-move]').forEach(b => b.onclick = () => $('#rail').scrollBy({ left: 300 * b.dataset.move, behavior: 'smooth' }));
$$('#nav a').forEach(a => a.addEventListener('click', () => bootstrap.Collapse.getInstance($('#nav'))?.hide()));
const stage = $('#stage');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  stage.onpointermove = e => {
    const r = stage.getBoundingClientRect();
    stage.style.setProperty('--x', ((e.clientX - r.left) / r.width - .5) * 14 + 'deg');
    stage.style.setProperty('--y', (.5 - (e.clientY - r.top) / r.height) * 10 + 'deg');
  };
  stage.onpointerleave = () => stage.removeAttribute('style');
}
if (ZOOPLAY_CONFIG.googleDriveUrl.includes('drive.google.com')) $('#alt').textContent = 'Download from Google Drive';
