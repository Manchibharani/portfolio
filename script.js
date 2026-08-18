/* ==========================================================================
   RETRO CRT TERMINAL PORTFOLIO INTERACTIVE SCRIPT
   M. Sai Sri Bharani — Terminal REPL, CRT Shaders, Audio Synth & Utilities
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // State variables
  let scanlinesEnabled = true;
  let audioEnabled = false;
  let audioCtx = null;

  // DOM Elements
  const crtOverlay = document.getElementById('crtOverlay');
  const toggleScanlinesBtn = document.getElementById('toggleScanlines');
  const toggleAudioBtn = document.getElementById('toggleAudio');
  const cmdBox = document.getElementById('cmdBox');
  const copyBadge = document.getElementById('copyBadge');
  
  const cliModal = document.getElementById('cliModal');
  const openCliModalBtn = document.getElementById('openCliModal');
  const closeCliModalBtn = document.getElementById('closeCliModal');
  const cliInput = document.getElementById('cliInput');
  const cliScreen = document.getElementById('cliScreen');

  const projectModal = document.getElementById('projectModal');
  const closeProjectModalBtn = document.getElementById('closeProjectModal');
  const pModalTitle = document.getElementById('pModalTitle');
  const pModalBody = document.getElementById('pModalBody');

  /* --------------------------------------------------------------------------
     1. WEB AUDIO SYNTHESIZER (Terminal Key Beeps & Clicks)
     -------------------------------------------------------------------------- */
  function playBeep(freq = 600, duration = 0.04) {
    if (!audioEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(0.02, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn('Audio play failed:', e);
    }
  }

  // Audio Toggle
  toggleAudioBtn.addEventListener('click', () => {
    audioEnabled = !audioEnabled;
    if (audioEnabled) {
      toggleAudioBtn.style.boxShadow = '0 0 10px #27c93f';
      playBeep(800, 0.1);
      alert('[TERMINAL AUDIO ENABLED] Key click sounds active.');
    } else {
      toggleAudioBtn.style.boxShadow = 'none';
      alert('[TERMINAL AUDIO DISABLED]');
    }
  });

  /* --------------------------------------------------------------------------
     2. CRT SCANLINES TOGGLE
     -------------------------------------------------------------------------- */
  toggleScanlinesBtn.addEventListener('click', () => {
    scanlinesEnabled = !scanlinesEnabled;
    if (scanlinesEnabled) {
      crtOverlay.classList.remove('crt-disabled');
      playBeep(500, 0.05);
    } else {
      crtOverlay.classList.add('crt-disabled');
      playBeep(300, 0.05);
    }
  });

  /* --------------------------------------------------------------------------
     3. COPY EMAIL COMMAND TO CLIPBOARD
     -------------------------------------------------------------------------- */
  if (cmdBox) {
    cmdBox.addEventListener('click', () => {
      const email = 'b34326088@gmail.com';
      navigator.clipboard.writeText(email).then(() => {
        playBeep(900, 0.06);
        copyBadge.textContent = '[COPIED TO CLIPBOARD!]';
        copyBadge.style.color = '#39ff7a';
        copyBadge.style.background = 'rgba(57, 255, 122, 0.2)';
        
        setTimeout(() => {
          copyBadge.textContent = 'Click to copy';
          copyBadge.style.color = '#ffd24a';
          copyBadge.style.background = 'rgba(255, 210, 74, 0.1)';
        }, 3000);
      }).catch(() => {
        alert(`Email: ${email}`);
      });
    });
  }

  /* --------------------------------------------------------------------------
     4. INTERACTIVE REPL CLI MODAL
     -------------------------------------------------------------------------- */
  openCliModalBtn.addEventListener('click', () => {
    cliModal.classList.add('active');
    cliInput.focus();
    playBeep(700, 0.05);
  });

  closeCliModalBtn.addEventListener('click', () => {
    cliModal.classList.remove('active');
  });

  cliModal.addEventListener('click', (e) => {
    if (e.target === cliModal) cliModal.classList.remove('active');
  });

  // CLI Command Execution
  cliInput.addEventListener('keydown', (e) => {
    playBeep(400 + Math.random() * 200, 0.02);
    
    if (e.key === 'Enter') {
      const command = cliInput.value.trim().toLowerCase();
      cliInput.value = '';
      if (!command) return;

      appendCliLine(`bharani~/dev $ ${command}`, 'user-cmd');
      executeCommand(command);
    }
  });

  function appendCliLine(htmlText, type = 'output') {
    const line = document.createElement('div');
    line.className = `cli-line ${type}`;
    if (type === 'user-cmd') {
      line.style.color = '#eafff1';
      line.style.fontWeight = '700';
    } else {
      line.style.color = '#5f8d68';
    }
    line.innerHTML = htmlText;
    cliScreen.appendChild(line);
    cliScreen.scrollTop = cliScreen.scrollHeight;
  }

  function executeCommand(cmd) {
    const args = cmd.split(' ');
    const mainCmd = args[0];

    switch (mainCmd) {
      case 'help':
        appendCliLine(`Available terminal commands:<br>
  - <span class="hl-green">whoami</span> : Print full profile &amp; summary<br>
  - <span class="hl-green">neofetch</span> : Render identity card &amp; system info<br>
  - <span class="hl-green">projects</span> : List featured hackathons &amp; builds<br>
  - <span class="hl-green">skills</span> : Show technical stack &amp; proficiency<br>
  - <span class="hl-green">certs</span> : View 30+ global certifications<br>
  - <span class="hl-green">contact</span> : Get email, phone &amp; social links<br>
  - <span class="hl-green">crt</span> : Toggle CRT scanline overlay<br>
  - <span class="hl-green">sound</span> : Toggle terminal key audio<br>
  - <span class="hl-green">date</span> : Print system timestamp<br>
  - <span class="hl-green">clear</span> : Clear screen output`);
        break;

      case 'whoami':
        appendCliLine(`<span style="color:#39ff7a; font-weight:700;">M. SAI SRI BHARANI</span><br>AI Enthusiast · Data Analyst · Cybersecurity · Product Manager<br>B.Tech Mechatronics @ MGIT | IIT Patna Minor Degree in Agentic AI`);
        break;

      case 'neofetch':
        appendCliLine(`OS: Human v10.4 (Engineer build)<br>Host: Hyderabad, IN<br>Certifications: 30+ Global Credentials<br>Status: AVAILABLE FOR WORK`);
        break;

      case 'projects':
        appendCliLine(`1. <span class="hl-green">spgs-system/</span> (★ 1st Place Hackverse 2.0 Hackathon)<br>
2. <span class="hl-green">review-credibility-ai/</span> (★ 2nd Place Fraud Review Ext)<br>
3. <span class="hl-green">health-pulse-watch/</span> (★ Hacksavvy Finalist Smart Watch)<br>
4. <span class="hl-green">agentic-data-pipeline/</span> (LangGraph Multi-Agent EDA)`);
        break;

      case 'skills':
        appendCliLine(`Python/GenAI: 95% | LangGraph: 90% | SQL/Data: 92%<br>Cybersecurity: 86% | Product Mgmt: 88% | Cloud AWS: 84%`);
        break;

      case 'certs':
        appendCliLine(`Top Certs: Anthropic Claude Code, AWS Cloud Practitioner, Oracle GenAI Professional, Databricks GenAI, Nvidia LLMs, Google AI.`);
        break;

      case 'contact':
        appendCliLine(`Email: b34326088@gmail.com | Phone: +91 8790999134<br>Location: Hyderabad, Telangana, India`);
        break;

      case 'clear':
        cliScreen.innerHTML = '';
        break;

      case 'crt':
        toggleScanlinesBtn.click();
        appendCliLine(`Scanlines toggled: ${scanlinesEnabled ? 'ENABLED' : 'DISABLED'}`);
        break;

      case 'sound':
        toggleAudioBtn.click();
        appendCliLine(`Audio sound toggled: ${audioEnabled ? 'ENABLED' : 'DISABLED'}`);
        break;

      case 'date':
        appendCliLine(new Date().toString());
        break;

      case 'sudo':
        appendCliLine(`<span style="color:#ffd24a;">[SECURITY ALERT] Root access granted to M. Sai Sri Bharani. Welcome Admin.</span>`);
        break;

      default:
        appendCliLine(`command not found: ${cmd}. Type <span class="hl-green">help</span> for command list.`);
    }
  }

  /* --------------------------------------------------------------------------
     5. PROJECT DETAILS MODAL
     -------------------------------------------------------------------------- */
  const projectDetails = {
    spgs: {
      title: "spgs-system/ (Hackverse 2.0 Winner)",
      body: `
        <h3 style="color:#39ff7a; margin-bottom:10px;">1st Place Hackverse 2.0 National Hackathon</h3>
        <p style="margin-bottom:12px;"><strong>Organized by:</strong> Canco Technologies &amp; Vignan's Institute of Information Technology (April 2026)</p>
        <p style="margin-bottom:12px;">Developed the SPGS System—an innovative mechatronics and AI engineering solution addressing critical real-world safety, sensor telemetry, and automated control challenges during the national-level competition.</p>
        <div style="background:#030503; border:1px solid #143614; padding:12px; border-radius:4px; margin-top:12px;">
          <span style="color:#ffd24a; font-weight:700;">Tech Stack:</span> Python, Embedded Telemetry, Sensor Fusion, Autonomous Logic.
        </div>
      `
    },
    review: {
      title: "review-credibility-ai/ (2nd Place Hackathon)",
      body: `
        <h3 style="color:#39ff7a; margin-bottom:10px;">2nd Place Hackathon Winner</h3>
        <p style="margin-bottom:12px;"><strong>Organized by:</strong> Geethanjali College of Engineering &amp; Technology (April 2026)</p>
        <p style="margin-bottom:12px;">Created an AI-powered browser extension to evaluate the credibility of e-commerce products by analyzing customer feedback and identifying authentic vs. fraudulent product reviews in real time using NLP.</p>
        <div style="background:#030503; border:1px solid #143614; padding:12px; border-radius:4px; margin-top:12px;">
          <span style="color:#ffd24a; font-weight:700;">Tech Stack:</span> JavaScript, Python, Generative AI, Sentiment Analysis, Browser Extension API.
        </div>
      `
    },
    health: {
      title: "health-pulse-watch/ (Hacksavvy Finalist)",
      body: `
        <h3 style="color:#39ff7a; margin-bottom:10px;">Finalist - Hacksavvy 2k25</h3>
        <p style="margin-bottom:12px;"><strong>Organized by:</strong> Mahatma Gandhi Institute of Technology (March 2026)</p>
        <p style="margin-bottom:12px;">Designed and built a smart health monitoring smartwatch system that continuously tracks physiological vitals and sends biometric telemetry data to a companion digital app dashboard for instant diagnostic alerts.</p>
        <div style="background:#030503; border:1px solid #143614; padding:12px; border-radius:4px; margin-top:12px;">
          <span style="color:#ffd24a; font-weight:700;">Tech Stack:</span> Mechatronics, Sensors, IoT Telemetry, Data Visualization, App Interface.
        </div>
      `
    },
    agentic: {
      title: "agentic-data-pipeline/ (Production Suite)",
      body: `
        <h3 style="color:#39ff7a; margin-bottom:10px;">Agentic Data Analytics Workflow Engine</h3>
        <p style="margin-bottom:12px;">Developed as part of Masai x IIT Patna Minor Degree in Agentic AI (Nov 2025 - Dec 2025)</p>
        <p style="margin-bottom:12px;">Built an autonomous agent system with LangGraph and LangChain that ingests raw structured data, performs automated exploratory data analysis (EDA), identifies trends, and synthesizes executive decision reports without manual supervision.</p>
        <div style="background:#030503; border:1px solid #143614; padding:12px; border-radius:4px; margin-top:12px;">
          <span style="color:#ffd24a; font-weight:700;">Tech Stack:</span> LangGraph, LangChain, Python, Pandas, SQL, Prompt Engineering.
        </div>
      `
    }
  };

  window.openProjectModal = function(key) {
    const proj = projectDetails[key];
    if (proj) {
      pModalTitle.textContent = proj.title;
      pModalBody.innerHTML = proj.body;
      projectModal.classList.add('active');
      playBeep(650, 0.05);
    }
  };

  closeProjectModalBtn.addEventListener('click', () => {
    projectModal.classList.remove('active');
  });

  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) projectModal.classList.remove('active');
  });

  /* --------------------------------------------------------------------------
     6. RESUME DOWNLOAD SIMULATOR
     -------------------------------------------------------------------------- */
  window.downloadResume = function() {
    playBeep(880, 0.1);
    alert(`[DOWNLOADING CV.pdf]\nFile: M_SAI_SRI_BHARANI_RESUME.pdf\nCandidate: M. Sai Sri Bharani (b34326088@gmail.com)`);
  };
});
