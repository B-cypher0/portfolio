/* ==========================================================================
   BONGANI NTSHUMAYELO — SOC PORTFOLIO
   Boot sequence, background FX, dynamic content, analyst terminal
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const inits = [
    initBootSequence, initBackgroundGrid, initRoleRotator, initSkills,
    initProjects, initCertifications, initCVAnimation, initScrollReveal,
    initNav, initContactForm, initLiveFeed, initAnalystMode
  ];
  inits.forEach(fn => {
    try { fn(); } catch (err) { console.error(`${fn.name} failed:`, err); }
  });
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

/* ==========================================================================
   BOOT SEQUENCE
   ========================================================================== */

function initBootSequence() {
  const lines = [
    'Initializing Security Analyst...',
    'Loading Secure Environment...',
    'Loading Threat Intelligence...',
    'Initializing SIEM...',
    'Loading Python Environment...',
    'Loading Active Directory Lab...',
    'Loading Portfolio...',
    'Authenticating User...'
  ];

  const bootLines = document.getElementById('boot-lines');
  const progressWrap = document.getElementById('boot-progress-wrap');
  const progressBar = document.getElementById('boot-progress-bar');
  const progressPct = document.getElementById('boot-progress-pct');
  const bootAccess = document.getElementById('boot-access');
  const bootScreen = document.getElementById('boot-screen');
  const enterBtn = document.getElementById('enter-btn');
  const glitchOverlay = document.getElementById('glitch-overlay');
  const site = document.getElementById('site');

  let i = 0;

  function typeLine() {
    if (i >= lines.length) {
      runProgressBar();
      return;
    }
    const p = document.createElement('p');
    bootLines.appendChild(p);
    typeText(p, lines[i], () => {
      i++;
      setTimeout(typeLine, 160);
    });
  }

  function typeText(el, text, done) {
    let c = 0;
    const speed = 14;
    const interval = setInterval(() => {
      el.textContent = text.slice(0, c) + (c < text.length ? '▌' : '');
      c++;
      if (c > text.length) {
        clearInterval(interval);
        el.textContent = text;
        done();
      }
    }, speed);
  }

  function runProgressBar() {
    progressWrap.hidden = false;
    let pct = 0;
    const barWidth = 30;
    const interval = setInterval(() => {
      pct += Math.floor(Math.random() * 9) + 4;
      if (pct >= 100) pct = 100;
      const filled = Math.round((pct / 100) * barWidth);
      progressBar.textContent = '[' + '■'.repeat(filled) + ' '.repeat(barWidth - filled) + ']';
      progressPct.textContent = pct + '%';
      if (pct >= 100) {
        clearInterval(interval);
        setTimeout(showAccess, 350);
      }
    }, 120);
  }

  function showAccess() {
    bootAccess.hidden = false;
  }

  enterBtn.addEventListener('click', () => {
    glitchOverlay.classList.add('glitching');
    setTimeout(() => {
      bootScreen.classList.add('boot-hidden');
      site.hidden = false;
      requestAnimationFrame(() => {
        document.querySelectorAll('.section').forEach(revealIfInView);
      });
    }, 260);
    setTimeout(() => {
      glitchOverlay.classList.remove('glitching');
      bootScreen.remove();
    }, 800);
  });

  typeLine();
}

/* ==========================================================================
   BACKGROUND GRID + PARTICLES (canvas)
   ========================================================================== */

function initBackgroundGrid() {
  const canvas = document.getElementById('bg-canvas');
  const ctx = canvas.getContext('2d');
  let particles = [];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const count = Math.min(70, Math.floor((window.innerWidth * window.innerHeight) / 22000));
  for (let n = 0; n < count; n++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.6 + 0.4
    });
  }

  function drawGrid() {
    const gap = 46;
    ctx.strokeStyle = 'rgba(0, 245, 255, 0.045)';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += gap) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += gap) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }
  }

  function drawParticles() {
    ctx.fillStyle = 'rgba(0, 245, 255, 0.6)';
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  function frame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawGrid();
    drawParticles();
    if (!reduceMotion) requestAnimationFrame(frame);
  }
  frame();
}

/* ==========================================================================
   HERO ROLE ROTATOR
   ========================================================================== */

function initRoleRotator() {
  const roles = [
    'Cybersecurity Analyst',
    'SOC Analyst',
    'Threat Hunter',
    'Blue Team',
    'Penetration Tester',
    'Security Researcher'
  ];
  const el = document.getElementById('role-rotator');
  let idx = 0;
  setInterval(() => {
    idx = (idx + 1) % roles.length;
    el.style.opacity = 0;
    setTimeout(() => {
      el.textContent = roles[idx];
      el.style.opacity = 1;
    }, 250);
  }, 2600);
  el.style.transition = 'opacity 250ms ease';
}

/* ==========================================================================
   SKILLS
   ========================================================================== */

function initSkills() {
  const skills = [
    ['Linux', 88], ['Networking', 82], ['Python', 80], ['PowerShell', 68],
    ['Windows', 85], ['SIEM', 60], ['Threat Hunting', 58], ['Digital Forensics', 52],
    ['Active Directory', 65], ['Splunk', 55], ['Microsoft Sentinel', 50], ['Wireshark', 70],
    ['Nmap', 75], ['Burp Suite', 62], ['Metasploit', 58], ['Git', 84],
    ['GitHub', 86], ['VirtualBox', 78], ['VMware', 70]
  ];

  const grid = document.getElementById('skills-grid');
  skills.forEach(([name, level]) => {
    const card = document.createElement('div');
    card.className = 'skill-card';
    card.style.setProperty('--fill', level + '%');
    card.innerHTML = `
      <div class="skill-name">${name}</div>
      <div class="skill-bar"><div class="skill-bar-fill"></div></div>
    `;
    grid.appendChild(card);
  });
}

/* ==========================================================================
   PROJECTS
   ========================================================================== */

function initProjects() {
  const projects = [
    {
      status: 'active', label: 'ACTIVE',
      title: 'SOC Analyst Dashboard',
      desc: 'Live monitoring dashboard concept for alert triage and log review.',
      tech: ['Python', 'Flask', 'Splunk API'],
      github: 'https://github.com/B-cypher0'
    },
    {
      status: 'progress', label: 'IN PROGRESS',
      title: 'Network Scanner',
      desc: 'Lightweight Python scanner for host discovery and open-port enumeration.',
      tech: ['Python', 'Nmap', 'Sockets'],
      github: 'https://github.com/B-cypher0'
    },
    {
      status: 'active', label: 'ACTIVE',
      title: 'Active Directory Home Lab',
      desc: 'Domain controller, endpoints, and GPOs built for attack/defense practice.',
      tech: ['Windows Server', 'AD DS', 'VirtualBox'],
      github: 'https://github.com/B-cypher0'
    },
    {
      status: 'progress', label: 'IN PROGRESS',
      title: 'Threat Hunting Lab',
      desc: 'Simulated attack traffic hunted through Security Onion and Splunk.',
      tech: ['Security Onion', 'Splunk', 'Zeek'],
      github: 'https://github.com/B-cypher0'
    },
    {
      status: 'active', label: 'ACTIVE',
      title: 'Incident Response Reports',
      desc: 'Documented IR walkthroughs from TryHackMe and Hack The Box rooms.',
      tech: ['Markdown', 'Wireshark', 'Volatility'],
      github: 'https://github.com/B-cypher0'
    },
    {
      status: 'planned', label: 'PLANNED',
      title: 'Blue Team Toolkit',
      desc: 'Collection of scripts for log parsing, IOC checks, and triage automation.',
      tech: ['Python', 'PowerShell'],
      github: 'https://github.com/B-cypher0'
    },
    {
      status: 'progress', label: 'IN PROGRESS',
      title: 'Portfolio Labs',
      desc: 'Write-ups of hands-on labs completed as part of ongoing study.',
      tech: ['TryHackMe', 'Hack The Box'],
      github: 'https://github.com/B-cypher0'
    },
    {
      status: 'planned', label: 'PLANNED',
      title: 'Future Projects',
      desc: 'Reserved slot — next build lands here as skills expand.',
      tech: ['TBD'],
      github: 'https://github.com/B-cypher0'
    }
  ];

  const grid = document.getElementById('projects-grid');
  projects.forEach(p => {
    const card = document.createElement('div');
    card.className = 'project-card';
    card.innerHTML = `
      <span class="project-status status-${p.status}">${p.label}</span>
      <h3 class="project-title">${p.title}</h3>
      <p class="project-desc">${p.desc}</p>
      <div class="project-tech">${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
      <div class="project-links">
        <a href="${p.github}" target="_blank" rel="noopener">GitHub &rarr;</a>
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ==========================================================================
   CERTIFICATIONS
   ========================================================================== */

function initCertifications() {
  const certs = [
    ['CompTIA Security+', 'In progress'],
    ['Google Cybersecurity Certificate', 'In progress'],
    ['TryHackMe', 'Active — ongoing rooms'],
    ['Hack The Box', 'Active — ongoing labs'],
    ['Cisco (CCNA path)', 'Planned'],
    ['Microsoft (AZ-900)', 'Planned']
  ];

  const wrap = document.getElementById('cert-timeline');
  certs.forEach(([name, status]) => {
    const card = document.createElement('div');
    card.className = 'cert-card';
    card.innerHTML = `<p class="cert-name">${name}</p><p class="cert-status">${status}</p>`;
    wrap.appendChild(card);
  });
}

/* ==========================================================================
   SCROLL REVEAL
   ========================================================================== */

function initScrollReveal() {
  const sections = document.querySelectorAll('.section');
  const skillCards = () => document.querySelectorAll('.skill-card');

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        sectionObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  sections.forEach(s => sectionObserver.observe(s));

  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        skillObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  setTimeout(() => skillCards().forEach(c => skillObserver.observe(c)), 300);
}

function revealIfInView(el) {
  const rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight) el.classList.add('revealed');
}

/* ==========================================================================
   NAV
   ========================================================================== */

function initNav() {
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

/* ==========================================================================
   CONTACT FORM
   ========================================================================== */

function initContactForm() {
  const form = document.getElementById('contact-form');
  const status = document.getElementById('form-status');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = 'Transmission queued — connect a backend or form service to deliver it.';
    form.reset();
  });
}

/* ==========================================================================
   LIVE THREAT FEED (ambient ticker)
   ========================================================================== */

function initLiveFeed() {
  const messages = [
    'Threat Feed Updated...',
    'SOC Monitoring Active...',
    'No Threats Detected...',
    'Monitoring Network...',
    'Log Collection Running...',
    'Authenticating...'
  ];
  const el = document.getElementById('live-feed');

  function ping() {
    el.textContent = messages[Math.floor(Math.random() * messages.length)];
    el.classList.add('show');
    setTimeout(() => el.classList.remove('show'), 4000);
    setTimeout(ping, 30000 + Math.random() * 30000);
  }
  setTimeout(ping, 8000);
}

/* ==========================================================================
   ANALYST MODE — secret terminal (Konami code or 5x logo click)
   ========================================================================== */

function initAnalystMode() {
  const konami = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
  let buffer = [];
  let clickCount = 0;
  let clickTimer = null;

  document.addEventListener('keydown', (e) => {
    buffer.push(e.key);
    buffer = buffer.slice(-konami.length);
    if (buffer.join(',') === konami.join(',')) toggleAnalystMode();
  });

  document.getElementById('logo-trigger').addEventListener('click', (e) => {
    e.preventDefault();
    clickCount++;
    clearTimeout(clickTimer);
    clickTimer = setTimeout(() => clickCount = 0, 1200);
    if (clickCount >= 5) {
      clickCount = 0;
      toggleAnalystMode();
    }
  });

  const panel = document.getElementById('analyst-mode');
  const output = document.getElementById('analyst-output');
  const input = document.getElementById('analyst-input');

  function toggleAnalystMode() {
    const opening = panel.hidden;
    panel.hidden = !opening ? true : false;
    if (opening) {
      output.innerHTML = '';
      printLine('Analyst Mode unlocked. Type "help" to see available commands.');
      input.focus();
    }
  }

  function printLine(text) {
    const p = document.createElement('p');
    p.textContent = text;
    output.appendChild(p);
    output.scrollTop = output.scrollHeight;
  }

  const commands = {
    help: () => 'Available commands: help, about, skills, projects, resume, contact, whoami, ls, cat resume, clear',
    about: () => 'Final-year CS student, building toward a SOC Analyst role. See the About section for details.',
    skills: () => 'Linux, Networking, Python, SIEM, Threat Hunting, Active Directory, Splunk, Wireshark, Nmap, and more.',
    projects: () => 'SOC Dashboard, Network Scanner, AD Home Lab, Threat Hunting Lab, IR Reports, Blue Team Toolkit.',
    resume: () => 'Resume available in the Resume section — scroll or type "cat resume".',
    contact: () => 'Reach out via the Contact section — LinkedIn, GitHub, or email.',
    whoami: () => 'bongani-ntshumayelo — cybersecurity analyst in training.',
    ls: () => 'about  skills  projects  certifications  lab  resume  contact',
    'cat resume': () => 'Opening resume...',
    clear: () => null
  };

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleAnalystMode();
      return;
    }
    if (e.key !== 'Enter') return;
    const raw = input.value.trim();
    if (!raw) return;
    printLine('bongani@soc:~$ ' + raw);
    input.value = '';

    const cmd = raw.toLowerCase();
    if (cmd === 'clear') {
      output.innerHTML = '';
      return;
    }
    if (commands[cmd]) {
      const result = commands[cmd]();
      if (result) printLine(result);
      if (cmd === 'cat resume') {
        toggleAnalystMode();
        document.getElementById('resume').scrollIntoView({ behavior: 'smooth' });
      } else if (['about','skills','projects','contact'].includes(cmd)) {
        // no-op: informational only in-terminal
      }
    } else {
      printLine(`command not found: ${raw}`);
    }
  });
}

/* ==========================================================================
   ANIMATED CV TERMINAL
   ========================================================================== */

function initCVAnimation() {
  const section = document.getElementById('resume');
  const body = document.getElementById('cv-terminal-body');
  if (!section || !body) return;

  const cvData = {
    summary: "Computer Science and Information Technology graduate with a strong foundation in software development, operating systems, and networking concepts. Passionate about network engineering, with a keen interest in designing, managing, and securing network infrastructures.",
    education: [
      { period: '2022 \u2013 2026', place: 'University of KwaZulu-Natal', detail: 'BSc Computer Science and Information Technology' }
    ],
    honors: [
      {
        date: 'Jun 2025',
        title: 'STEC@UKZN outreach',
        detail: "Featured for participation in UKZN's Science and Technology Education Centre outreach visit to Mofu Primary School, Pinetown district.",
        link: 'https://ndabaonline.ukzn.ac.za/StoryPrinter.aspx?id=16618'
      }
    ],
    skills: {
      'Networking': ['TCP/IP', 'DNS', 'DHCP', 'LAN/WAN topologies', 'Routing & switching', 'Troubleshooting'],
      'Programming': ['C#', 'Java', 'C++'],
      'Systems & tools': ['Linux/Unix', 'Windows Server', 'Wireshark', 'Cisco Packet Tracer']
    },
    languages: ['English (first additional language)'],
    reference: {
      name: 'Dr. Dalia Varghese',
      role: 'Academic Development Officer, University of KwaZulu-Natal',
      email: 'Varghesed@ukzn.ac.za',
      phone: '031 260 8392'
    }
  };

  let played = false;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !played) {
        played = true;
        runCVSequence();
        observer.disconnect();
      }
    });
  }, { threshold: 0.2 });
  observer.observe(section);

  function addLine(text, cls, delay) {
    return new Promise(resolve => {
      setTimeout(() => {
        const p = document.createElement('p');
        p.className = 'cv-line ' + (cls || '');
        p.textContent = text;
        body.appendChild(p);
        resolve();
      }, delay);
    });
  }

  async function runCVSequence() {
    await addLine('$ cat profile.json', 'cmd', 0);
    await addLine(cvData.summary, 'dim', 300);
    await addLine('$ status: open to SOC Analyst roles', 'cmd', 500);
    renderBlocks();
  }

  function makeCard(html) {
    const div = document.createElement('div');
    div.className = 'cv-card';
    div.innerHTML = html;
    return div;
  }

  function renderBlocks() {
    const wrap = document.createElement('div');
    wrap.className = 'cv-blocks';
    body.appendChild(wrap);

    cvData.education.forEach(ed => {
      wrap.appendChild(makeCard(`
        <h4>Education</h4>
        <p>${ed.period}</p>
        <p>${ed.place}</p>
        <p>${ed.detail}</p>
      `));
    });

    cvData.honors.forEach(h => {
      wrap.appendChild(makeCard(`
        <h4>Honors &amp; awards</h4>
        <p>${h.date} &mdash; ${h.title}</p>
        <p>${h.detail}</p>
        <a href="${h.link}" target="_blank" rel="noopener">View feature &rarr;</a>
      `));
    });

    Object.entries(cvData.skills).forEach(([cat, items]) => {
      wrap.appendChild(makeCard(`
        <h4>${cat}</h4>
        <div class="cv-tags">${items.map(i => `<span class="cv-tag">${i}</span>`).join('')}</div>
      `));
    });

    wrap.appendChild(makeCard(`
      <h4>Languages</h4>
      <p>${cvData.languages.join(', ')}</p>
    `));

    const r = cvData.reference;
    wrap.appendChild(makeCard(`
      <h4>Reference</h4>
      <p>${r.name}</p>
      <p>${r.role}</p>
      <p>${r.email} &middot; ${r.phone}</p>
    `));

    const cards = wrap.querySelectorAll('.cv-card');
    const cardObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          cardObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    cards.forEach((c, i) => {
      c.style.transitionDelay = (i * 70) + 'ms';
      cardObserver.observe(c);
    });
  }
}

/* ==========================================================================
   PRINT RESUME
   ========================================================================== */

document.addEventListener('click', (e) => {
  if (e.target && e.target.id === 'print-resume-btn') {
    window.print();
  }
});