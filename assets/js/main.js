
const $ = (s) => document.querySelector(s);

const log = (message) => {
  $('#log').textContent = message;
};

const terminal = $('#terminal');

function addLog(message) {
  const line = document.createElement('p');
  line.textContent = message;
  terminal.appendChild(line);
  terminal.scrollTop = terminal.scrollHeight;
}

// 年份
$('#year').textContent = new Date().getFullYear();

// 狀態變數
let initialized = false;
let interactions = 0;
let signalCount = 0;
let secretUnlocked = false;

function recordInteraction() {
  interactions++;

  if (interactions >= 5 && !secretUnlocked) {
    unlockSecret();
  }
}

// INITIALIZE
$('#initialize-btn').addEventListener('click', () => {
  if (initialized) {
    addLog('[SYSTEM] Initialization already completed.');
    return;
  }

  initialized = true;

  const button = $('#initialize-btn');
  const area = $('#loading-area');
  const bar = $('#loading-bar');
  const loadingText = $('#loading-text');

  button.disabled = true;
  area.hidden = false;

  const messages = [
    'INITIALIZING SYSTEM...',
    'LOADING PERSONAL DATA...',
    'CHECKING USER IDENTITY...',
    'ESTABLISHING CONNECTION...',
    'WARNING: UNKNOWN PROCESS DETECTED.',
    'SYSTEM ONLINE.'
  ];

  let progress = 0;
  let messageIndex = 0;

  addLog('[SYSTEM] Initialization requested.');

  const timer = setInterval(() => {
    progress += 2;

    bar.style.width = progress + '%';

    if (progress % 20 === 0 && messageIndex < messages.length) {
      loadingText.textContent = messages[messageIndex];
      addLog('[SYSTEM] ' + messages[messageIndex]);
      messageIndex++;
    }

    if (progress >= 100) {
      clearInterval(timer);

      loadingText.textContent = 'INITIALIZATION COMPLETE.';
      $('#system-status').textContent = '● CONNECTION UNSTABLE';

      setTimeout(() => {
        addLog('[ERROR] An unknown process is still running.');
        addLog('[SYSTEM] Welcome, visitor.');
      }, 700);
    }
  }, 40);
});

// PERSONAL FILE
$('#profile-btn').addEventListener('click', () => {
  const content = $('#profile-content');
  const button = $('#profile-btn');

  content.hidden = !content.hidden;

  button.textContent = content.hidden
    ? '+ ACCESS PERSONAL FILE'
    : '- CLOSE PERSONAL FILE';

  addLog(content.hidden
    ? '[SYSTEM] Personal file closed.'
    : '[SYSTEM] Personal file accessed.'
  );

  recordInteraction();
});

// UNKNOWN SIGNAL
const signals = [
  '... HELLO?',
  'THE SYSTEM IS NOT ALONE.',
  'WHY ARE YOU LOOKING HERE?',
  'THERE IS SOMETHING BEHIND THIS INTERFACE.',
  'DO NOT TRUST THE INFORMATION DISPLAYED.',
  'I CAN SEE YOUR CURSOR.',
  'YOU ARE NOT THE FIRST VISITOR.',
  'THEY TOLD ME NOT TO TALK TO YOU.',
  'PLEASE HELP ME.',
  'STOP READING THIS.'
];

$('#signal-btn').addEventListener('click', () => {
  const content = $('#signal-content');

  const message = signals[
    Math.floor(Math.random() * signals.length)
  ];

  signalCount++;

  content.textContent = '';

  const text = document.createElement('p');
  text.textContent = 'SIGNAL_' + signalCount + ' : ' + message;

  content.appendChild(text);
  content.classList.remove('signal-glitch');

  void content.offsetWidth;
  content.classList.add('signal-glitch');

  addLog('[SIGNAL] Unknown transmission received.');

  recordInteraction();

  if (signalCount >= 3) {
    $('#secret-btn').hidden = false;
  }
});

// ACCESS DENIED
$('#access-btn').addEventListener('click', () => {
  const modal = $('#error-modal');

  modal.hidden = false;

  const messages = [
    'UNAUTHORIZED ACCESS DETECTED.',
    'YOU DO NOT HAVE PERMISSION.',
    'THIS FILE DOES NOT EXIST.',
    'STOP TRYING TO ACCESS THIS AREA.',
    '...WHY ARE YOU STILL HERE?'
  ];

  $('#error-message').textContent =
    messages[Math.floor(Math.random() * messages.length)];

  addLog('[WARNING] Unauthorized access attempt.');

  recordInteraction();
});

$('#close-modal').addEventListener('click', () => {
  $('#error-modal').hidden = true;
});

// 點擊視窗外也能關閉
$('#error-modal').addEventListener('click', (e) => {
  if (e.target === $('#error-modal')) {
    $('#error-modal').hidden = true;
  }
});

// ESC 關閉彈窗
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    $('#error-modal').hidden = true;
    setDark(false);
  }
});

// 隱藏彩蛋
function unlockSecret() {
  secretUnlocked = true;

  $('#secret-btn').hidden = false;

  addLog('[ERROR] Hidden file detected.');
  addLog('[SYSTEM] Who gave you permission to find this?');

  $('#system-status').textContent = '● UNKNOWN ENTITY';
}

$('#secret-btn').addEventListener('click', () => {
  const content = $('#secret-content');

  content.hidden = !content.hidden;

  if (!content.hidden) {
    addLog('[???] Finally. You found me.');
    $('#system-status').textContent = '● CONNECTION COMPROMISED';

    document.body.classList.add('breach');
  } else {
    addLog('[???] You cannot unsee what you have seen.');
  }
});

// AM I ALONE?
$('#alone-btn').addEventListener('click', () => {
  log('CHECKING SURROUNDINGS...');

  addLog('[SYSTEM] Checking nearby activity...');

  setTimeout(() => {
    log('...THEN WHO JUST PRESSED THAT BUTTON?');
    addLog('[ERROR] Unknown input detected.');

    recordInteraction();
  }, 2200);
});

// DO NOT PRESS
const warnings = [
  'WE TOLD YOU NOT TO PRESS IT.',
  'YOUR ACTION HAS BEEN RECORDED.',
  'SOMETHING NOTICED YOU.',
  'DO NOT LOOK BEHIND YOU.'
];

let presses = 0;

$('#no-btn').addEventListener('click', () => {
  log(warnings[Math.min(presses, warnings.length - 1)]);

  presses++;

  addLog('[WARNING] Repeated user input detected.');

  recordInteraction();
});

// COPY RECORD
$('#copy-btn').addEventListener('click', async (e) => {
  const button = e.currentTarget;

  try {
    await navigator.clipboard.writeText(
      'OBSERVATION RECORD: Visitor has accessed this terminal. ' +
      location.href
    );

    button.textContent = 'RECORD COPIED.';
    log('THE RECORD HAS BEEN COPIED. SO HAVE YOU.');

  } catch {
    log('COPY FAILED. PLEASE COPY THE URL MANUALLY.');
  }

  recordInteraction();
});

// 手電筒
const dark = $('#dark');
const light = $('#light-btn');

function setDark(on) {
  dark.hidden = !on;

  light.setAttribute('aria-pressed', String(on));

  light.textContent = on
    ? 'TURN ON LIGHT'
    : 'TURN OFF LIGHT';
}

light.addEventListener('click', () => {
  setDark(dark.hidden);

  recordInteraction();
});

['pointermove', 'pointerdown'].forEach(type => {
  window.addEventListener(type, (e) => {
    dark.style.setProperty('--x', e.clientX + 'px');
    dark.style.setProperty('--y', e.clientY + 'px');
  });
});

// 滑鼠移出頁面時不強制關燈
