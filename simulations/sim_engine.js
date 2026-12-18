/* ==========================================================================
   NetSphere Academy - Reusable SVG Topology & Packet Flow Simulation Engine
   ========================================================================== */
window.NetPortal = window.NetPortal || {};

(function (NP) {
  const PKT_COLORS = {
    eth: { fill: "#f59e0b", label: "Ethernet Frame" },
    ip: { fill: "#3b82f6", label: "IP Packet" },
    tcp: { fill: "#06b6d4", label: "TCP Segment" },
    udp: { fill: "#a855f7", label: "UDP Datagram" },
    dns: { fill: "#10b981", label: "DNS" },
    http: { fill: "#ec4899", label: "HTTP/TLS" },
    route: { fill: "#f97316", label: "Routing Update" },
    arp: { fill: "#eab308", label: "ARP" },
    icmp: { fill: "#14b8a6", label: "ICMP" }
  };

  function deviceIconSVG(type) {
    switch (type) {
      case "router":
        return `<circle cx="0" cy="0" r="21" fill="#1e3a8a" stroke="#60a5fa" stroke-width="2"/>
                <path d="M-10 0h20M0 -10v20M-7 -7l4 4M7 7l-4 -4M7 -7l-4 4M-7 7l4 -4" stroke="#93c5fd" stroke-width="1.8" stroke-linecap="round"/>`;
      case "switch":
        return `<rect x="-23" y="-15" width="46" height="30" rx="5" fill="#0f766e" stroke="#2dd4bf" stroke-width="2"/>
                <path d="M-14 -5h24M10 -8l4 3-4 3M14 5h-24M-10 2l-4 3 4 3" stroke="#ccfbf1" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
      case "firewall":
        return `<rect x="-21" y="-18" width="42" height="36" rx="5" fill="#7f1d1d" stroke="#fb7185" stroke-width="2"/>
                <path d="M-21 -6h42M-21 6h42M-7 -18v12M7 -6v12M-7 6v12" stroke="#fecdd3" stroke-width="1.4" opacity="0.8"/>`;
      case "server":
        return `<rect x="-18" y="-22" width="36" height="44" rx="5" fill="#312e81" stroke="#a78bfa" stroke-width="2"/>
                <rect x="-12" y="-14" width="24" height="6" rx="2" fill="#c4b5fd" opacity="0.7"/>
                <rect x="-12" y="-3" width="24" height="6" rx="2" fill="#c4b5fd" opacity="0.7"/>
                <circle cx="-8" cy="12" r="2.2" fill="#34d399"/>
                <circle cx="-1" cy="12" r="2.2" fill="#38bdf8"/>`;
      case "laptop":
      case "pc":
        return `<rect x="-20" y="-16" width="40" height="25" rx="3" fill="#1e293b" stroke="#38bdf8" stroke-width="2"/>
                <rect x="-15" y="-11" width="30" height="15" rx="1.5" fill="#0f172a"/>
                <path d="M-24 11h48l-4 6h-40z" fill="#475569"/>`;
      case "ap":
        return `<circle cx="0" cy="4" r="16" fill="#164e63" stroke="#22d3ee" stroke-width="2"/>
                <path d="M-8 -4a11 11 0 0 1 16 0M-13 -9a18 18 0 0 1 26 0" fill="none" stroke="#67e8f9" stroke-width="2" stroke-linecap="round"/>
                <circle cx="0" cy="6" r="3" fill="#22d3ee"/>`;
      case "cloud":
        return `<path d="M-22 10h42a10 10 0 0 0 2-19.8A14 14 0 0 0-5 -14a12 12 0 0 0-22 7A9 9 0 0 0-22 10z" fill="#1e1b4b" stroke="#818cf8" stroke-width="2"/>`;
      case "dns":
        return `<rect x="-20" y="-20" width="40" height="40" rx="8" fill="#064e3b" stroke="#34d399" stroke-width="2"/>
                <text x="0" y="5" text-anchor="middle" fill="#a7f3d0" font-size="12" font-weight="800" font-family="monospace">DNS</text>`;
      case "lb":
        return `<polygon points="0,-21 22,0 0,21 -22,0" fill="#4c1d95" stroke="#c084fc" stroke-width="2"/>
                <path d="M-10 0h20M4 -5l6 5-6 5" fill="none" stroke="#ede9fe" stroke-width="2" stroke-linecap="round"/>`;
      default:
        return `<circle cx="0" cy="0" r="18" fill="#1e293b" stroke="#94a3b8" stroke-width="2"/>`;
    }
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  /**
   * Builds an interactive step-by-step packet flow simulator inside `container`.
   * config: {
   *   id, title, subtitle, width, height,
   *   nodes: [{ id, x, y, type, label, sublabel, info }],
   *   links: [{ from, to, label, dashed, color }],
   *   steps: [{ title, packetType, packetLabel, from, to, detail, headers, nodeStates }]
   * }
   */
  function createFlowSimulator(container, config) {
    const W = config.width || 860;
    const H = config.height || 320;
    let stepIndex = 0;
    let playing = false;
    let singleStepping = false;
    let speed = 1;
    let rafId = null;
    let selectedNodeId = config.nodes[0] ? config.nodes[0].id : null;
    let userPinnedNode = false;
    let packetProgress = 0;
    let lastTimestamp = null;

    const nodeMap = {};
    config.nodes.forEach((n) => { nodeMap[n.id] = n; });

    // Build adjacency list from links for accurate multi-hop pathing
    const adj = {};
    config.nodes.forEach((n) => { adj[n.id] = []; });
    config.links.forEach((lk) => {
      if (adj[lk.from]) adj[lk.from].push(lk.to);
      if (adj[lk.to]) adj[lk.to].push(lk.from);
    });

    function getStepPath(step) {
      if (!step) return [];
      if (Array.isArray(step.path) && step.path.length) return step.path;
      if (!step.from || !step.to) return [];
      if (step.from === step.to) return [step.from];
      const queue = [[step.from]];
      const visited = new Set([step.from]);
      while (queue.length) {
        const path = queue.shift();
        const cur = path[path.length - 1];
        if (cur === step.to) return path;
        for (const nxt of (adj[cur] || [])) {
          if (!visited.has(nxt)) {
            visited.add(nxt);
            queue.push([...path, nxt]);
          }
        }
      }
      return [step.from, step.to];
    }

    function isEdgeInPath(aId, bId, path) {
      for (let i = 0; i < path.length - 1; i++) {
        if ((path[i] === aId && path[i + 1] === bId) || (path[i] === bId && path[i + 1] === aId)) {
          return true;
        }
      }
      return false;
    }

    container.innerHTML = `
      <div class="sim-card" id="sim-${config.id}">
        <div class="sim-header">
          <div class="sim-title-wrap">
            <h3><span class="pkt-badge pkt-ip">LIVE LAB</span> ${escapeHtml(config.title)}</h3>
            <p>${escapeHtml(config.subtitle || "")}</p>
          </div>
          <div class="sim-controls">
            <button class="sim-btn primary" data-act="play">Play</button>
            <button class="sim-btn" data-act="pause" disabled>Pause</button>
            <button class="sim-btn" data-act="prev">&lt; Step</button>
            <button class="sim-btn" data-act="next">Step &gt;</button>
            <button class="sim-btn" data-act="reset">Reset</button>
            <select class="sim-select" data-act="speed" title="Playback Speed">
              <option value="0.6">0.5x</option>
              <option value="1" selected>1x</option>
              <option value="1.8">2x</option>
            </select>
          </div>
        </div>
        <div class="sim-stage">
          <svg class="sim-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${escapeHtml(config.title)}">
            <g class="links-layer"></g>
            <g class="nodes-layer"></g>
            <g class="packet-layer"></g>
          </svg>
        </div>
        <div class="sim-footer">
          <div class="sim-narration"></div>
          <div class="sim-inspector"></div>
        </div>
      </div>
    `;

    const card = container.querySelector(".sim-card");
    const svg = card.querySelector(".sim-svg");
    const linksLayer = svg.querySelector(".links-layer");
    const nodesLayer = svg.querySelector(".nodes-layer");
    const packetLayer = svg.querySelector(".packet-layer");
    const narrationEl = card.querySelector(".sim-narration");
    const inspectorEl = card.querySelector(".sim-inspector");

    const btnPlay = card.querySelector('[data-act="play"]');
    const btnPause = card.querySelector('[data-act="pause"]');
    const btnPrev = card.querySelector('[data-act="prev"]');
    const btnNext = card.querySelector('[data-act="next"]');
    const btnReset = card.querySelector('[data-act="reset"]');
    const selSpeed = card.querySelector('[data-act="speed"]');

    function renderTopology() {
      const curStep = config.steps[stepIndex];
      const activePath = getStepPath(curStep);
      linksLayer.innerHTML = config.links.map((lk) => {
        const a = nodeMap[lk.from];
        const b = nodeMap[lk.to];
        if (!a || !b) return "";
        const isActive = isEdgeInPath(lk.from, lk.to, activePath);
        const mx = (a.x + b.x) / 2;
        const my = (a.y + b.y) / 2 - 8;
        const stroke = isActive ? "#22d3ee" : (lk.color || "#475569");
        const width = isActive ? 3.2 : 2;
        const dash = lk.dashed ? 'stroke-dasharray="6 5"' : "";
        return `
          <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${stroke}" stroke-width="${width}" ${dash} opacity="${isActive ? 1 : 0.7}"/>
          ${lk.label ? `<text x="${mx}" y="${my}" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">${escapeHtml(lk.label)}</text>` : ""}
        `;
      }).join("");

      nodesLayer.innerHTML = config.nodes.map((n) => {
        const isSelected = n.id === selectedNodeId;
        const isEndpoint = curStep && (curStep.from === n.id || curStep.to === n.id);
        return `
          <g class="sim-node ${isSelected ? "selected" : ""}" data-node="${n.id}" transform="translate(${n.x},${n.y})">
            ${isEndpoint ? `<circle r="30" fill="none" stroke="#22d3ee" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.75"/>` : ""}
            ${deviceIconSVG(n.type)}
            <text y="36" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">${escapeHtml(n.label)}</text>
            ${n.sublabel ? `<text y="50" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">${escapeHtml(n.sublabel)}</text>` : ""}
          </g>
        `;
      }).join("");

      nodesLayer.querySelectorAll(".sim-node").forEach((el) => {
        el.addEventListener("click", () => {
          selectedNodeId = el.getAttribute("data-node");
          userPinnedNode = true;
          renderTopology();
          renderInspector();
        });
      });
    }

    function renderPacket(progress) {
      const s = config.steps[stepIndex];
      if (!s) { packetLayer.innerHTML = ""; return; }
      const path = getStepPath(s);
      if (!path.length) { packetLayer.innerHTML = ""; return; }

      const t = Math.max(0, Math.min(1, progress));
      let x = 0;
      let y = 0;
      if (path.length === 1) {
        const n = nodeMap[path[0]];
        if (!n) { packetLayer.innerHTML = ""; return; }
        x = n.x;
        y = n.y - 26 - Math.sin(t * Math.PI) * 8;
      } else {
        const segCount = path.length - 1;
        const scaled = t * segCount;
        const segIdx = Math.min(segCount - 1, Math.floor(scaled));
        const localT = scaled - segIdx;
        const a = nodeMap[path[segIdx]];
        const b = nodeMap[path[segIdx + 1]];
        if (!a || !b) { packetLayer.innerHTML = ""; return; }
        x = a.x + (b.x - a.x) * localT;
        y = a.y + (b.y - a.y) * localT;
      }
      const pktStyle = PKT_COLORS[s.packetType] || PKT_COLORS.ip;
      const lbl = s.packetLabel || pktStyle.label;
      const w = Math.max(66, lbl.length * 7.2 + 18);

      packetLayer.innerHTML = `
        <g transform="translate(${x}, ${y})">
          <rect x="${-w / 2}" y="-14" width="${w}" height="26" rx="13" fill="${pktStyle.fill}" stroke="#ffffff" stroke-width="1.6"/>
          <text x="0" y="3" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" font-family="monospace">${escapeHtml(lbl)}</text>
        </g>
      `;
    }

    function renderNarration() {
      const s = config.steps[stepIndex];
      const pktStyle = PKT_COLORS[s.packetType] || PKT_COLORS.ip;
      const headersHtml = s.headers ? `
        <div style="margin-top:8px;display:flex;flex-wrap:wrap;gap:6px;">
          ${Object.entries(s.headers).map(([k, v]) => `<span class="pill"><strong>${escapeHtml(k)}:</strong> <code>${escapeHtml(v)}</code></span>`).join("")}
        </div>` : "";
      narrationEl.innerHTML = `
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:4px;">
          <span class="sim-step-badge">Step ${stepIndex + 1} / ${config.steps.length}</span>
          <span class="pkt-badge pkt-${s.packetType || "ip"}">${escapeHtml(pktStyle.label)}</span>
        </div>
        <div style="font-weight:700;font-size:0.96rem;margin-bottom:4px;">${escapeHtml(s.title)}</div>
        <div style="font-size:0.86rem;color:var(--text-secondary);">${escapeHtml(s.detail)}</div>
        ${headersHtml}
      `;
    }

    function renderInspector() {
      const n = nodeMap[selectedNodeId];
      if (!n) { inspectorEl.innerHTML = "<div style='color:var(--text-muted)'>Click any device in the diagram to inspect its configuration and state.</div>"; return; }
      const s = config.steps[stepIndex];
      const dynamicState = s && s.nodeStates && s.nodeStates[n.id] ? s.nodeStates[n.id] : null;
      inspectorEl.innerHTML = `
        <div style="font-size:0.73rem;text-transform:uppercase;letter-spacing:0.06em;color:var(--cyan-400);font-weight:700;margin-bottom:4px;">Device Inspector (Click any node)</div>
        <div style="font-weight:700;font-size:0.95rem;">${escapeHtml(n.label)} <span style="font-weight:400;color:var(--text-muted)">(${escapeHtml(n.type.toUpperCase())})</span></div>
        ${n.sublabel ? `<div style="font-family:monospace;font-size:0.78rem;color:var(--cyan-400);margin-bottom:6px;">${escapeHtml(n.sublabel)}</div>` : ""}
        <div style="font-size:0.83rem;color:var(--text-secondary);margin-bottom:6px;">${escapeHtml(n.info || "Network node participating in packet forwarding.")}</div>
        ${dynamicState ? `<div class="cli-box" style="padding:8px 10px;font-size:0.76rem;">${escapeHtml(dynamicState)}</div>` : ""}
      `;
    }

    function updateAll(prog) {
      const s = config.steps[stepIndex];
      if (!userPinnedNode && s) {
        selectedNodeId = prog >= 0.85 ? (s.to || s.from) : (s.from || s.to);
      }
      renderTopology();
      renderPacket(prog);
      renderNarration();
      renderInspector();
      btnPrev.disabled = stepIndex === 0;
      btnNext.disabled = stepIndex === config.steps.length - 1;
    }

    function stopPlayback() {
      playing = false;
      singleStepping = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
      btnPlay.disabled = false;
      btnPause.disabled = true;
    }

    function tick(ts) {
      if (!playing && !singleStepping) return;
      if (!lastTimestamp) lastTimestamp = ts;
      const dt = (ts - lastTimestamp) / 1000;
      lastTimestamp = ts;
      const prevProg = packetProgress;
      packetProgress += dt * (singleStepping ? 0.85 : 0.32) * speed;

      // Dynamically switch inspector to destination node as packet arrives
      if (!userPinnedNode && prevProg < 0.85 && packetProgress >= 0.85) {
        const s = config.steps[stepIndex];
        if (s && s.to && selectedNodeId !== s.to) {
          selectedNodeId = s.to;
          renderTopology();
          renderInspector();
        }
      }

      if (packetProgress >= 1) {
        if (singleStepping) {
          packetProgress = 1;
          singleStepping = false;
          updateAll(1);
          return;
        }
        if (stepIndex < config.steps.length - 1) {
          stepIndex++;
          packetProgress = 0;
          updateAll(0);
        } else {
          packetProgress = 1;
          updateAll(1);
          stopPlayback();
          return;
        }
      } else {
        renderPacket(packetProgress);
      }
      rafId = requestAnimationFrame(tick);
    }

    function animateSingleStep() {
      stopPlayback();
      singleStepping = true;
      packetProgress = 0;
      lastTimestamp = null;
      updateAll(0);
      rafId = requestAnimationFrame(tick);
    }

    btnPlay.addEventListener("click", () => {
      if (playing) return;
      if (stepIndex === config.steps.length - 1 && packetProgress >= 0.99) {
        stepIndex = 0;
        packetProgress = 0;
      }
      singleStepping = false;
      playing = true;
      lastTimestamp = null;
      btnPlay.disabled = true;
      btnPause.disabled = false;
      updateAll(packetProgress);
      rafId = requestAnimationFrame(tick);
    });

    btnPause.addEventListener("click", stopPlayback);

    btnPrev.addEventListener("click", () => {
      if (stepIndex > 0) stepIndex--;
      animateSingleStep();
    });

    btnNext.addEventListener("click", () => {
      if (stepIndex < config.steps.length - 1) stepIndex++;
      animateSingleStep();
    });

    btnReset.addEventListener("click", () => {
      stopPlayback();
      userPinnedNode = false;
      stepIndex = 0;
      packetProgress = 0;
      updateAll(0);
    });

    selSpeed.addEventListener("change", (e) => {
      speed = parseFloat(e.target.value) || 1;
    });

    updateAll(0);

    return {
      destroy: stopPlayback
    };
  }

  NP.SimEngine = {
    PKT_COLORS,
    deviceIconSVG,
    escapeHtml,
    createFlowSimulator
  };
})(window.NetPortal);
