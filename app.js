/* ==========================================================================
   TIMES ASPIRE — "THE VISIONARY MATRIX" HIGH-PERFORMANCE INTERACTIVE SCRIPT
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  
  // ---------------------------------------------------------
  // 1. HIGH-PERFORMANCE INTERACTIVE 3D STARFIELD CANVAS
  // ---------------------------------------------------------
  const canvas = document.getElementById('starfieldCanvas');
  const ctx = canvas.getContext('2d');
  
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;
  
  // Particle Node Structuring
  const particleCount = Math.min(100, Math.floor((width * height) / 13000));
  const particles = [];
  
  // Mouse coordinates mapped with defaults
  let mouse = { x: width / 2, y: height / 2, tx: width / 2, ty: height / 2, active: false };
  
  class Particle {
    constructor() {
      this.reset();
    }
    
    reset() {
      // 3D Space coordinates
      this.x = (Math.random() - 0.5) * width * 1.6;
      this.y = (Math.random() - 0.5) * height * 1.6;
      this.z = Math.random() * 800 + 200; // Z-depth vector
      
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.vz = -0.5 - Math.random() * 0.5; // Constant move forward
      
      this.radius = Math.random() * 1.8 + 0.8;
      // Assign glowing primary theme hues
      const colors = ['180, 100%, 50%', '270, 100%, 60%', '45, 100%, 55%'];
      this.color = colors[Math.floor(Math.random() * colors.length)];
    }
    
    update() {
      // Apply linear velocity vectors
      this.x += this.vx;
      this.y += this.vy;
      this.z += this.vz;
      
      // Perturb coordinates slightly based on interactive mouse position
      if (mouse.active) {
        const dx = (this.x / this.z) * 500 + width / 2 - mouse.x;
        const dy = (this.y / this.z) * 500 + height / 2 - mouse.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 180) {
          const force = (180 - distance) * 0.04;
          this.x += (dx / distance) * force;
          this.y += (dy / distance) * force;
        }
      }
      
      // Loop depth cycle if particle moves beyond threshold
      if (this.z <= 10) {
        this.reset();
        this.z = 1000;
      }
    }
    
    draw() {
      // Perspective projection division
      const scale = 400 / this.z;
      const px = this.x * scale + width / 2;
      const py = this.y * scale + height / 2;
      
      if (px >= 0 && px <= width && py >= 0 && py <= height) {
        const alpha = Math.min(1, (1000 - this.z) / 400) * 0.75;
        
        ctx.beginPath();
        ctx.arc(px, py, this.radius * scale, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${this.color}, ${alpha})`;
        ctx.shadowBlur = 8 * scale;
        ctx.shadowColor = `hsl(${this.color})`;
        ctx.fill();
        ctx.shadowBlur = 0; // Reset shadow glow vector
      }
    }
  }
  
  // Initial Particle Pool creation
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
  
  // Interactive network link drawing
  function drawLinks() {
    for (let i = 0; i < particles.length; i++) {
      const p1 = particles[i];
      const scale1 = 400 / p1.z;
      const px1 = p1.x * scale1 + width / 2;
      const py1 = p1.y * scale1 + height / 2;
      
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        // Only link particles residing in identical Z-zones to retain depth perception
        if (Math.abs(p1.z - p2.z) < 180) {
          const scale2 = 400 / p2.z;
          const px2 = p2.x * scale2 + width / 2;
          const py2 = p2.y * scale2 + height / 2;
          
          const dx = px1 - px2;
          const dy = py1 - py2;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          // Connect if visual threshold is met
          if (dist < 130) {
            const alpha = (1 - dist / 130) * Math.min(p1.z, p2.z) / 1000 * 0.18;
            ctx.beginPath();
            ctx.moveTo(px1, py1);
            ctx.lineTo(px2, py2);
            ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
            ctx.lineWidth = 0.5 * scale1;
            ctx.stroke();
          }
        }
      }
    }
  }
  
  // Animation Loop Core
  function animate() {
    ctx.clearRect(0, 0, width, height);
    
    // Smoothly interpolate mouse vectors
    mouse.x += (mouse.tx - mouse.x) * 0.08;
    mouse.y += (mouse.ty - mouse.y) * 0.08;
    
    particles.forEach(p => {
      p.update();
      p.draw();
    });
    
    drawLinks();
    requestAnimationFrame(animate);
  }
  
  animate();
  
  // Track system events
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
  
  window.addEventListener('mousemove', (e) => {
    mouse.tx = e.clientX;
    mouse.ty = e.clientY;
    mouse.active = true;
  });
  
  window.addEventListener('mouseleave', () => {
    mouse.active = false;
  });
  // ---------------------------------------------------------
  // 2. MAGNETIC DUAL-RING INTERACTIVE CUSTOM CURSOR
  // ---------------------------------------------------------
  const cursorOuter = document.getElementById('customCursor');
  const cursorInner = document.getElementById('customCursorDot');
  const hasFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // Native touch interaction is more accurate and accessible on phones/tablets.
  if (hasFinePointer && cursorOuter && cursorInner) {
    let cursorX = 0, cursorY = 0;
    let targetX = 0, targetY = 0;

    window.addEventListener('mousemove', (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      cursorInner.style.left = `${targetX}px`;
      cursorInner.style.top = `${targetY}px`;
    }, { passive: true });

    function renderCursorLerp() {
      cursorX += (targetX - cursorX) * 0.15;
      cursorY += (targetY - cursorY) * 0.15;
      cursorOuter.style.left = `${cursorX}px`;
      cursorOuter.style.top = `${cursorY}px`;
      requestAnimationFrame(renderCursorLerp);
    }
    renderCursorLerp();

    const interactiveElements = document.querySelectorAll('a, button, .cursor-magnet');
    interactiveElements.forEach(el => {
      el.addEventListener('mouseenter', () => cursorOuter.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => cursorOuter.classList.remove('cursor-hover'));
    });
  } else {
    if (cursorOuter) cursorOuter.style.display = 'none';
    if (cursorInner) cursorInner.style.display = 'none';
  }
  // ---------------------------------------------------------
  const cursorOuter = document.getElementById('customCursor');
  const cursorInner = document.getElementById('customCursorDot');
  
  let cursorX = 0, cursorY = 0; // True cursor positions
  let targetX = 0, targetY = 0; // Targets
  
  // Lerp tracking for springy lag effect
  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    
    // Instant dot movement
    cursorInner.style.left = `${targetX}px`;
    cursorInner.style.top = `${targetY}px`;
  });
  
  function renderCursorLerp() {
    // Lerp formulation: Position += (Target - Position) * speed
    cursorX += (targetX - cursorX) * 0.15;
    cursorY += (targetY - cursorY) * 0.15;
    
    cursorOuter.style.left = `${cursorX}px`;
    cursorOuter.style.top = `${cursorY}px`;
    
    requestAnimationFrame(renderCursorLerp);
  }
  
  renderCursorLerp();
  
  // Interactive hovering events
  const interactiveElements = document.querySelectorAll('a, button, .chat-opt-btn, input, select');
  
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursorOuter.classList.add('cursor-hovered');
      
      if (el.tagName === 'INPUT' || el.tagName === 'SELECT') {
        cursorOuter.classList.add('cursor-text-focus');
      }
    });
    
    el.addEventListener('mouseleave', () => {
      cursorOuter.classList.remove('cursor-hovered');
      cursorOuter.classList.remove('cursor-text-focus');
      cursorOuter.classList.remove('cursor-magnetic-focus');
      cursorOuter.style.transform = 'translate(-50%, -50%)';
    });
  });
  
  // Magnetic Snapping Effect for designated elements
  const magneticItems = document.querySelectorAll('.cursor-magnet');
  
  magneticItems.forEach(item => {
    item.addEventListener('mousemove', (e) => {
      const rect = item.getBoundingClientRect();
      const itemCenterX = rect.left + rect.width / 2;
      const itemCenterY = rect.top + rect.height / 2;
      
      // Pull target coordinate towards center of the item (snapping)
      targetX = itemCenterX + (e.clientX - itemCenterX) * 0.35;
      targetY = itemCenterY + (e.clientY - itemCenterY) * 0.35;
      
      // Give the item element itself a physical magnetic translation
      item.style.transform = `translate(${(e.clientX - itemCenterX) * 0.2}px, ${(e.clientY - itemCenterY) * 0.2}px)`;
      
      cursorOuter.classList.add('cursor-magnetic-focus');
    });
    
    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
      cursorOuter.classList.remove('cursor-magnetic-focus');
    });
  });
  // ---------------------------------------------------------
  // 3. PHYSICAL 3D MOUSE CARD TILTS
  // ---------------------------------------------------------
  const tiltCards = document.querySelectorAll('.cursor-tilt');
  
  tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // Mouse coordinate relative to card
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      // Max tilt angle parameters
      const maxRotateX = 12;
      const maxRotateY = -12;
      
      const rotateX = ((y - centerY) / centerY) * maxRotateX;
      const rotateY = ((x - centerX) / centerX) * maxRotateY;
      
      // Update variables utilized by CSS rule transform
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      // Soft reset transition
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      card.style.transition = 'transform 0.5s ease';
    });
    
    card.addEventListener('mouseenter', () => {
      card.style.transition = 'none'; // Lock active frame rate
    });
  });
  // ---------------------------------------------------------
  // 4. "A.S.P.I.R.E." CHATBOT DIALOGUE ENGINE
  // ---------------------------------------------------------
  const chatbotWrapper = document.querySelector('.chatbot-wrapper');
  const chatbotTrigger = document.getElementById('chatbotTrigger');
  const chatConsole = document.getElementById('chatConsole');
  const chatBody = document.getElementById('chatBody');
  const chatInput = document.getElementById('chatInput');
  const chatSendBtn = document.getElementById('chatSendBtn');
  const chatOptionBtns = document.querySelectorAll('.chat-opt-btn');
  
  // Toggle chatbot state
  chatbotTrigger.addEventListener('click', () => {
    chatbotWrapper.classList.toggle('chatbot-open');
    chatConsole.style.transition = 'all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
  });
  
  // Bot dialogue response tree database
  const flowDatabase = {
    register: {
      botText: "🎟️ **Summit Registration Process**\n\nYou can claim your summit pass instantly by completing the **Claim Your Place** form on this landing page.\n\n*   **Categories**: Nominee, Delegate Attendee, Sponsor, and Media.\n*   **Date**: November 18, 2026\n*   **Location**: BSE International Convention Hall, Mumbai.\n\nWould you like me to scroll you down to the official registration terminal?",
      options: [
        { text: "Yes, Scroll to Terminal", action: "scrollToReg" },
        { text: "View Speaker Roster", action: "triggerSpeaker" }
      ]
    },
    nominate: {
      botText: "🏆 **Leadership Awards Nomination**\n\nThe National Leadership Awards honor true pioneers of enterprise and governance.\n\n*   **Criteria**: Demonstrated innovation, positive societal capital, and ESG metrics.\n*   **Sectors**: Tech Disruption, Sustainability, Emerging Founders, and Female Entrepreneurship.\n\nWould you like to initiate the formal nomination process now?",
      options: [
        { text: "Open Nomination Form", action: "scrollToReg" },
        { text: "Back to Core Menu", action: "resetMenu" }
      ]
    },
    speakers: {
      botText: "🎙️ **Keynote Roster Highlights**\n\nOur speaker chamber features top sovereign ministers, AI researchers, and Series C venture partners:\n\n*   **Dr. Vivek Trivedi** — Nation Building Paradigms\n*   **Fiza Bi Ameen** — Summit Convener & Enterprise Architect\n*   **Zaheer Samnani** — Disruptive Investment Clusters\n\nWould you like to reserve your seating in the Main Grand Ballroom?",
      options: [
        { text: "Attend Conclave", action: "scrollToReg" },
        { text: "Main Menu", action: "resetMenu" }
      ]
    }
  };
  
  // Action triggers
  function executeFlowAction(action) {
    if (action === "scrollToReg") {
      chatbotWrapper.classList.remove('chatbot-open');
      const regSection = document.getElementById('register');
      regSection.scrollIntoView({ behavior: 'smooth' });
    } else if (action === "triggerSpeaker") {
      triggerBotResponse(flowDatabase.speakers.botText, flowDatabase.speakers.options);
    } else if (action === "resetMenu") {
      triggerBotResponse("How can A.S.P.I.R.E. assist your summit integration further?", [
        { text: "🎟️ Secure a Summit Pass", flow: "register" },
        { text: "🏆 Submit Award Nomination", flow: "nominate" },
        { text: "🎙️ View Keynote Speakers", flow: "speakers" }
      ]);
    }
  }
  
  // Custom chatbot response routine with dynamic typing indicators
  function triggerBotResponse(markdownText, options = []) {
    // Show typing state
    const typeIndicator = document.createElement('div');
    typeIndicator.className = 'chat-message bot-message typing-indicator-container';
    typeIndicator.innerHTML = `
      <div class="typing-indicator">
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
      </div>
    `;
    chatBody.appendChild(typeIndicator);
    chatBody.scrollTop = chatBody.scrollHeight;
    
    // Auto-scroll logic
    setTimeout(() => {
      chatBody.removeChild(typeIndicator);
      
      const botMsg = document.createElement('div');
      botMsg.className = 'chat-message bot-message';
      
      // Basic markdown processor
      let parsed = markdownText
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/\n/g, '<br>');
      
      botMsg.innerHTML = `<p>${parsed}</p>`;
      chatBody.appendChild(botMsg);
      
      // Update options console
      const optionsBox = document.getElementById('chatOptions');
      optionsBox.innerHTML = '';
      
      options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'chat-opt-btn cursor-magnet';
        btn.textContent = opt.text;
        
        btn.addEventListener('click', () => {
          appendUserMessage(opt.text);
          if (opt.flow) {
            triggerBotResponse(flowDatabase[opt.flow].botText, flowDatabase[opt.flow].options);
          } else if (opt.action) {
            executeFlowAction(opt.action);
          }
        });
        optionsBox.appendChild(btn);
      });
      
      chatBody.scrollTop = chatBody.scrollHeight;
    }, 1200);
  }
  
  // User messages appending routines
  function appendUserMessage(text) {
    const userMsg = document.createElement('div');
    userMsg.className = 'chat-message user-message';
    userMsg.textContent = text;
    chatBody.appendChild(userMsg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }
  
  // Setup quick select triggers
  chatOptionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const flow = btn.getAttribute('data-flow');
      appendUserMessage(btn.textContent);
      triggerBotResponse(flowDatabase[flow].botText, flowDatabase[flow].options);
    });
  });
  
  // Handle text input sends
  function handleSendMessage() {
    const text = chatInput.value.trim();
    if (!text) return;
    
    appendUserMessage(text);
    chatInput.value = '';
    
    // AI Keyword analyzer mapping
    const lowercase = text.toLowerCase();
    if (lowercase.includes('ticket') || lowercase.includes('pass') || lowercase.includes('register') || lowercase.includes('price')) {
      triggerBotResponse(flowDatabase.register.botText, flowDatabase.register.options);
    } else if (lowercase.includes('award') || lowercase.includes('nominate') || lowercase.includes('excellence')) {
      triggerBotResponse(flowDatabase.nominate.botText, flowDatabase.nominate.options);
    } else if (lowercase.includes('speaker') || lowercase.includes('keynote') || lowercase.includes('talk')) {
      triggerBotResponse(flowDatabase.speakers.botText, flowDatabase.speakers.options);
    } else {
      triggerBotResponse("My computational database has scanned your query. It matches our **Summit Registration Protocols**. Would you like to attend the conclave?", [
        { text: "🎟️ Attend Summit", flow: "register" },
        { text: "Return to Core Menu", action: "resetMenu" }
      ]);
    }
  }
  
  chatSendBtn.addEventListener('click', handleSendMessage);
  
  chatInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  });
});