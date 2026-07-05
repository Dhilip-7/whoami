/* ==========================================================================
   MAIN JAVASCRIPT — DHILIP KUMAR PORTFOLIO
   Features: Theme Engine, macOS Transition Modal, Silent Chess Physics, God Mode, Exploit Lab & Interactive Book
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initThemeEngine();
  initMobileNav();
  initTerminalTyping();
  initSilentChessGrid();
  initSecurityHardening();
  initHolographicCards();
  initTabs();
  initExploitLab();
  initGodMode();
  initBookPagination();
  initCopyButtons();
});

/* ==========================================================================
   1. THEME ENGINE & MACOS TRANSITION MODAL (NO AUDIO)
   ========================================================================== */
function initThemeEngine() {
  const themeToggleBtn = document.getElementById('themeToggleBtn');
  const themeIcon = document.getElementById('themeIcon');
  const body = document.body;

  // Create macOS Transition Overlay
  const overlay = document.createElement('div');
  overlay.className = 'macos-terminal-overlay';
  overlay.innerHTML = `
    <div class="macos-terminal-window">
      <div class="macos-terminal-header">
        <div class="macos-dots">
          <span class="macos-dot dot-close"></span>
          <span class="macos-dot dot-min"></span>
          <span class="macos-dot dot-max"></span>
        </div>
        <span class="macos-title">bash — sys_recalibrate — 80×24</span>
        <div style="width: 40px;"></div>
      </div>
      <div class="macos-terminal-body" id="macosTerminalText"></div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Check saved theme (DEFAULT TO LIGHT MODE!)
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    body.classList.remove('light-mode');
    if (themeIcon) themeIcon.className = 'fas fa-moon';
  } else {
    body.classList.add('light-mode');
    body.classList.remove('dark-mode');
    if (themeIcon) themeIcon.className = 'fas fa-sun';
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isLight = body.classList.contains('light-mode');
      const targetMode = isLight ? 'DARK OBSIDIAN' : 'LIGHT MATRIX';
      const targetClass = isLight ? 'dark-mode' : 'light-mode';

      // Show macOS Terminal Transition Modal
      overlay.classList.add('active');
      const termText = document.getElementById('macosTerminalText');
      
      const logLines = [
        `> [SYS_INIT]: Intercepting optical rendering pipeline...`,
        `> [SECURITY]: Verified user clearance: TOP_SECRET (ID: vanka_dhilip)`,
        `> [RECALIBRATE]: Switching color matrix to [${targetMode}]...`,
        `> [SUCCESS]: UI rendering engine updated successfully. Enjoy!`
      ];

      termText.innerHTML = '';
      let lineIdx = 0;

      const logInterval = setInterval(() => {
        if (lineIdx < logLines.length) {
          termText.innerHTML += `${logLines[lineIdx]}<br>`;
          lineIdx++;
        } else {
          clearInterval(logInterval);
          setTimeout(() => {
            // Toggle Theme
            if (isLight) {
              body.classList.remove('light-mode');
              body.classList.add('dark-mode');
              if (themeIcon) themeIcon.className = 'fas fa-moon';
              localStorage.setItem('theme', 'dark');
            } else {
              body.classList.remove('dark-mode');
              body.classList.add('light-mode');
              if (themeIcon) themeIcon.className = 'fas fa-sun';
              localStorage.setItem('theme', 'light');
            }
            // Hide Overlay
            overlay.classList.remove('active');
          }, 400);
        }
      }, 150);
    });
  }
}

/* ==========================================================================
   2. MOBILE NAVIGATION
   ========================================================================== */
function initMobileNav() {
  const toggle = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');
  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const icon = toggle.querySelector('i');
      if (icon) {
        icon.className = navLinks.classList.contains('open') ? 'fas fa-times' : 'fas fa-bars';
      }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        const icon = toggle.querySelector('i');
        if (icon) icon.className = 'fas fa-bars';
      });
    });
  }
}

/* ==========================================================================
   3. TERMINAL TYPING EFFECT (COSMIC CYBER QUEST — POETIC & INDIRECT)
   ========================================================================== */
function initTerminalTyping() {
  const terminalOutput = document.getElementById('terminalOutput');
  if (!terminalOutput) return;

  const lines = [
    `[SYS_INIT]: Loading professional security profile for Dhilip Kumar...`,
    `[CLEARANCE]: TOP SECRET // WEB SECURITY RESEARCHER`,
    ``,
    `> WHO I AM:`,
    `I am a Computer Science Undergraduate and dedicated Web Security Researcher specializing in vulnerability assessment and defensive systems architecture.`,
    ``,
    `> WHAT I DO:`,
    `As an active Bug Bounty Hunter, I investigate complex web applications and network APIs to uncover critical security flaws. My focus lies in identifying Broken Object Level Authentication (IDOR/BOLA), OAuth authentication bypasses, Server-Side Request Forgery (SSRF), and injection vulnerabilities before malicious actors can exploit them.`,
    ``,
    `> WHAT I LEARN & STUDY:`,
    `I am relentlessly expanding my technical mastery across low-level systems and network defense. My core studies include:`,
    `  • Web Architecture & HTTP Protocol Deep Dives (Burp Suite Pro)`,
    `  • Linux System Administration & Kernel Permission Hardening`,
    `  • Network Communication Protocols & Data Leak Prevention`,
    `  • Strategic Defense & Orbital Satellite Communication Security`,
    ``,
    `> WHAT I AIM FOR (DREAM JOB & MISSION):`,
    `My ultimate life aim and dream job is to secure a role at ISRO (Indian Space Research Organisation). I am dedicated to serving and contributing to my nation by applying my technical mastery in cybersecurity, network protocols, and systems engineering to protect orbital satellites, aerospace infrastructure, and strategic defense networks against complex cyber threats.`,
    ``,
    `[STATUS]: MISSION ACTIVE // READY FOR STRATEGIC COLLABORATION.`
  ];

  let currentLine = 0;
  let currentChar = 0;
  terminalOutput.innerHTML = '';

  function typeChar() {
    if (currentLine < lines.length) {
      const text = lines[currentLine];
      if (currentChar < text.length) {
        terminalOutput.innerHTML += text.charAt(currentChar);
        currentChar++;
        setTimeout(typeChar, 10);
      } else {
        terminalOutput.innerHTML += '\n';
        currentLine++;
        currentChar = 0;
        setTimeout(typeChar, 160);
      }
    }
  }

  const observer = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting) {
      typeChar();
      observer.disconnect();
    }
  }, { threshold: 0.2 });

  observer.observe(terminalOutput);
}

/* ==========================================================================
   4. INTERACTIVE TACTILE CHESS GRID ENGINE (REBUILT FROM START: TRUE LEGAL MOVES!)
   ========================================================================== */
function initSilentChessGrid() {
  const gridContainer = document.getElementById('bg-chess-grid');
  if (!gridContainer) return;

  const pieceDefs = [
    { symbol: '♚', type: 'king', isWhite: false }, { symbol: '♔', type: 'king', isWhite: true },
    { symbol: '♛', type: 'queen', isWhite: false }, { symbol: '♕', type: 'queen', isWhite: true },
    { symbol: '♜', type: 'rook', isWhite: false }, { symbol: '♖', type: 'rook', isWhite: true },
    { symbol: '♝', type: 'bishop', isWhite: false }, { symbol: '♗', type: 'bishop', isWhite: true },
    { symbol: '♞', type: 'knight', isWhite: false }, { symbol: '♘', type: 'knight', isWhite: true },
    { symbol: '♟', type: 'pawn', isWhite: false }, { symbol: '♙', type: 'pawn', isWhite: true }
  ];

  const step = 50; // Exact 50px match to background grid squares!
  const cols = Math.floor(window.innerWidth / step) || 12;
  const rows = Math.floor(window.innerHeight / step) || 12;
  const numPieces = Math.min(cols * rows, 35);

  const boardPieces = [];

  for (let i = 0; i < numPieces; i++) {
    const def = pieceDefs[Math.floor(Math.random() * pieceDefs.length)];
    const pieceEl = document.createElement('div');
    pieceEl.className = `grid-chess-piece ${def.isWhite ? 'white' : 'black'}`;
    pieceEl.textContent = def.symbol;

    let col = Math.floor(Math.random() * cols);
    let row = Math.floor(Math.random() * rows);

    // Set initial GPU position exactly inside 50x50 grid box
    pieceEl.style.transform = `translate3d(${col * step}px, ${row * step}px, 0)`;
    gridContainer.appendChild(pieceEl);

    const pieceObj = { el: pieceEl, type: def.type, col, row, isMoving: false };
    boardPieces.push(pieceObj);

    // Tactile Hover Interaction
    pieceEl.style.pointerEvents = 'auto';
    pieceEl.addEventListener('mouseenter', () => executeLegalMove(pieceObj));
  }

  function executeLegalMove(p) {
    if (p.isMoving) return;
    p.isMoving = true;
    p.el.classList.add('user-interacted');

    let newCol = p.col;
    let newRow = p.row;

    // Calculate strict legal chess moves!
    if (p.type === 'knight') {
      const knightMoves = [ [2,1], [2,-1], [-2,1], [-2,-1], [1,2], [1,-2], [-1,2], [-1,-2] ];
      const validMoves = knightMoves.filter(m => {
        const c = p.col + m[0]; const r = p.row + m[1];
        return c >= 0 && c < cols && r >= 0 && r < rows;
      });
      if (validMoves.length > 0) {
        const pick = validMoves[Math.floor(Math.random() * validMoves.length)];
        newCol = p.col + pick[0]; newRow = p.row + pick[1];
      }
    } else if (p.type === 'rook') {
      const isHoriz = Math.random() > 0.5;
      if (isHoriz) {
        newCol = Math.floor(Math.random() * cols);
      } else {
        newRow = Math.floor(Math.random() * rows);
      }
    } else if (p.type === 'bishop') {
      const dist = Math.floor(Math.random() * 4) + 1;
      const dirX = Math.random() > 0.5 ? 1 : -1;
      const dirY = Math.random() > 0.5 ? 1 : -1;
      newCol = Math.max(0, Math.min(cols - 1, p.col + dist * dirX));
      newRow = Math.max(0, Math.min(rows - 1, p.row + dist * dirY));
    } else {
      // King, Queen, Pawn: 1 or 2 squares in adjacent direction
      const stepX = Math.floor(Math.random() * 3) - 1;
      const stepY = Math.floor(Math.random() * 3) - 1;
      newCol = Math.max(0, Math.min(cols - 1, p.col + stepX));
      newRow = Math.max(0, Math.min(rows - 1, p.row + stepY));
    }

    p.col = newCol;
    p.row = newRow;

    // GPU Hardware Accelerated Glide exactly to new 50x50 box
    p.el.style.transform = `translate3d(${newCol * step}px, ${newRow * step}px, 0) scale(1.15)`;

    setTimeout(() => {
      p.el.classList.remove('user-interacted');
      p.el.style.transform = `translate3d(${p.col * step}px, ${p.row * step}px, 0) scale(1)`;
      p.isMoving = false;
    }, 450);
  }

  // Proximity Detection: Pieces legally dodge out of cursor's way when you get close!
  window.addEventListener('mousemove', (e) => {
    boardPieces.forEach(p => {
      if (p.isMoving) return;
      const pieceCenterX = p.col * step + step / 2;
      const pieceCenterY = p.row * step + step / 2;
      const dist = Math.hypot(e.clientX - pieceCenterX, e.clientY - pieceCenterY);
      if (dist < 55) {
        executeLegalMove(p);
      }
    });
  });
}

/* ==========================================================================
   5. SECURITY HARDENING (DISABLE RIGHT CLICK / CONTEXT MENU)
   ========================================================================== */
function initSecurityHardening() {
  // Disable Right-Click across entire website
  document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  // Disable F12 / Ctrl+Shift+I / Ctrl+U to reinforce security clearance
  document.addEventListener('keydown', (e) => {
    if (e.key === 'F12' || (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'C' || e.key === 'c' || e.key === 'J' || e.key === 'j')) || (e.ctrlKey && (e.key === 'U' || e.key === 'u'))) {
      e.preventDefault();
    }
  });
}

/* ==========================================================================
   5. 3D HOLOGRAPHIC CARD TILT & MOUSE SPOTLIGHT SHEEN
   ========================================================================== */
function initHolographicCards() {
  if (window.innerWidth <= 768) return; // Disable on small touch devices

  const cards = document.querySelectorAll('.holographic-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6;
      const rotateY = ((x - centerX) / centerX) * 6;

      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
  });
}

/* ==========================================================================
   6. TAB SYSTEM FOR HALL OF FAME
   ========================================================================== */
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-tab');
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      btn.classList.add('active');
      const targetContent = document.getElementById(target);
      if (targetContent) targetContent.classList.add('active');
    });
  });
}

/* ==========================================================================
   7. INTERACTIVE BUG BOUNTY EXPLOIT LAB (MINI-GAME)
   ========================================================================== */
function initExploitLab() {
  const launchBtn = document.getElementById('launchExploitBtn');
  const resetBtn = document.getElementById('resetExploitBtn');
  const consoleOutput = document.getElementById('labConsoleOutput');
  const statusText = document.getElementById('labStatusText');

  if (!launchBtn || !consoleOutput) return;

  launchBtn.addEventListener('click', () => {
    const selectedRadio = document.querySelector('input[name="exploit-payload"]:checked');
    if (!selectedRadio) return;

    const val = selectedRadio.value;
    consoleOutput.innerHTML = '';
    statusText.textContent = 'STATUS: EXECUTING PAYLOAD...';
    statusText.style.color = '#f59e0b';

    const logs = [
      `> [BURP PROXY]: Intercepting HTTP GET /v1/user/profile...`,
      `> [AUTH CHECK]: Session Cookie valid for User ID: 1042.`,
      `> [PAYLOAD]: Injecting selected vector into request parameters...`
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < logs.length) {
        consoleOutput.innerHTML += `<div class="log-line log-info">${logs[i]}</div>`;
        consoleOutput.scrollTop = consoleOutput.scrollHeight;
        i++;
      } else {
        clearInterval(interval);
        setTimeout(() => {
          if (val === 'vector-b') {
            // Success IDOR
            consoleOutput.innerHTML += `
              <div class="log-line log-success">> [HTTP 200 OK]: Response received (4,182 bytes).</div>
              <div class="log-line log-success">> [VULNERABILITY CONFIRMED]: Broken Object Level Authentication (IDOR)!</div>
              <div class="log-line log-success">> [EXFILTRATION]: Target account ID 0001 (CEO) data dumped successfully.</div>
              <div class="log-line" style="color: #00f0ff; margin-top: 8px;">🎉 BOUNTY AWARDED: $5,000 P1 CRITICAL — CONGRATULATIONS!</div>
            `;
            statusText.textContent = 'STATUS: VULNERABILITY EXPLOITED (P1)';
            statusText.style.color = '#10b981';
          } else if (val === 'vector-a') {
            // Parameter Pollution failed
            consoleOutput.innerHTML += `
              <div class="log-line log-warn">> [HTTP 403 FORBIDDEN]: Access denied by RBAC filter.</div>
              <div class="log-line log-error">> [EXPLOIT FAILED]: Parameter pollution ignored by API backend.</div>
              <div class="log-line">> Try Vector B (IDOR / BOLA) to bypass object-level validation!</div>
            `;
            statusText.textContent = 'STATUS: EXPLOIT BLOCKED';
            statusText.style.color = '#ef4444';
          } else {
            // SQLi failed
            consoleOutput.innerHTML += `
              <div class="log-line log-warn">> [HTTP 400 BAD REQUEST]: Input validation triggered.</div>
              <div class="log-line log-error">> [EXPLOIT FAILED]: ORM uses parameterized queries. SQL Injection neutralized.</div>
              <div class="log-line">> Try Vector B (IDOR / BOLA) to bypass object-level validation!</div>
            `;
            statusText.textContent = 'STATUS: EXPLOIT BLOCKED';
            statusText.style.color = '#ef4444';
          }
          consoleOutput.scrollTop = consoleOutput.scrollHeight;
        }, 600);
      }
    }, 300);
  });

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      consoleOutput.innerHTML = `<div style="color: #64646f;">> Lab reset. Select an attack vector above and click [Launch Exploit Payload]...</div>`;
      statusText.textContent = 'STATUS: STANDBY';
      statusText.style.color = '#a1a1aa';
      const defaultRadio = document.querySelector('input[value="vector-b"]');
      if (defaultRadio) defaultRadio.checked = true;
    });
  }
}

/* ==========================================================================
   8. HACKER GOD MODE (3 CLICKS OR 'HACK' / 'GOD' STRING)
   ========================================================================== */
function initGodMode() {
  let clickCount = 0;
  let clickTimer = null;
  const badge = document.getElementById('secClearanceBadge');
  const banner = document.getElementById('godModeBanner');
  const exitBtn = document.getElementById('exitGodModeBtn');

  function activateGodMode() {
    document.body.classList.add('god-mode-active');
    showToast('🚨 GOD MODE ACTIVATED — ALL CLASSIFIED PAYLOADS UNLOCKED!');
  }

  function deactivateGodMode() {
    document.body.classList.remove('god-mode-active');
    showToast('God Mode deactivated. Returned to normal security perimeter.');
  }

  if (badge) {
    badge.addEventListener('click', () => {
      clickCount++;
      clearTimeout(clickTimer);
      if (clickCount >= 3) {
        activateGodMode();
        clickCount = 0;
      } else {
        clickTimer = setTimeout(() => { clickCount = 0; }, 800);
      }
    });
  }

  if (exitBtn) {
    exitBtn.addEventListener('click', deactivateGodMode);
  }

  // Keyboard Easter Egg ('hack' or 'god')
  let keyBuffer = '';
  document.addEventListener('keydown', (e) => {
    keyBuffer += e.key.toLowerCase();
    if (keyBuffer.length > 10) keyBuffer = keyBuffer.slice(-10);
    if (keyBuffer.includes('hack') || keyBuffer.includes('god')) {
      activateGodMode();
      keyBuffer = '';
    }
  });
}

/* ==========================================================================
   9. INTERACTIVE 3-PAGE BOOK (THE ROOT EXPLOIT — NO 3D TILT, CLEAN SLIDE)
   ========================================================================== */
function initBookPagination() {
  let currentPage = 1;
  const totalPages = 3;

  const prevBtn = document.getElementById('prevPageBtn');
  const nextBtn = document.getElementById('nextPageBtn');
  const pageNumText = document.getElementById('pageNumberText');
  const dots = document.querySelectorAll('.page-dot');

  if (!prevBtn || !nextBtn) return;

  function updateBookPage(targetPage) {
    if (targetPage < 1 || targetPage > totalPages || targetPage === currentPage) return;

    const oldPageEl = document.getElementById(`page-${currentPage}`);
    const newPageEl = document.getElementById(`page-${targetPage}`);

    if (oldPageEl && newPageEl) {
      // Apply clean slide out animation
      oldPageEl.classList.remove('active', 'turning-out-left', 'turning-out-right');
      if (targetPage > currentPage) {
        oldPageEl.classList.add('turning-out-left');
      } else {
        oldPageEl.classList.add('turning-out-right');
      }

      // Apply clean slide in animation
      newPageEl.classList.remove('turning-out-left', 'turning-out-right');
      newPageEl.classList.add('active');
    }

    currentPage = targetPage;

    // Update Navigation UI
    prevBtn.disabled = (currentPage === 1);
    nextBtn.disabled = (currentPage === totalPages);
    if (pageNumText) pageNumText.textContent = `Page ${currentPage} of ${totalPages}`;

    dots.forEach(dot => {
      const p = parseInt(dot.getAttribute('data-page'), 10);
      dot.classList.toggle('active', p === currentPage);
    });
  }

  prevBtn.addEventListener('click', () => updateBookPage(currentPage - 1));
  nextBtn.addEventListener('click', () => updateBookPage(currentPage + 1));

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const p = parseInt(dot.getAttribute('data-page'), 10);
      updateBookPage(p);
    });
  });

  // Allow clicking on book page hint / footer to advance page
  document.querySelectorAll('.book-page').forEach((pageEl) => {
    pageEl.addEventListener('click', (e) => {
      if (e.target.closest('a') || e.target.closest('button')) return;
      if (currentPage < totalPages) {
        updateBookPage(currentPage + 1);
      } else if (currentPage === totalPages) {
        updateBookPage(1); // loop back to start!
      }
    });
  });
}

/* ==========================================================================
   10. COPY TO CLIPBOARD BUTTONS
   ========================================================================== */
function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const textToCopy = btn.getAttribute('data-copy');
      if (textToCopy && navigator.clipboard) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          showToast(`Copied: ${textToCopy}`);
          const originalHTML = btn.innerHTML;
          btn.innerHTML = `<i class="fas fa-check text-green-400"></i> Copied!`;
          setTimeout(() => { btn.innerHTML = originalHTML; }, 2000);
        });
      }
    });
  });
}

/* ==========================================================================
   UTILITY: TOAST NOTIFICATION
   ========================================================================== */
function showToast(message) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toastMsg');
  if (toast && toastMsg) {
    toastMsg.textContent = message;
    toast.classList.add('show');
    setTimeout(() => { toast.classList.remove('show'); }, 3500);
  }
}
