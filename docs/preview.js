const scene = document.querySelector('.preview img');
const angles = document.querySelectorAll('[data-angle]');
document.querySelector('figcaption').hidden = false;
for (const button of angles) {
  button.addEventListener('click', () => {
    const angle = Number(button.dataset.angle);
    scene.style.transform = `rotate(${angle}deg) scale(${angle ? .68 : 1})`;
    for (const choice of angles) {
      choice.setAttribute('aria-pressed', String(button === choice));
    }
  });
}

const palette = document.querySelector('.palette');
function showAccent() {
  palette.style.setProperty('--accent', palette.querySelector(':checked').value);
}
palette.hidden = false;
palette.addEventListener('change', showAccent);
showAccent();

// Keep the verified APK link when rate limited or a release is incomplete.
async function latestRelease() {
  const response = await fetch('https://api.github.com/repos/QianYuan1437/VideoRotator/releases/latest');
  if (!response.ok) return;
  const release = await response.json();
  const apk = release.assets.find(file => file.name === 'VideoRotator-' + release.tag_name + '.apk');
  if (!apk) return;
  document.querySelector('.download').href = apk.browser_download_url;
  document.querySelector('#version').textContent = release.tag_name;
}
latestRelease().catch(() => {});
