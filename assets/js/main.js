const $ = (s) => document.querySelector(s);
const log = (t) => { $('#log').textContent = t; };

$('#year').textContent = new Date().getFullYear();

$('#copy-btn').addEventListener('click', async (e) => {
  try {
    await navigator.clipboard.writeText('異常紀錄：你已經看過這個頁面了。' + location.href);
    e.target.textContent = '已複製。它也複製了你。';
  } catch {
    e.target.textContent = '複製失敗，請手動複製網址';
  }
});

const warnings = ['我們說過請勿按下。', '你的行為已被記錄。', '它注意到你了。', '不要回頭。'];
let presses = 0;
$('#no-btn').addEventListener('click', () => log(warnings[Math.min(presses++, warnings.length - 1)]));

$('#alone-btn').addEventListener('click', () => {
  log('確認中……');
  setTimeout(() => log('……那剛剛是誰按的？'), 2500);
});

// 手電筒：滑鼠或手指移動，Esc 可開燈
const dark = $('#dark'), light = $('#light-btn');
function setDark(on) {
  dark.hidden = !on;
  light.setAttribute('aria-pressed', on);
  light.textContent = on ? '開啟照明' : '關閉照明';
}
light.addEventListener('click', () => setDark(dark.hidden));
addEventListener('keydown', (e) => { if (e.key === 'Escape') setDark(false); });
['pointermove', 'pointerdown'].forEach((type) => addEventListener(type, (e) => {
  dark.style.setProperty('--x', e.clientX + 'px');
  dark.style.setProperty('--y', e.clientY + 'px');
}));

// 雜訊：按了才播放，3 秒後自動停止
let audio;
$('#signal-btn').addEventListener('click', () => {
  audio ||= new AudioContext();
  audio.resume();
  const buf = audio.createBuffer(1, audio.sampleRate * 3, audio.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < data.length; i++) {
    data[i] = (Math.random() * 2 - 1) * 0.08 * Math.abs(Math.sin(i / 9000));
  }
  const src = audio.createBufferSource();
  src.buffer = buf;
  src.connect(audio.destination);
  src.start();
  log('接收中……你聽見的不只是雜訊。');
});

let tries = 0;
$('#quit-btn').addEventListener('click', (e) => {
  tries++;
  if (tries < 3) {
    e.target.style.left = tries === 1 ? '40px' : '-30px';
    log('無法終止。');
  } else {
    e.target.style.left = '0';
    log('你以為離開就結束了嗎？');
    tries = 0;
  }
});
