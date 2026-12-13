const captions = {
 download: 'Preview the video, pick your quality and choose where to save it.',
 trim: 'Set the start and end down to milliseconds.',
 convert: 'Choose your tracks, format and quality.',
 queue: 'Track progress, cancel jobs and retry interrupted work.'
};
const buttons = document.querySelectorAll('[data-img]');
for (const button of buttons) button.addEventListener('click', () => {
 const key = button.dataset.img;
 for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
 const shot = document.getElementById('shot');
 shot.src = key + '.png';
 shot.alt = button.textContent + ' view with example media';
 document.getElementById('caption').textContent = captions[key];
});
const file = 'MediaForge-Setup-0.8.0-x64.exe';
const get = document.getElementById('get');
if (location.protocol === 'https:' && location.hostname === 'glitchfxyt.github.io' && location.pathname.startsWith('/MediaForge/')) {
 const release = 'https://github.com/GlitchFXYT/MediaForge/releases/';
 const base = release + 'download/v0.8.0/';
 get.href = base + file;
 document.getElementById('sources').href = release + 'tag/v0.8.0';
 document.querySelectorAll('[data-file]').forEach(a => a.href = base + a.dataset.file);
 document.getElementById('state').textContent = 'Version 0.8.0 · Windows x64 prerelease';
} else {
 get.href = '../../assets/' + file;

 get.download = file;
}
