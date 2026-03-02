'use strict';

// ── Bio template banks ──────────────────────────────────────────────────────

const templates = {

  cool: {
    short: [
      (n) => `${n}. Just here.`,
      (n) => `${n} | figuring it out.`,
      (n) => `${n} — no big deal.`,
      (n) => `${n}. quiet moves.`,
      (n) => `${n} | real one.`,
      (n) => `doing my thing. — ${n}`,
      (n) => `${n}. low-key, high standards.`,
      (n) => `${n} | less talk, more action.`,
    ],
    medium: [
      (n) => `${n}\nJust doing things at my own pace.\nNo rush.`,
      (n) => `${n}\nNot chasing trends.\nBuilding something real.`,
      (n) => `${n}\nLearning slowly. Moving quietly.\nGetting there.`,
      (n) => `${n}\nSome days are better than others.\nStill showing up.`,
      (n) => `${n}\nKeeping it simple.\nDoing the work nobody sees.`,
    ],
    stylish: [
      (n) => `— ${n} —\nquiet ambition.\nbig moves, low noise.`,
      (n) => `${n} ✦\nmoving at my own speed.\nno apologies.`,
      (n) => `[ ${n} ]\nthings take time.\nI'm patient.`,
    ],
  },

  funny: {
    short: [
      (n) => `${n} | professionally confused.`,
      (n) => `${n}. here for the snacks.`,
      (n) => `${n} | certified overthinker.`,
      (n) => `still loading... — ${n}`,
      (n) => `${n} | sleeping schedule: broken.`,
      (n) => `${n}. unqualified but enthusiastic.`,
      (n) => `${n} | main character (probably).`,
      (n) => `${n} | chaotic good.`,
    ],
    medium: [
      (n) => `${n}\nProfessionally winging it since birth.\nOpen to suggestions.`,
      (n) => `${n}\nSleeping 6hrs a day, worrying 18hrs.\nIt balances out.`,
      (n) => `${n}\nI said I'd start tomorrow.\nStill tomorrow.`,
      (n) => `${n}\nExpert at starting projects.\nLess expert at finishing them.`,
      (n) => `${n}\nTrying to adult properly.\nSo far, mixed results.`,
    ],
    stylish: [
      (n) => `${n} 💀\nchaos manager.\npart-time human.`,
      (n) => `${n} 😭\noutwardly calm.\ninwardly spiraling.`,
      (n) => `${n} 🤡\nfailed plans. great stories.\nstill going.`,
    ],
  },

  professional: {
    short: [
      (n) => `${n} | building things that matter.`,
      (n) => `${n}. focused. consistent.`,
      (n) => `${n} | doing the work.`,
      (n) => `${n} — results over noise.`,
      (n) => `${n} | clear goals, steady pace.`,
      (n) => `${n} | outcomes, not activity.`,
    ],
    medium: [
      (n) => `${n}\nFocused on building things worth building.\nConsistency over everything.`,
      (n) => `${n}\nDoing the unglamorous work daily.\nResults follow.`,
      (n) => `${n}\nNot the loudest in the room.\nJust the most prepared.`,
      (n) => `${n}\nShowing up every day.\nThat's the whole strategy.`,
      (n) => `${n}\nLong-term thinker.\nShort-term executor.`,
    ],
    stylish: [
      (n) => `${n}\n— builder. learner. executor. —\none step at a time.`,
      (n) => `${n} |\nfocused work.\nreal results.`,
      (n) => `[ ${n} ]\nconsistency is the skill.\nI'm practicing it.`,
    ],
  },

  minimal: {
    short: [
      (n) => `${n}.`,
      (n) => `${n} | here.`,
      (n) => `${n}. nothing more.`,
      (n) => `just ${n}.`,
      (n) => `${n} — simple.`,
      (n) => `${n} | that's it.`,
      (n) => `${n}. present.`,
    ],
    medium: [
      (n) => `${n}\nSmall steps.\nEvery day.`,
      (n) => `${n}\nDoing less.\nBetter.`,
      (n) => `${n}\nQuiet work.\nSlow progress.`,
      (n) => `${n}\nNot much to say.\nJust here.`,
      (n) => `${n}\nSimple life.\nNot easy, but simple.`,
    ],
    stylish: [
      (n) => `${n}\n·\nkeeping it quiet.`,
      (n) => `— ${n}\nless. always less.`,
      (n) => `${n} —\nnothing extra.`,
    ],
  },

  tech: {
    short: [
      (n) => `${n} | building in public.`,
      (n) => `${n}. code. learn. repeat.`,
      (n) => `${n} | late night builder.`,
      (n) => `${n} | shipping things slowly.`,
      (n) => `${n} — one commit at a time.`,
      (n) => `${n} | debugging life.`,
      (n) => `${n} | always in beta.`,
      (n) => `${n}. reading docs at 1am.`,
    ],
    medium: [
      (n) => `${n}\nBuilding things nobody asked for.\nSomeone will need it eventually.`,
      (n) => `${n}\nLearning by breaking things.\nThen fixing them. Slowly.`,
      (n) => `${n}\nFull-stack curiosity.\nStill figuring out the rest.`,
      (n) => `${n}\nMore tabs open than makes sense.\nStill productive. Mostly.`,
      (n) => `${n}\nFuture developer, present student.\nCurrent status: debugging.`,
    ],
    stylish: [
      (n) => `${n} ⚡\ncode. ship. sleep. repeat.\nnot necessarily in that order.`,
      (n) => `${n} //\ntech explorer. slow builder.\nfuture unknown.`,
      (n) => `[ ${n} ]\nalways learning.\nnever done.`,
    ],
  },

  mysterious: {
    short: [
      (n) => `${n}. you don't know me.`,
      (n) => `${n} | more than it seems.`,
      (n) => `${n}. ask carefully.`,
      (n) => `${n} | somewhere between everywhere.`,
      (n) => `${n}. you'll figure it out.`,
      (n) => `${n} | some things stay private.`,
    ],
    medium: [
      (n) => `${n}\nNot everything needs explaining.\nSome things just are.`,
      (n) => `${n}\nHalf the story is missing.\nThat's intentional.`,
      (n) => `${n}\nQuiet on purpose.\nWatching everything.`,
      (n) => `${n}\nSome people get it.\nMost don't. That's fine.`,
      (n) => `${n}\nBehind the scenes type.\nAlways have been.`,
    ],
    stylish: [
      (n) => `— ${n} —\nsome things aren't for everyone.\nyou know if you know.`,
      (n) => `${n} ·\nnot hiding.\njust selective.`,
      (n) => `[ ${n} ]\nmore context available\nin person.`,
    ],
  },

};

// ── Emoji sets by level ─────────────────────────────────────────────────────

const emojis = {
  none: [''],
  light: ['⚡', '→', '·', '—', '✦', '›', '•'],
  medium: ['😌', '💡', '🔥', '✨', '😭', '⚡', '🤍', '🙂', '🧠', '💻', '🌙', '😎'],
};

// ── Platform display names ──────────────────────────────────────────────────

const platformNames = {
  instagram: 'Instagram',
  tiktok: 'TikTok',
  x: 'X (Twitter)',
  whatsapp: 'WhatsApp',
};

// ── Helpers ──────────────────────────────────────────────────────────────────

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function addEmoji(text, level) {
  if (level === 'none') return text;
  const pool = emojis[level];
  const emoji = pick(pool);
  if (!emoji) return text;
  // Randomly place at end of first line or inline
  const chance = Math.random();
  if (chance < 0.5) {
    const lines = text.split('\n');
    lines[0] = lines[0] + ' ' + emoji;
    return lines.join('\n');
  }
  return text + ' ' + emoji;
}

function generateBios(name, vibe, style, emojiLevel) {
  const n = name.trim() || 'You';
  const pool = templates[vibe]?.[style] ?? templates.cool.short;
  const shuffled = shuffle(pool);

  // Pick 6, allowing repeats from different style groups if pool is small
  const selected = [];
  while (selected.length < 6) {
    for (const fn of shuffled) {
      if (selected.length >= 6) break;
      selected.push(fn(n));
    }
  }

  return selected.slice(0, 6).map((text) => addEmoji(text, emojiLevel));
}

// ── DOM ──────────────────────────────────────────────────────────────────────

const generateBtn = document.getElementById('generateBtn');
const resultsSection = document.getElementById('results');
const bioGrid = document.getElementById('bioGrid');
const platformBadge = document.getElementById('platformBadge');

function renderBios(bios) {
  bioGrid.innerHTML = '';

  bios.forEach((bio, i) => {
    const card = document.createElement('div');
    card.className = 'bio-card';

    const text = document.createElement('p');
    text.className = 'bio-text';
    text.textContent = bio;

    const footer = document.createElement('div');
    footer.className = 'bio-footer';

    const copyBtn = document.createElement('button');
    copyBtn.className = 'copy-btn';
    copyBtn.textContent = 'Copy';
    copyBtn.addEventListener('click', () => handleCopy(bio, copyBtn));

    footer.appendChild(copyBtn);
    card.appendChild(text);
    card.appendChild(footer);
    bioGrid.appendChild(card);

    // Stagger reveal
    setTimeout(() => card.classList.add('show'), i * 55);
  });
}

function handleCopy(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    btn.textContent = 'Copied ✓';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Copy';
      btn.classList.remove('copied');
    }, 1800);
  }).catch(() => {
    // Fallback for older browsers
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    btn.textContent = 'Copied ✓';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = 'Copy';
      btn.classList.remove('copied');
    }, 1800);
  });
}

generateBtn.addEventListener('click', () => {
  const name = document.getElementById('name').value;
  const platform = document.getElementById('platform').value;
  const vibe = document.getElementById('vibe').value;
  const style = document.getElementById('style').value;
  const emojiLevel = document.getElementById('emoji').value;

  generateBtn.disabled = true;
  generateBtn.textContent = 'Generating...';

  // Small artificial delay to feel natural
  setTimeout(() => {
    const bios = generateBios(name, vibe, style, emojiLevel);

    platformBadge.textContent = platformNames[platform] ?? platform;
    renderBios(bios);
    resultsSection.classList.add('visible');

    // Scroll to results smoothly
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });

    generateBtn.disabled = false;
    generateBtn.textContent = 'Generate Bio';
  }, 320);
});

// Allow pressing Enter in name field to generate
document.getElementById('name').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') generateBtn.click();
});