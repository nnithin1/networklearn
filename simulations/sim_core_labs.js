/* ==========================================================================
   NetSphere Academy - Complete Suite of Interactive Networking Simulators
   ========================================================================== */
window.NetPortal = window.NetPortal || {};

(function (NP) {
  const { createFlowSimulator, escapeHtml } = NP.SimEngine;

  // --------------------------------------------------------------------------
  // 1. OSI Model Interactive Explorer + Encapsulation/Decapsulation Animator
  // --------------------------------------------------------------------------
  function renderOsiSimulator(container) {
    const layers = [
      {
        num: 7, name: "Application", tcpip: "Application", pdu: "Data", color: "#ec4899",
        protocols: "HTTP/HTTPS, DNS, DHCP, SMTP, SSH, FTP, SNMP",
        devices: "Application Gateways, L7 Firewalls, Load Balancers",
        what: "Provides network services directly to user applications (browsers, email clients, APIs).",
        why: "Separates application logic from transport and physical media so apps work over Wi-Fi, Ethernet, or 5G identically.",
        header: "HTTP GET /index.html | Host: example.com",
        troubleshoot: "Check DNS resolution, TLS certificate validity, HTTP 4xx/5xx codes, or application service status."
      },
      {
        num: 6, name: "Presentation", tcpip: "Application", pdu: "Data", color: "#d946ef",
        protocols: "TLS/SSL, JSON, XML, UTF-8, JPEG, Gzip",
        devices: "End Hosts, TLS Termination Proxies",
        what: "Handles data encoding, compression, and encryption/decryption (e.g., TLS record layer).",
        why: "Ensures sender and receiver agree on data representation (character sets, endianness, encryption).",
        header: "TLS 1.3 Ciphertext + Auth Tag",
        troubleshoot: "Cipher suite mismatch, expired SSL/TLS certs, or character encoding/compression errors."
      },
      {
        num: 5, name: "Session", tcpip: "Application", pdu: "Data", color: "#a855f7",
        protocols: "NetBIOS, RPC, SIP, SMB Sessions, OAuth tokens",
        devices: "End Hosts, Session Border Controllers",
        what: "Establishes, manages, checkpoints, and terminates logical dialogues between applications.",
        why: "Allows long-lived workflows to resume or stay synchronized across multiple requests.",
        header: "Session ID / RPC Call Context",
        troubleshoot: "Session timeouts, keepalive drops, or stale state after failover."
      },
      {
        num: 4, name: "Transport", tcpip: "Transport", pdu: "Segment (TCP) / Datagram (UDP)", color: "#06b6d4",
        protocols: "TCP, UDP, QUIC, SCTP",
        devices: "Stateful Firewalls, Load Balancers, Host OS Kernel",
        what: "Provides process-to-process delivery via port numbers, plus reliability & flow control (TCP) or low-overhead speed (UDP).",
        why: "Multiple apps share one IP address; ports (e.g., 443, 53) multiplex traffic to the right process.",
        header: "Src Port: 54210 | Dst Port: 443 | Seq / Ack | Flags | Window",
        troubleshoot: "Blocked ports on firewall, TCP SYN timeouts, RST resets, or window zero/congestion drops."
      },
      {
        num: 3, name: "Network", tcpip: "Internet", pdu: "Packet", color: "#3b82f6",
        protocols: "IPv4, IPv6, ICMP, OSPF, BGP, IPSec",
        devices: "Routers, Layer 3 Switches, Firewalls",
        what: "Provides logical addressing (IP) and end-to-end path selection (routing) across interconnected networks.",
        why: "MAC addresses only work on one local LAN; IP addresses route packets globally across millions of networks.",
        header: "Src IP: 192.168.1.50 | Dst IP: 93.184.216.34 | TTL: 64 | Proto: 6",
        troubleshoot: "Wrong subnet mask, missing default gateway, routing loops, TTL exceeded, or ACL block."
      },
      {
        num: 2, name: "Data Link", tcpip: "Network Access", pdu: "Frame", color: "#f59e0b",
        protocols: "Ethernet (802.3), Wi-Fi (802.11), ARP, 802.1Q VLAN, PPP",
        devices: "Switches, Bridges, NICs, Wireless Access Points",
        what: "Delivers frames hop-by-hop across the local physical link using hardware MAC addresses and FCS error checking.",
        why: "Each physical hop (PC -> Switch -> Router) needs local link framing and collision/medium access control.",
        header: "Dst MAC: 00:1A:2B:3C:4D:5E | Src MAC: AA:BB:CC:11:22:33 | Type: 0x0800 | FCS",
        troubleshoot: "Duplex mismatch, VLAN mismatch, bad MAC table entry, CRC/FCS frame errors, or ARP failure."
      },
      {
        num: 1, name: "Physical", tcpip: "Network Access", pdu: "Bits", color: "#10b981",
        protocols: "1000BASE-T, 10GBASE-SR Fiber, RF 802.11ax, Cat6a",
        devices: "Cables, SFP Transceivers, Hubs, Repeaters, Patch Panels",
        what: "Converts binary 1s and 0s into electrical voltages, optical light pulses, or radio waves.",
        why: "Ultimately all digital data must cross a real physical medium to move between devices.",
        header: "10110010 11010101 ... (Voltage / Light / RF Signals)",
        troubleshoot: "Unplugged cable, damaged fiber, dirty SFP optic, EMI interference, or weak Wi-Fi RSSI."
      }
    ];

    let selectedLayer = 7;
    // 0..6 sender down, 7 link, 8..14 receiver up
    let animStep = 0;
    let timer = null;
    let speedMs = 1800;

    function getAnimPhase(step) {
      if (step <= 6) {
        const l = layers[step];
        return { side: "Sender (Encapsulation)", layerNum: l.num, desc: `Sender Layer ${l.num} (${l.name}): ${step === 0 ? "Generates application data" : `Wraps payload with Layer ${l.num} ${l.pdu} header`}. PDU = ${l.pdu}.` };
      }
      if (step === 7) {
        return { side: "Physical Medium", layerNum: 1, desc: "Bits travel across Cat6a copper / fiber-optic cable / Wi-Fi RF spectrum to the destination." };
      }
      const rIdx = 6 - (step - 8);
      const l = layers[rIdx];
      return { side: "Receiver (Decapsulation)", layerNum: l.num, desc: `Receiver Layer ${l.num} (${l.name}): Strips and processes Layer ${l.num} header, passing ${l.pdu} up to Layer ${Math.min(7, l.num + 1)}.` };
    }

    function draw() {
      const phase = getAnimPhase(animStep);
      const activeL = layers.find((x) => x.num === selectedLayer);

      // Build encapsulation stack pills up to current layer
      const encapDepth = animStep <= 6 ? animStep : (animStep === 7 ? 6 : 6 - (animStep - 8));
      const badges = [];
      if (encapDepth >= 6) badges.push(`<span class="pkt-badge pkt-eth">L2 Eth Header</span>`);
      if (encapDepth >= 4) badges.push(`<span class="pkt-badge pkt-ip">L3 IP Header</span>`);
      if (encapDepth >= 3) badges.push(`<span class="pkt-badge pkt-tcp">L4 TCP Header</span>`);
      if (encapDepth >= 1) badges.push(`<span class="pkt-badge pkt-http">L5-L7 App Data + TLS</span>`);
      if (encapDepth >= 5) badges.push(`<span class="pkt-badge pkt-eth">L2 FCS Trailer</span>`);

      container.innerHTML = `
        <div class="sim-card">
          <div class="sim-header">
            <div class="sim-title-wrap">
              <h3><span class="pkt-badge pkt-tcp">INTERACTIVE</span> OSI 7-Layer &amp; Encapsulation Simulator</h3>
              <p>Click any layer to inspect protocols &amp; headers, or Play encapsulation/decapsulation from Sender to Receiver.</p>
            </div>
            <div class="sim-controls">
              <button class="sim-btn primary" id="osi-play">${timer ? "Pause" : "Play"}</button>
              <button class="sim-btn" id="osi-prev">Prev Step</button>
              <button class="sim-btn" id="osi-next">Next Step</button>
              <button class="sim-btn" id="osi-reset">Reset</button>
              <select class="sim-select" id="osi-speed">
                <option value="2800" ${speedMs === 2800 ? "selected" : ""}>0.5x</option>
                <option value="1800" ${speedMs === 1800 ? "selected" : ""}>1x</option>
                <option value="900" ${speedMs === 900 ? "selected" : ""}>2x</option>
              </select>
            </div>
          </div>

          <div class="sim-custom-body">
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px;align-items:start;">
              <!-- Sender Stack -->
              <div>
                <div style="font-size:0.76rem;font-weight:700;text-transform:uppercase;color:var(--cyan-400);margin-bottom:8px;">Sender Stack (Encapsulates Down v)</div>
                <div style="display:flex;flex-direction:column;gap:5px;">
                  ${layers.map((l) => {
                    const isActive = animStep <= 6 && phase.layerNum === l.num;
                    const isSel = selectedLayer === l.num;
                    return `
                      <button class="osi-layer-btn" data-layer="${l.num}" style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-radius:8px;border:1.5px solid ${isActive ? l.color : (isSel ? "#22d3ee" : "var(--border)")};background:${isActive ? "rgba(56,189,248,0.16)" : "var(--bg-surface-2)"};text-align:left;">
                        <span><strong style="color:${l.color}">L${l.num}</strong> ${l.name}</span>
                        <span style="font-family:monospace;font-size:0.74rem;color:var(--text-muted)">${l.pdu}</span>
                      </button>
                    `;
                  }).join("")}
                </div>
              </div>

              <!-- Receiver Stack -->
              <div>
                <div style="font-size:0.76rem;font-weight:700;text-transform:uppercase;color:var(--purple-400);margin-bottom:8px;">Receiver Stack (Decapsulates Up ^)</div>
                <div style="display:flex;flex-direction:column;gap:5px;">
                  ${layers.map((l) => {
                    const isActive = animStep >= 8 && phase.layerNum === l.num;
                    return `
                      <button class="osi-layer-btn" data-layer="${l.num}" style="display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-radius:8px;border:1.5px solid ${isActive ? l.color : "var(--border)"};background:${isActive ? "rgba(168,85,247,0.18)" : "var(--bg-surface-2)"};text-align:left;">
                        <span><strong style="color:${l.color}">L${l.num}</strong> ${l.name}</span>
                        <span style="font-family:monospace;font-size:0.74rem;color:var(--text-muted)">TCP/IP: ${l.tcpip}</span>
                      </button>
                    `;
                  }).join("")}
                </div>
              </div>

              <!-- Selected Layer Deep Inspector -->
              <div class="callout tech" style="margin:0;">
                <div class="callout-label">Layer ${activeL.num} Inspector - ${activeL.name}</div>
                <div style="font-size:0.85rem;margin-bottom:6px;"><strong>What it does:</strong> ${activeL.what}</div>
                <div style="font-size:0.84rem;margin-bottom:6px;"><strong>Why it exists:</strong> ${activeL.why}</div>
                <div style="font-size:0.82rem;margin-bottom:6px;"><strong>Protocols:</strong> <code>${activeL.protocols}</code></div>
                <div style="font-size:0.82rem;margin-bottom:6px;"><strong>Devices:</strong> ${activeL.devices}</div>
                <div style="font-size:0.82rem;margin-bottom:6px;"><strong>Header / PDU (${activeL.pdu}):</strong><br><code>${activeL.header}</code></div>
                <div style="font-size:0.82rem;color:var(--amber-400);"><strong>Troubleshooting:</strong> ${activeL.troubleshoot}</div>
              </div>
            </div>

            <!-- Live Encapsulation Wire View -->
            <div style="margin-top:16px;padding:12px 14px;border-radius:10px;background:var(--bg-surface-2);border:1px solid var(--border);">
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                <span class="sim-step-badge">${phase.side} | Step ${animStep + 1} / 15</span>
                <span style="font-size:0.82rem;color:var(--text-secondary);">${phase.desc}</span>
              </div>
              <div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;">
                <span style="font-size:0.76rem;color:var(--text-muted);margin-right:4px;">Current Wire PDU:</span>
                ${animStep === 7 ? `<code style="color:var(--emerald-400)">10101100 01101001 11100101 00101011 ... (Physical Bits on Wire)</code>` : badges.join("")}
              </div>
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll(".osi-layer-btn").forEach((b) => {
        b.addEventListener("click", () => {
          selectedLayer = parseInt(b.getAttribute("data-layer"), 10);
          draw();
        });
      });

      container.querySelector("#osi-play").addEventListener("click", () => {
        if (timer) {
          clearInterval(timer);
          timer = null;
          draw();
        } else {
          if (animStep >= 14) animStep = 0;
          timer = setInterval(() => {
            if (animStep < 14) {
              animStep++;
              const ph = getAnimPhase(animStep);
              selectedLayer = ph.layerNum;
              draw();
            } else {
              clearInterval(timer);
              timer = null;
              draw();
            }
          }, speedMs);
          draw();
        }
      });

      container.querySelector("#osi-prev").addEventListener("click", () => {
        if (timer) { clearInterval(timer); timer = null; }
        if (animStep > 0) animStep--;
        selectedLayer = getAnimPhase(animStep).layerNum;
        draw();
      });

      container.querySelector("#osi-next").addEventListener("click", () => {
        if (timer) { clearInterval(timer); timer = null; }
        if (animStep < 14) animStep++;
        selectedLayer = getAnimPhase(animStep).layerNum;
        draw();
      });

      container.querySelector("#osi-reset").addEventListener("click", () => {
        if (timer) { clearInterval(timer); timer = null; }
        animStep = 0;
        selectedLayer = 7;
        draw();
      });

      container.querySelector("#osi-speed").addEventListener("change", (e) => {
        speedMs = parseInt(e.target.value, 10);
        if (timer) {
          clearInterval(timer);
          timer = setInterval(() => {
            if (animStep < 14) {
              animStep++;
              selectedLayer = getAnimPhase(animStep).layerNum;
              draw();
            } else {
              clearInterval(timer);
              timer = null;
              draw();
            }
          }, speedMs);
        }
      });
    }

    draw();
  }

  // --------------------------------------------------------------------------
  // 2. Interactive Switch MAC Learning & Enterprise VLAN Simulator
  // --------------------------------------------------------------------------
  function renderSwitchVlanSimulator(container) {
    const pcs = [
      { id: "PC-A", mac: "AA:AA:AA:00:00:01", ip: "10.10.10.11", port: "Gi0/1", vlan: 10, dept: "IT" },
      { id: "PC-B", mac: "BB:BB:BB:00:00:02", ip: "10.10.10.12", port: "Gi0/2", vlan: 10, dept: "IT" },
      { id: "PC-C", mac: "CC:CC:CC:00:00:03", ip: "10.10.20.13", port: "Gi0/3", vlan: 20, dept: "HR" },
      { id: "PC-D", mac: "DD:DD:DD:00:00:04", ip: "10.10.30.14", port: "Gi0/4", vlan: 30, dept: "Finance" }
    ];
    let macTable = []; // { mac, port, vlan }
    let srcId = "PC-A";
    let dstId = "PC-B";
    let interVlanEnabled = false;
    let lastEvent = "Select a Source and Destination PC, optionally reassign VLANs, and click Send Frame to watch Switch MAC learning and 802.1Q VLAN isolation.";
    let activeHighlight = []; // ports highlighted

    const vlanColors = { 10: "#3b82f6", 20: "#10b981", 30: "#a855f7", 40: "#f59e0b" };

    function sendFrame() {
      const src = pcs.find((p) => p.id === srcId);
      const dst = pcs.find((p) => p.id === dstId);
      if (!src || !dst || src.id === dst.id) {
        lastEvent = "Choose two different hosts to send an Ethernet frame.";
        draw();
        return;
      }
      // Step 1: Switch learns Source MAC + Port + VLAN
      const existingSrc = macTable.find((e) => e.mac === src.mac && e.vlan === src.vlan);
      let learnMsg = "";
      if (!existingSrc) {
        macTable.push({ mac: src.mac, port: src.port, vlan: src.vlan });
        learnMsg = `Learned ${src.mac} on ${src.port} (VLAN ${src.vlan}). `;
      } else {
        learnMsg = `Refreshed ${src.mac} on ${src.port} (VLAN ${src.vlan}). `;
      }

      // Step 2: Check VLAN boundary
      if (src.vlan !== dst.vlan) {
        if (!interVlanEnabled) {
          activeHighlight = [src.port];
          lastEvent = `${learnMsg}BLOCKED at Layer 2: ${src.id} is in VLAN ${src.vlan} while ${dst.id} is in VLAN ${dst.vlan}. Switches never forward Layer 2 frames directly across different VLANs without a Layer 3 Router/SVI!`;
          draw();
          return;
        } else {
          activeHighlight = [src.port, "Trunk->Router", dst.port];
          lastEvent = `${learnMsg}802.1Q Trunk + Inter-VLAN Routing: Switch tags frame with VLAN ${src.vlan} over trunk Gi0/24 to Router-on-a-Stick / L3 SVI, which routes it to VLAN ${dst.vlan} and delivers to ${dst.id} (${dst.port}).`;
          draw();
          return;
        }
      }

      // Step 3: Same VLAN - Check MAC table for destination
      const knownDst = macTable.find((e) => e.mac === dst.mac && e.vlan === dst.vlan);
      if (knownDst) {
        activeHighlight = [src.port, knownDst.port];
        lastEvent = `${learnMsg}UNICAST FORWARD: Destination ${dst.mac} found in MAC table on ${knownDst.port} (VLAN ${dst.vlan}). Frame forwarded ONLY out ${knownDst.port}!`;
      } else {
        const floodedPorts = pcs.filter((p) => p.vlan === src.vlan && p.id !== src.id).map((p) => p.port);
        activeHighlight = [src.port, ...floodedPorts];
        lastEvent = `${learnMsg}UNKNOWN UNICAST FLOOD: ${dst.mac} is NOT in the MAC table yet. Switch floods frame out all other ports in VLAN ${src.vlan} (${floodedPorts.join(", ") || "none"}). VLANs ${[...new Set(pcs.filter((p) => p.vlan !== src.vlan).map((p) => p.vlan))].join(", ")} do NOT receive the flood!`;
      }
      draw();
    }

    function draw() {
      container.innerHTML = `
        <div class="sim-card">
          <div class="sim-header">
            <div class="sim-title-wrap">
              <h3><span class="pkt-badge pkt-eth">L2 SWITCH LAB</span> Switch MAC Address Learning &amp; VLAN Simulator</h3>
              <p>Observe CAM/MAC table learning, unknown unicast flooding, and 802.1Q VLAN segmentation in real time.</p>
            </div>
            <div class="sim-controls">
              <select class="sim-select" id="sw-src">
                ${pcs.map((p) => `<option value="${p.id}" ${p.id === srcId ? "selected" : ""}>From: ${p.id} (VLAN ${p.vlan})</option>`).join("")}
              </select>
              <select class="sim-select" id="sw-dst">
                ${pcs.map((p) => `<option value="${p.id}" ${p.id === dstId ? "selected" : ""}>To: ${p.id} (VLAN ${p.vlan})</option>`).join("")}
              </select>
              <button class="sim-btn primary" id="sw-send">Send Frame</button>
              <button class="sim-btn" id="sw-clear">Reset Clear MAC Table</button>
            </div>
          </div>

          <div class="sim-stage">
            <svg class="sim-svg" viewBox="0 0 860 280">
              <!-- Trunk to L3 Router -->
              <line x1="430" y1="120" x2="430" y2="42" stroke="${interVlanEnabled ? "#22d3ee" : "#475569"}" stroke-width="${interVlanEnabled ? 3 : 1.8}" stroke-dasharray="${interVlanEnabled ? "none" : "5 5"}"/>
              <text x="505" y="75" fill="#94a3b8" font-size="11" font-family="monospace">Gi0/24 802.1Q Trunk (${interVlanEnabled ? "UP" : "No L3 Routing"})</text>
              <g transform="translate(430,34)" opacity="${interVlanEnabled ? 1 : 0.45}">
                ${NP.SimEngine.deviceIconSVG("router")}
                <text x="36" y="4" fill="currentColor" font-size="11.5" font-weight="700">L3 Gateway (Inter-VLAN)</text>
              </g>

              <!-- Switch -->
              <g transform="translate(430,130)">
                <rect x="-150" y="-22" width="300" height="44" rx="8" fill="#0f766e" stroke="#2dd4bf" stroke-width="2.2"/>
                <text x="0" y="4" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">Enterprise Managed L2 Switch (SW-ACCESS-01)</text>
              </g>

              <!-- PCs and Links -->
              ${pcs.map((p, idx) => {
                const x = 135 + idx * 195;
                const y = 235;
                const lit = activeHighlight.includes(p.port);
                const vc = vlanColors[p.vlan] || "#38bdf8";
                return `
                  <line x1="${x}" y1="${y - 20}" x2="${430 + (idx - 1.5) * 70}" y2="152" stroke="${lit ? "#22d3ee" : vc}" stroke-width="${lit ? 3.5 : 2}"/>
                  <text x="${(x + 430 + (idx - 1.5) * 70) / 2}" y="190" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">${p.port} (V${p.vlan})</text>
                  <g transform="translate(${x},${y})">
                    ${NP.SimEngine.deviceIconSVG("pc")}
                    <text y="32" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">${p.id} - VLAN ${p.vlan}</text>
                    <text y="45" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">${p.mac}</text>
                  </g>
                `;
              }).join("")}
            </svg>
          </div>

          <div class="sim-custom-body">
            <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px;">
              <label style="display:inline-flex;align-items:center;gap:8px;font-size:0.86rem;font-weight:600;cursor:pointer;">
                <input type="checkbox" id="sw-intervlan" ${interVlanEnabled ? "checked" : ""}/>
                Enable Inter-VLAN Routing (802.1Q Trunk + L3 Router Gateway)
              </label>
              <div style="display:flex;flex-wrap:wrap;gap:8px;">
                ${pcs.map((p) => `
                  <div class="pill">
                    <strong>${p.id}:</strong>
                    <select class="sim-select sw-vlan-pick" data-pc="${p.id}" style="padding:2px 6px;font-size:0.76rem;">
                      <option value="10" ${p.vlan === 10 ? "selected" : ""}>VLAN 10 (IT)</option>
                      <option value="20" ${p.vlan === 20 ? "selected" : ""}>VLAN 20 (HR)</option>
                      <option value="30" ${p.vlan === 30 ? "selected" : ""}>VLAN 30 (Finance)</option>
                    </select>
                  </div>
                `).join("")}
              </div>
            </div>

            <div class="callout behind" style="margin-bottom:14px;">
              <div class="callout-label">Live Switch Forwarding Decision</div>
              <div style="font-size:0.88rem;">${escapeHtml(lastEvent)}</div>
            </div>

            <div class="data-table-wrap">
              <table class="data-table">
                <thead>
                  <tr><th>Switch MAC Address Table (CAM)</th><th>Port</th><th>VLAN ID</th><th>Type</th></tr>
                </thead>
                <tbody>
                  ${macTable.length === 0 ? `<tr><td colspan="4" style="text-align:center;color:var(--text-muted)">MAC table is empty - send a frame to watch dynamic learning!</td></tr>` :
                    macTable.map((e) => `<tr><td><code>${e.mac}</code></td><td><code>${e.port}</code></td><td>VLAN ${e.vlan}</td><td>Dynamic</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;

      container.querySelector("#sw-src").addEventListener("change", (e) => { srcId = e.target.value; });
      container.querySelector("#sw-dst").addEventListener("change", (e) => { dstId = e.target.value; });
      container.querySelector("#sw-send").addEventListener("click", sendFrame);
      container.querySelector("#sw-clear").addEventListener("click", () => {
        macTable = [];
        activeHighlight = [];
        lastEvent = "MAC Address Table cleared. The next frame sent will trigger an Unknown Unicast Flood within the source VLAN.";
        draw();
      });
      container.querySelector("#sw-intervlan").addEventListener("change", (e) => {
        interVlanEnabled = e.target.checked;
        draw();
      });
      container.querySelectorAll(".sw-vlan-pick").forEach((sel) => {
        sel.addEventListener("change", (e) => {
          const pc = pcs.find((p) => p.id === sel.getAttribute("data-pc"));
          if (pc) {
            pc.vlan = parseInt(e.target.value, 10);
            macTable = macTable.filter((m) => m.mac !== pc.mac);
            lastEvent = `Moved ${pc.id} access port ${pc.port} to VLAN ${pc.vlan} and flushed its old MAC entry.`;
            draw();
          }
        });
      });
    }

    draw();
  }

  // --------------------------------------------------------------------------
  // 3. Interactive IPv4 Subnetting Calculator & Progressive Challenge Lab
  // --------------------------------------------------------------------------
  function renderSubnetCalculator(container) {
    let ipStr = "192.168.10.75";
    let cidr = 26;
    let challengeIdx = 0;
    let challengeAnswer = "";
    let challengeFeedback = "";

    const challenges = [
      { level: "Beginner", prompt: "Given 192.168.1.0/24, how many usable host IP addresses are available?", answer: "254", hint: "2^(32-24) - 2 = 2^8 - 2 = 254 (subtract network & broadcast)." },
      { level: "Beginner", prompt: "What is the subnet mask in dotted-decimal for /26?", answer: "255.255.255.192", hint: "26 ones = 11111111.11111111.11111111.11000000 -> last octet 128+64 = 192." },
      { level: "Intermediate", prompt: "What is the Network Address for host 10.20.30.145/28?", answer: "10.20.30.144", hint: "/28 has block size 16 in the 4th octet. Multiples of 16: 128, 144, 160. 145 falls in 144-159." },
      { level: "Intermediate", prompt: "What is the Broadcast Address for 172.16.45.200/25?", answer: "172.16.45.255", hint: "/25 splits /24 into two halves: .0-.127 and .128-.255. 200 is in the second half." },
      { level: "Advanced", prompt: "For VLSM: You need a subnet for 50 hosts starting at 192.168.50.0. What CIDR prefix gives the smallest sufficient subnet?", answer: "/26", hint: "/27 gives 30 hosts (too small); /26 gives 62 usable hosts (fits 50 hosts)." }
    ];

    function parseIPv4(s) {
      const parts = s.trim().split(".");
      if (parts.length !== 4) return null;
      const nums = parts.map((p) => Number(p));
      if (nums.some((n) => !Number.isInteger(n) || n < 0 || n > 255)) return null;
      return ((nums[0] << 24) | (nums[1] << 16) | (nums[2] << 8) | nums[3]) >>> 0;
    }

    function intToIp(n) {
      return [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255].join(".");
    }

    function intToBinaryOctets(n) {
      return [24, 16, 8, 0].map((sh) => ((n >>> sh) & 255).toString(2).padStart(8, "0")).join(".");
    }

    function draw() {
      const ipInt = parseIPv4(ipStr);
      const valid = ipInt !== null && cidr >= 0 && cidr <= 32;
      const maskInt = cidr === 0 ? 0 : (0xffffffff << (32 - cidr)) >>> 0;
      const wildcardInt = (~maskInt) >>> 0;
      const netInt = valid ? (ipInt & maskInt) >>> 0 : 0;
      const bcastInt = valid ? (netInt | wildcardInt) >>> 0 : 0;
      const hostBits = 32 - cidr;
      const totalAddrs = Math.pow(2, hostBits);
      const usableHosts = cidr === 32 ? 1 : (cidr === 31 ? 2 : Math.max(0, totalAddrs - 2));
      const firstUsable = cidr >= 31 ? intToIp(netInt) : intToIp((netInt + 1) >>> 0);
      const lastUsable = cidr >= 31 ? intToIp(bcastInt) : intToIp((bcastInt - 1) >>> 0);

      // Binary bit visualization
      const rawBits = valid ? ipInt.toString(2).padStart(32, "0") : "0".repeat(32);
      const bitHtml = rawBits.split("").map((b, i) => {
        const isNet = i < cidr;
        const sep = (i > 0 && i % 8 === 0) ? `<span style="margin:0 4px;color:var(--text-muted)">.</span>` : "";
        return `${sep}<span style="display:inline-block;width:14px;text-align:center;border-radius:3px;font-family:monospace;font-size:0.78rem;background:${isNet ? "rgba(59,130,246,0.28)" : "rgba(16,185,129,0.24)"};color:${isNet ? "#93c5fd" : "#6ee7b7"};border:1px solid ${isNet ? "rgba(59,130,246,0.4)" : "rgba(16,185,129,0.4)"};margin:1px;">${b}</span>`;
      }).join("");

      const ch = challenges[challengeIdx];

      container.innerHTML = `
        <div class="sim-card">
          <div class="sim-header">
            <div class="sim-title-wrap">
              <h3><span class="pkt-badge pkt-ip">SUBNET LAB</span> Interactive IPv4 Subnet Calculator &amp; Binary Visualizer</h3>
              <p>Enter any IPv4 address and CIDR prefix to inspect Network ID, Broadcast, Usable Range, and Bit Boundaries.</p>
            </div>
            <div class="sim-controls">
              <input class="sim-input" id="sub-ip" value="${escapeHtml(ipStr)}" style="width:145px;" aria-label="IPv4 Address"/>
              <select class="sim-select" id="sub-cidr" aria-label="CIDR Prefix">
                ${Array.from({ length: 25 }, (_, i) => i + 8).map((c) => `<option value="${c}" ${c === cidr ? "selected" : ""}>/${c}</option>`).join("")}
              </select>
              <button class="sim-btn" data-preset="10.0.15.42/22">10.0.15.42/22</button>
              <button class="sim-btn" data-preset="172.16.88.200/27">172.16.88.200/27</button>
            </div>
          </div>

          <div class="sim-custom-body">
            ${!valid ? `<div class="callout warn"><div class="callout-label">Invalid IPv4</div>Please enter a valid dotted-decimal IPv4 address (e.g., 192.168.10.75).</div>` : `
              <div style="margin-bottom:14px;padding:12px;border-radius:10px;background:var(--bg-surface-2);border:1px solid var(--border);overflow-x:auto;">
                <div style="font-size:0.75rem;color:var(--text-muted);margin-bottom:6px;">
                  32-Bit Binary Split: <span style="color:#93c5fd"># Network Bits (${cidr})</span> &nbsp;|&nbsp; <span style="color:#6ee7b7"># Host Bits (${hostBits})</span>
                </div>
                <div style="white-space:nowrap;">${bitHtml}</div>
              </div>

              <div class="stats-grid" style="margin-bottom:16px;">
                <div class="stat-card"><div class="stat-label">Network Address</div><div class="stat-value" style="font-size:1.15rem;color:var(--blue-400)">${intToIp(netInt)}/${cidr}</div><div class="stat-sub">${intToBinaryOctets(netInt)}</div></div>
                <div class="stat-card"><div class="stat-label">Subnet Mask</div><div class="stat-value" style="font-size:1.15rem">${intToIp(maskInt)}</div><div class="stat-sub">Wildcard: ${intToIp(wildcardInt)}</div></div>
                <div class="stat-card"><div class="stat-label">Usable Host Range</div><div class="stat-value" style="font-size:1.05rem;color:var(--emerald-400)">${firstUsable} - ${lastUsable}</div><div class="stat-sub">${usableHosts.toLocaleString()} usable hosts</div></div>
                <div class="stat-card"><div class="stat-label">Broadcast Address</div><div class="stat-value" style="font-size:1.15rem;color:var(--amber-400)">${intToIp(bcastInt)}</div><div class="stat-sub">Total block size: ${totalAddrs.toLocaleString()} IPs</div></div>
              </div>
            `}

            <!-- Interactive Subnetting Challenge -->
            <div class="callout tech">
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:8px;">
                <div class="callout-label" style="margin:0;">Subnetting Drill (${challengeIdx + 1}/${challenges.length} - ${ch.level})</div>
                <div style="display:flex;gap:6px;">
                  <button class="sim-btn" id="sub-ch-prev"><</button>
                  <button class="sim-btn" id="sub-ch-next">></button>
                </div>
              </div>
              <div style="font-weight:600;margin-bottom:10px;">${escapeHtml(ch.prompt)}</div>
              <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;">
                <input class="sim-input" id="sub-ch-input" value="${escapeHtml(challengeAnswer)}" placeholder="Type your answer..." style="min-width:200px;"/>
                <button class="sim-btn primary" id="sub-ch-check">Check Answer</button>
              </div>
              ${challengeFeedback ? `<div style="margin-top:8px;font-size:0.84rem;">${challengeFeedback}</div>` : ""}
            </div>
          </div>
        </div>
      `;

      container.querySelector("#sub-ip").addEventListener("change", (e) => { ipStr = e.target.value; draw(); });
      container.querySelector("#sub-cidr").addEventListener("change", (e) => { cidr = parseInt(e.target.value, 10); draw(); });
      container.querySelectorAll("[data-preset]").forEach((b) => {
        b.addEventListener("click", () => {
          const [pIp, pCidr] = b.getAttribute("data-preset").split("/");
          ipStr = pIp;
          cidr = parseInt(pCidr, 10);
          draw();
        });
      });
      container.querySelector("#sub-ch-prev").addEventListener("click", () => {
        challengeIdx = (challengeIdx - 1 + challenges.length) % challenges.length;
        challengeAnswer = "";
        challengeFeedback = "";
        draw();
      });
      container.querySelector("#sub-ch-next").addEventListener("click", () => {
        challengeIdx = (challengeIdx + 1) % challenges.length;
        challengeAnswer = "";
        challengeFeedback = "";
        draw();
      });
      container.querySelector("#sub-ch-check").addEventListener("click", () => {
        const val = container.querySelector("#sub-ch-input").value.trim();
        challengeAnswer = val;
        if (val.toLowerCase() === ch.answer.toLowerCase()) {
          challengeFeedback = `<span style="color:var(--emerald-400);font-weight:700;">OK Correct!</span> ${escapeHtml(ch.hint)}`;
        } else {
          challengeFeedback = `<span style="color:var(--rose-400);font-weight:700;">X Not quite.</span> Expected <code>${escapeHtml(ch.answer)}</code>. Hint: ${escapeHtml(ch.hint)}`;
        }
        draw();
      });
    }

    draw();
  }

  // --------------------------------------------------------------------------
  // 4. TCP Three-Way Handshake, Retransmission & TCP vs UDP Simulator
  // --------------------------------------------------------------------------
  function renderTcpSimulator(container) {
    let simulateLoss = false;
    function buildAndMount() {
      const steps = [
        {
          title: "1. Client sends SYN (Synchronize)",
          packetType: "tcp",
          packetLabel: "SYN (Seq=1000)",
          from: "client",
          to: "server",
          detail: "Client picks random Initial Sequence Number (ISN = 1000) and advertises Receive Window (65,535 bytes) + MSS=1460.",
          headers: { "Src Port": "51842", "Dst Port": "443", "Flags": "SYN", "Seq": "1000", "Win": "65535" },
          nodeStates: { client: "State: SYN_SENT\nISN = 1000", server: "State: LISTEN on :443" }
        },
        {
          title: "2. Server responds with SYN-ACK",
          packetType: "tcp",
          packetLabel: "SYN-ACK (Ack=1001)",
          from: "server",
          to: "client",
          detail: "Server acknowledges client's ISN (Ack = 1000 + 1 = 1001) and sends its own ISN = 5000.",
          headers: { "Src Port": "443", "Dst Port": "51842", "Flags": "SYN, ACK", "Seq": "5000", "Ack": "1001" },
          nodeStates: { client: "State: SYN_SENT", server: "State: SYN_RCVD\nISN = 5000, Ack = 1001" }
        },
        {
          title: "3. Client completes handshake with ACK",
          packetType: "tcp",
          packetLabel: "ACK (Ack=5001)",
          from: "client",
          to: "server",
          detail: "Client acknowledges server's ISN (Ack = 5001). Both endpoints enter ESTABLISHED state and can transmit reliable data.",
          headers: { "Flags": "ACK", "Seq": "1001", "Ack": "5001" },
          nodeStates: { client: "State: ESTABLISHED", server: "State: ESTABLISHED" }
        }
      ];

      if (simulateLoss) {
        steps.push(
          {
            title: "4. Data Segment Sent - LOST in Transit!",
            packetType: "tcp",
            packetLabel: "PSH,ACK Len=1460 [DROPPED]",
            from: "client",
            to: "net",
            detail: "Client sends 1,460 bytes (Seq=1001..2460). Congestion or a faulty link drops the segment before it reaches the server!",
            headers: { "Seq": "1001", "Length": "1460 B", "Status": "Dropped at congested router" },
            nodeStates: { client: "Unacknowledged bytes: 1001..2460\nRetransmission Timer (RTO) running...", server: "Waiting for Seq=1001" }
          },
          {
            title: "5. RTO Expires -> TCP Retransmits Segment",
            packetType: "tcp",
            packetLabel: "RETRANSMIT Seq=1001",
            from: "client",
            to: "server",
            detail: "Because no ACK arrived before the Retransmission Timeout (RTO), TCP halves its congestion window (cwnd) and retransmits Seq=1001.",
            headers: { "Seq": "1001", "Length": "1460 B", "Action": "Fast/RTO Retransmit" },
            nodeStates: { client: "Congestion Control: Reduced cwnd", server: "Received Seq=1001 (1460 bytes)" }
          },
          {
            title: "6. Server ACKs Recovered Data",
            packetType: "tcp",
            packetLabel: "ACK=2461",
            from: "server",
            to: "client",
            detail: "Server confirms receipt of bytes 1001..2460 by sending Ack=2461 (next expected byte).",
            headers: { "Flags": "ACK", "Ack": "2461", "Win": "64075" },
            nodeStates: { client: "Data confirmed! Sliding window advances.", server: "Delivered 1460 bytes to App buffer" }
          }
        );
      } else {
        steps.push(
          {
            title: "4. Reliable Data Transfer (Sliding Window)",
            packetType: "http",
            packetLabel: "DATA Seq=1001 (1460B)",
            from: "client",
            to: "server",
            detail: "Client sends 1,460 bytes of application payload. TCP tracks exact byte offsets using Sequence numbers.",
            headers: { "Flags": "PSH, ACK", "Seq": "1001", "Len": "1460" },
            nodeStates: { client: "Sent bytes 1001..2460", server: "Buffered 1460 bytes" }
          },
          {
            title: "5. Server Acknowledges Bytes (Ack=2461)",
            packetType: "tcp",
            packetLabel: "ACK=2461",
            from: "server",
            to: "client",
            detail: "Server replies with Ack=2461 (1001 + 1460), confirming all bytes up to 2460 arrived intact.",
            headers: { "Flags": "ACK", "Ack": "2461", "Win": "64075" },
            nodeStates: { client: "Window freed", server: "Ready for Seq=2461" }
          },
          {
            title: "6. Graceful Termination (FIN / ACK)",
            packetType: "tcp",
            packetLabel: "FIN, ACK",
            from: "client",
            to: "server",
            detail: "When done, either side sends FIN to close its half of the full-duplex connection (4-way teardown: FIN -> ACK -> FIN -> ACK).",
            headers: { "Flags": "FIN, ACK", "Seq": "2461", "Ack": "5001" },
            nodeStates: { client: "State: FIN_WAIT_1 -> TIME_WAIT", server: "State: CLOSE_WAIT -> LAST_ACK" }
          }
        );
      }

      container.innerHTML = `
        <div style="margin-bottom:10px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;padding:10px 14px;background:var(--bg-surface-2);border-radius:10px;border:1px solid var(--border);">
          <label style="display:inline-flex;align-items:center;gap:8px;font-weight:600;font-size:0.86rem;cursor:pointer;">
            <input type="checkbox" id="tcp-loss-toggle" ${simulateLoss ? "checked" : ""}/>
            Simulate Packet Loss &amp; TCP Retransmission (RTO + Congestion Window)
          </label>
          <span class="pill">TCP = Reliable, Ordered, Stateful | UDP = Stateless, Low-Latency</span>
        </div>
        <div id="tcp-flow-mount"></div>
      `;

      createFlowSimulator(container.querySelector("#tcp-flow-mount"), {
        id: "tcp-handshake",
        title: "TCP 3-Way Handshake, Windowing & Retransmission Simulator",
        subtitle: "Watch sequence numbers, acknowledgments, and recovery from packet loss.",
        width: 820,
        height: 230,
        nodes: [
          { id: "client", x: 130, y: 115, type: "laptop", label: "Client Host", sublabel: "10.0.1.20:51842", info: "Initiates TCP active open with SYN and tracks unacknowledged segments." },
          { id: "net", x: 410, y: 115, type: "cloud", label: "IP Network", sublabel: "Routers / Links", info: "Unreliable best-effort IP network; TCP sits above IP to guarantee reliability." },
          { id: "server", x: 690, y: 115, type: "server", label: "Web Server", sublabel: "93.184.216.34:443", info: "Listens passively on TCP port 443 and manages receive buffer window." }
        ],
        links: [
          { from: "client", to: "net", label: "WAN / LAN Link" },
          { from: "net", to: "server", label: "Internet Path" }
        ],
        steps
      });

      container.querySelector("#tcp-loss-toggle").addEventListener("change", (e) => {
        simulateLoss = e.target.checked;
        buildAndMount();
      });
    }
    buildAndMount();
  }

  // --------------------------------------------------------------------------
  // 5. ARP & DHCP DORA Simulator
  // --------------------------------------------------------------------------
  function renderArpDhcpSimulator(container) {
    let mode = "dhcp";
    function mount() {
      const isDhcp = mode === "dhcp";
      container.innerHTML = `
        <div class="tab-strip" style="margin-bottom:10px;">
          <button class="tab-btn ${isDhcp ? "active" : ""}" data-m="dhcp">DHCP DORA Process</button>
          <button class="tab-btn ${!isDhcp ? "active" : ""}" data-m="arp">ARP Request &amp; Reply</button>
        </div>
        <div id="arp-dhcp-mount"></div>
      `;

      const cfg = isDhcp ? {
        id: "dhcp-dora",
        title: "DHCP DORA Automatic IP Configuration Simulator",
        subtitle: "Discover -> Offer -> Request -> Acknowledge over UDP ports 67/68.",
        width: 840, height: 240,
        nodes: [
          { id: "client", x: 120, y: 120, type: "laptop", label: "New Client", sublabel: "0.0.0.0 (No IP yet)", info: "Client boots up without an IPv4 address and broadcasts a DHCP Discover." },
          { id: "sw", x: 410, y: 120, type: "switch", label: "Access Switch", sublabel: "VLAN 10 Broadcast", info: "Floods Layer 2 broadcast FF:FF:FF:FF:FF:FF within the local VLAN." },
          { id: "dhcp", x: 700, y: 120, type: "server", label: "DHCP Server", sublabel: "10.10.10.2:67", info: "Manages IP pool 10.10.10.50-10.10.10.200, gateway, DNS, and lease timers." }
        ],
        links: [{ from: "client", to: "sw", label: "Gi0/1" }, { from: "sw", to: "dhcp", label: "Gi0/24" }],
        steps: [
          { title: "D - DHCP Discover (Broadcast)", packetType: "udp", packetLabel: "DHCP DISCOVER", from: "client", to: "dhcp", detail: "Client sends UDP Src 0.0.0.0:68 -> Dst 255.255.255.255:67 asking 'Is any DHCP server out there?'", headers: { "Dst MAC": "FF:FF:FF:FF:FF:FF", "Src/Dst IP": "0.0.0.0 -> 255.255.255.255", "UDP Ports": "68 -> 67" } },
          { title: "O - DHCP Offer", packetType: "udp", packetLabel: "DHCP OFFER (10.10.10.55)", from: "dhcp", to: "client", detail: "DHCP server reserves 10.10.10.55/24 and offers IP, Gateway (10.10.10.1), DNS (10.10.10.2), and 24h lease.", headers: { "Offered IP": "10.10.10.55/24", "Gateway": "10.10.10.1", "DNS": "10.10.10.2" } },
          { title: "R - DHCP Request (Broadcast)", packetType: "udp", packetLabel: "DHCP REQUEST", from: "client", to: "dhcp", detail: "Client formally requests the offered IP (10.10.10.55) via broadcast so any other DHCP servers can release their offers.", headers: { "Requested IP": "10.10.10.55", "Server ID": "10.10.10.2" } },
          { title: "A - DHCP Acknowledge (ACK)", packetType: "udp", packetLabel: "DHCP ACK (Lease Bound)", from: "dhcp", to: "client", detail: "Server confirms the lease! Client configures NIC with 10.10.10.55/24 and performs Gratuitous ARP to check for IP conflicts.", headers: { "Lease Time": "86400s (24h)", "Status": "IP Bound to NIC" } }
        ]
      } : {
        id: "arp-sim",
        title: "ARP (Address Resolution Protocol) Simulator",
        subtitle: "Resolving a known IPv4 address (10.10.10.1) to an unknown Layer 2 MAC address.",
        width: 840, height: 240,
        nodes: [
          { id: "pc", x: 120, y: 120, type: "laptop", label: "Host A", sublabel: "10.10.10.55", info: "Needs the MAC address of its default gateway 10.10.10.1 before sending an Ethernet frame." },
          { id: "sw", x: 410, y: 120, type: "switch", label: "LAN Switch", sublabel: "Floods Broadcast", info: "Floods ARP Request (FF:FF:FF:FF:FF:FF) to all ports in VLAN 10." },
          { id: "gw", x: 700, y: 120, type: "router", label: "Default Gateway", sublabel: "10.10.10.1", info: "Owns 10.10.10.1 with MAC 00:1C:7F:11:22:33." }
        ],
        links: [{ from: "pc", to: "sw", label: "Access Port" }, { from: "sw", to: "gw", label: "Uplink" }],
        steps: [
          { title: "1. ARP Cache Miss on Host A", packetType: "arp", packetLabel: "ARP Cache Lookup", from: "pc", to: "pc", detail: "Host A wants to reach its gateway 10.10.10.1, checks its local ARP table (`arp -a`), and finds no entry." },
          { title: "2. ARP Request (Layer 2 Broadcast)", packetType: "arp", packetLabel: "Who has 10.10.10.1?", from: "pc", to: "gw", detail: "Host A broadcasts: 'Who has 10.10.10.1? Tell 10.10.10.55 (AA:AA:AA:00:00:01)'. Every host on the LAN hears it, only 10.10.10.1 responds.", headers: { "Dst MAC": "FF:FF:FF:FF:FF:FF", "EtherType": "0x0806 (ARP)" } },
          { title: "3. ARP Reply (Layer 2 Unicast)", packetType: "arp", packetLabel: "10.10.10.1 is 00:1C:7F...", from: "gw", to: "pc", detail: "Gateway sends a unicast ARP Reply directly back to Host A with its MAC address 00:1C:7F:11:22:33.", headers: { "Src MAC": "00:1C:7F:11:22:33", "Dst MAC": "AA:AA:AA:00:00:01", "Opcode": "2 (Reply)" } },
          { title: "4. ARP Cache Populated & Traffic Flows", packetType: "ip", packetLabel: "IP Packet Framed!", from: "pc", to: "gw", detail: "Host A caches 10.10.10.1 -> 00:1C:7F:11:22:33 in its ARP table and now encapsulates IP packets into Ethernet frames.", headers: { "ARP Entry": "10.10.10.1 -> 00:1C:7F:11:22:33 (Dynamic)" } }
        ]
      };

      createFlowSimulator(container.querySelector("#arp-dhcp-mount"), cfg);
      container.querySelectorAll("[data-m]").forEach((b) => {
        b.addEventListener("click", () => { mode = b.getAttribute("data-m"); mount(); });
      });
    }
    mount();
  }

  // --------------------------------------------------------------------------
  // 6. Routing Table & Longest Prefix Match + Multi-Hop Journey Simulator
  // --------------------------------------------------------------------------
  function renderRoutingSimulator(container) {
    let destIp = "10.20.4.88";
    const routes = [
      { prefix: "0.0.0.0/0", net: "0.0.0.0", len: 0, nextHop: "203.0.113.1 (ISP Edge)", metric: 1, ad: 1, proto: "Static Default" },
      { prefix: "10.20.0.0/16", net: "10.20.0.0", len: 16, nextHop: "172.16.0.2 (Branch-R2)", metric: 20, ad: 110, proto: "OSPF" },
      { prefix: "10.20.4.0/24", net: "10.20.4.0", len: 24, nextHop: "172.16.0.6 (DC-Core-R3)", metric: 10, ad: 110, proto: "OSPF" },
      { prefix: "10.20.4.64/26", net: "10.20.4.64", len: 26, nextHop: "172.16.0.10 (DB-Leaf-R4)", metric: 5, ad: 1, proto: "Static" },
      { prefix: "192.168.10.0/24", net: "192.168.10.0", len: 24, nextHop: "Connected (Gi0/0)", metric: 0, ad: 0, proto: "Connected" }
    ];

    function ipToInt(ip) {
      const p = ip.trim().split(".").map(Number);
      if (p.length !== 4 || p.some((x) => !Number.isInteger(x) || x < 0 || x > 255)) return null;
      return ((p[0] << 24) | (p[1] << 16) | (p[2] << 8) | p[3]) >>> 0;
    }

    function matches(ipInt, netStr, len) {
      if (len === 0) return true;
      const netInt = ipToInt(netStr);
      const mask = (0xffffffff << (32 - len)) >>> 0;
      return ((ipInt & mask) >>> 0) === ((netInt & mask) >>> 0);
    }

    function draw() {
      const dstInt = ipToInt(destIp);
      const evaluated = routes.map((r) => ({ ...r, matched: dstInt !== null && matches(dstInt, r.net, r.len) }));
      const winners = evaluated.filter((r) => r.matched).sort((a, b) => b.len - a.len);
      const winner = winners[0] || null;

      container.innerHTML = `
        <div class="sim-card">
          <div class="sim-header">
            <div class="sim-title-wrap">
              <h3><span class="pkt-badge pkt-route">ROUTING LAB</span> Routing Table Explorer &amp; Longest Prefix Match (LPM)</h3>
              <p>Test any destination IP to see how a router compares prefixes and picks the most specific match.</p>
            </div>
            <div class="sim-controls">
              <input class="sim-input" id="rt-dest" value="${escapeHtml(destIp)}" style="width:140px;"/>
              <button class="sim-btn primary" id="rt-eval">Evaluate LPM</button>
              <button class="sim-btn" data-ip="10.20.4.88">10.20.4.88</button>
              <button class="sim-btn" data-ip="10.20.4.12">10.20.4.12</button>
              <button class="sim-btn" data-ip="8.8.8.8">8.8.8.8</button>
            </div>
          </div>
          <div class="sim-custom-body">
            <div class="callout behind" style="margin-bottom:14px;">
              <div class="callout-label">Router Forwarding Decision</div>
              ${dstInt === null ? "Invalid IPv4 address." :
                `Destination <code>${escapeHtml(destIp)}</code> matched <strong>${winners.length}</strong> route(s). Longest Prefix Match selects <code>${winner.prefix}</code> (/${winner.len} beats shorter prefixes) -> Forwarding to <strong>${winner.nextHop}</strong> via ${winner.proto}.`}
            </div>
            <div class="data-table-wrap">
              <table class="data-table">
                <thead><tr><th>Prefix</th><th>Protocol</th><th>AD / Metric</th><th>Next Hop / Interface</th><th>Match Status</th></tr></thead>
                <tbody>
                  ${evaluated.map((r) => {
                    const isWin = winner && winner.prefix === r.prefix;
                    return `<tr style="${isWin ? "background:rgba(16,185,129,0.14);" : ""}">
                      <td><code>${r.prefix}</code></td>
                      <td>${r.proto}</td>
                      <td>AD ${r.ad} / Metric ${r.metric}</td>
                      <td>${r.nextHop}</td>
                      <td>${isWin ? `<strong style="color:var(--emerald-400)">OK SELECTED (Longest /${r.len})</strong>` : (r.matched ? `<span style="color:var(--amber-400)">Matched (shorter /${r.len})</span>` : `<span style="color:var(--text-muted)">No match</span>`)}</td>
                    </tr>`;
                  }).join("")}
                </tbody>
              </table>
            </div>
            <div id="rt-anim-mount" style="margin-top:14px;"></div>
          </div>
        </div>
      `;

      createFlowSimulator(container.querySelector("#rt-anim-mount"), {
        id: "rt-multihop",
        title: "Multi-Hop Packet Journey (L2 MAC Changes Every Hop, L3 IP Stays Constant)",
        subtitle: "Watch how routers rewrite Layer 2 MAC headers while preserving the end-to-end IP header.",
        width: 820, height: 220,
        nodes: [
          { id: "src", x: 90, y: 110, type: "pc", label: "Workstation", sublabel: "192.168.10.50" },
          { id: "r1", x: 300, y: 110, type: "router", label: "Campus R1", sublabel: "GW .10.1" },
          { id: "r2", x: 520, y: 110, type: "router", label: "Core R2", sublabel: "172.16.0.6" },
          { id: "srv", x: 730, y: 110, type: "server", label: "App Server", sublabel: "10.20.4.88" }
        ],
        links: [
          { from: "src", to: "r1", label: "LAN Subnet" },
          { from: "r1", to: "r2", label: "172.16.0.4/30" },
          { from: "r2", to: "srv", label: "10.20.4.64/26" }
        ],
        steps: [
          { title: "Hop 1: Host -> Default Gateway R1", packetType: "ip", packetLabel: "IP: .10.50 -> .4.88", from: "src", to: "r1", detail: "Host sees 10.20.4.88 is remote, so it puts R1's MAC as L2 Dst MAC, keeping Dst IP = 10.20.4.88.", headers: { "L2 Src->Dst": "PC_MAC -> R1_MAC", "L3 Src->Dst": "192.168.10.50 -> 10.20.4.88", "TTL": "64" } },
          { title: "Hop 2: R1 -> Core R2 (TTL Decremented, L2 Rewritten)", packetType: "ip", packetLabel: "TTL=63 | L2 Rewritten", from: "r1", to: "r2", detail: "R1 strips PC->R1 Ethernet header, decrements TTL (64->63), runs LPM, and builds a new frame from R1 to R2.", headers: { "L2 Src->Dst": "R1_WAN_MAC -> R2_WAN_MAC", "L3 Src->Dst": "192.168.10.50 -> 10.20.4.88", "TTL": "63" } },
          { title: "Hop 3: Core R2 -> App Server", packetType: "ip", packetLabel: "TTL=62 | Delivered", from: "r2", to: "srv", detail: "R2 decrements TTL (63->62) and delivers the final Ethernet frame to 10.20.4.88 on its directly connected subnet.", headers: { "L2 Src->Dst": "R2_LAN_MAC -> SRV_MAC", "L3 Src->Dst": "192.168.10.50 -> 10.20.4.88", "TTL": "62" } }
        ]
      });

      container.querySelector("#rt-eval").addEventListener("click", () => { destIp = container.querySelector("#rt-dest").value; draw(); });
      container.querySelectorAll("[data-ip]").forEach((b) => {
        b.addEventListener("click", () => { destIp = b.getAttribute("data-ip"); draw(); });
      });
    }

    draw();
  }

  // --------------------------------------------------------------------------
  // 7. OSPF & BGP Dynamic Routing Propagation Simulator
  // --------------------------------------------------------------------------
  function renderOspfBgpSimulator(container) {
    let proto = "ospf";
    function mount() {
      const isOspf = proto === "ospf";
      container.innerHTML = `
        <div class="tab-strip" style="margin-bottom:10px;">
          <button class="tab-btn ${isOspf ? "active" : ""}" data-p="ospf">OSPF Intra-AS (SPF / Cost)</button>
          <button class="tab-btn ${!isOspf ? "active" : ""}" data-p="bgp">BGP Inter-AS (Internet AS-Path)</button>
        </div>
        <div id="ospf-bgp-mount"></div>
      `;

      const cfg = isOspf ? {
        id: "ospf-sim",
        title: "OSPF Link-State Advertisement (LSA) & SPF Tree Simulator",
        subtitle: "Routers exchange Hello packets, flood LSAs into the LSDB, and run Dijkstra's SPF based on bandwidth cost.",
        width: 840, height: 250,
        nodes: [
          { id: "r1", x: 110, y: 125, type: "router", label: "R1 (Area 0)", sublabel: "RID 1.1.1.1" },
          { id: "r2", x: 410, y: 55, type: "router", label: "R2 (10G Path)", sublabel: "Cost = 10" },
          { id: "r3", x: 410, y: 195, type: "router", label: "R3 (1G Backup)", sublabel: "Cost = 100" },
          { id: "r4", x: 710, y: 125, type: "router", label: "R4 (Area 0)", sublabel: "10.50.0.0/16" }
        ],
        links: [
          { from: "r1", to: "r2", label: "Cost 10 (10Gbps)" },
          { from: "r2", to: "r4", label: "Cost 10 (10Gbps)" },
          { from: "r1", to: "r3", label: "Cost 100 (1Gbps)", dashed: true },
          { from: "r3", to: "r4", label: "Cost 100 (1Gbps)", dashed: true }
        ],
        steps: [
          { title: "1. OSPF Hello Discovery (224.0.0.5)", packetType: "route", packetLabel: "OSPF Hello", from: "r1", to: "r2", detail: "Routers form neighbor adjacencies by verifying Area ID, Hello/Dead timers, and subnet mask." },
          { title: "2. LSA Flooding (Building Identical LSDB)", packetType: "route", packetLabel: "Router LSA Type-1", from: "r4", to: "r2", detail: "R4 advertises 10.50.0.0/16 and link costs. Every router in Area 0 builds the exact same topological map (LSDB)." },
          { title: "3. SPF Calculation Selects Lowest Cost Path", packetType: "ip", packetLabel: "Best Path Cost=20", from: "r1", to: "r4", detail: "R1 runs Dijkstra SPF: R1->R2->R4 costs 20, while R1->R3->R4 costs 200. Traffic takes the 10G path via R2!" },
          { title: "4. Link Failure Triggered -> Fast Reconvergence", packetType: "route", packetLabel: "LSA Update: R2 Down", from: "r2", to: "r1", detail: "If R1-R2 fails, R1 immediately floods a new LSA and recomputes SPF to fail over to R1->R3->R4." }
        ]
      } : {
        id: "bgp-sim",
        title: "Internet BGP AS-Path Propagation & Path Selection Simulator",
        subtitle: "Autonomous Systems exchange prefix reachability across IXPs and Transit ISPs via TCP port 179.",
        width: 840, height: 250,
        nodes: [
          { id: "as64512", x: 110, y: 125, type: "router", label: "Enterprise AS64512", sublabel: "Edge BGP" },
          { id: "isp1", x: 380, y: 60, type: "cloud", label: "Tier-1 ISP A", sublabel: "AS 3356" },
          { id: "ixp", x: 380, y: 195, type: "switch", label: "Public IXP", sublabel: "Peering Fabric" },
          { id: "cdn", x: 700, y: 125, type: "server", label: "Cloud AS15169", sublabel: "198.51.100.0/24" }
        ],
        links: [
          { from: "as64512", to: "isp1", label: "Transit (AS 3356)" },
          { from: "isp1", to: "cdn", label: "Backbone" },
          { from: "as64512", to: "ixp", label: "IXP Port" },
          { from: "ixp", to: "cdn", label: "Direct Peering" }
        ],
        steps: [
          { title: "1. Cloud AS15169 Originates Prefix Advertisement", packetType: "route", packetLabel: "BGP UPDATE 198.51.100.0/24", from: "cdn", to: "isp1", detail: "AS15169 advertises 198.51.100.0/24 via eBGP (TCP 179) with AS_PATH: [15169]." },
          { title: "2. Transit ISP Prepends Its Own ASN", packetType: "route", packetLabel: "AS_PATH: [3356, 15169]", from: "isp1", to: "as64512", detail: "ISP A forwards the route to AS64512 with AS_PATH [3356, 15169] (2 AS hops)." },
          { title: "3. Direct IXP Peering Offers Shorter AS_PATH", packetType: "route", packetLabel: "AS_PATH: [15169]", from: "cdn", to: "ixp", detail: "Via the IXP peering fabric, AS64512 also learns 198.51.100.0/24 with AS_PATH [15169] (1 AS hop, zero transit cost!)." },
          { title: "4. BGP Best-Path Selection Chooses IXP Peering", packetType: "ip", packetLabel: "Traffic -> Direct IXP", from: "as64512", to: "cdn", detail: "Using Local Preference / Shortest AS_PATH, BGP routes traffic directly across the IXP rather than paying Tier-1 transit." }
        ]
      };

      createFlowSimulator(container.querySelector("#ospf-bgp-mount"), cfg);
      container.querySelectorAll("[data-p]").forEach((b) => {
        b.addEventListener("click", () => { proto = b.getAttribute("data-p"); mount(); });
      });
    }
    mount();
  }

  // --------------------------------------------------------------------------
  // 8. DNS Resolution Hierarchy Simulator
  // --------------------------------------------------------------------------
  function renderDnsSimulator(container) {
    createFlowSimulator(container, {
      id: "dns-hierarchy",
      title: "Recursive DNS Resolution Hierarchy Simulator",
      subtitle: "Follow a cold-cache lookup for www.example.com from Browser -> Resolver -> Root -> TLD -> Authoritative.",
      width: 860, height: 280,
      nodes: [
        { id: "pc", x: 95, y: 150, type: "laptop", label: "Browser/OS", sublabel: "Stub Resolver", info: "Checks browser cache, OS cache, and C:\\Windows\\System32\\drivers\\etc\\hosts before querying the recursive resolver." },
        { id: "rec", x: 300, y: 150, type: "dns", label: "Recursive Resolver", sublabel: "1.1.1.1 / ISP DNS", info: "Does the heavy lifting on behalf of the client and caches results for the record's TTL." },
        { id: "root", x: 540, y: 55, type: "dns", label: "Root Server (.)", sublabel: "13 Anycast Clusters", info: "Knows the addresses of all Top-Level Domain (.com, .org, .net) servers." },
        { id: "tld", x: 740, y: 150, type: "dns", label: ".com TLD Server", sublabel: "Verisign GTLD", info: "Knows the authoritative nameservers for example.com." },
        { id: "auth", x: 540, y: 240, type: "dns", label: "Authoritative NS", sublabel: "ns1.example.com", info: "Holds the official DNS zone file (A, AAAA, CNAME, MX, TXT) for example.com." }
      ],
      links: [
        { from: "pc", to: "rec", label: "UDP/53 or DoH" },
        { from: "rec", to: "root", label: "Query ." },
        { from: "rec", to: "tld", label: "Query .com" },
        { from: "rec", to: "auth", label: "Query example.com" }
      ],
      steps: [
        { title: "1. Recursive Query from Client to Resolver", packetType: "dns", packetLabel: "Query: A www.example.com?", from: "pc", to: "rec", detail: "Local caches miss. Client sends a recursive DNS query (UDP port 53, or encrypted HTTPS/443 via DoH) to 1.1.1.1.", headers: { "Dst Port": "UDP 53 (or DoH 443)", "RD Flag": "1 (Recursion Desired)" }, nodeStates: { pc: "Browser/OS DNS Cache: MISS\nQuerying Resolver 1.1.1.1", rec: "Received recursive query for www.example.com" } },
        { title: "2. Resolver Queries Root Nameserver (.)", packetType: "dns", packetLabel: "Who handles .com?", from: "rec", to: "root", detail: "Resolver has a cache miss too, so it asks one of the 13 Root DNS clusters for www.example.com.", headers: { "Query": "www.example.com IN A", "RD Flag": "0 (Iterative)" }, nodeStates: { rec: "Resolver Cache: MISS\nQuerying Root Server (.)", root: "Checking Root Zone delegation for .com" } },
        { title: "3. Root Returns Referral to .com TLD Servers", packetType: "dns", packetLabel: "Referral: .com TLD NS", from: "root", to: "rec", detail: "Root doesn't know the IP of example.com, but replies with NS records & glue IPs for the .com TLD servers.", headers: { "Authority": ".com NS a.gtld-servers.net", "Additional": "Glue A record" }, nodeStates: { root: "Returned .com TLD referral + glue IP", rec: "Cached .com TLD NS (TTL 172800s)" } },
        { title: "4. Resolver Queries .com TLD Server", packetType: "dns", packetLabel: "Query .com TLD", from: "rec", to: "tld", detail: "Resolver asks the .com TLD server who is authoritative for example.com.", headers: { "Query": "www.example.com IN A", "Target": "a.gtld-servers.net" }, nodeStates: { rec: "Asking .com TLD for example.com NS", tld: "Looking up example.com in .com zone" } },
        { title: "5. .com TLD Returns Authoritative NS Referral", packetType: "dns", packetLabel: "NS: ns1.example.com", from: "tld", to: "rec", detail: "TLD replies: 'Ask ns1.example.com (199.43.135.53) - it owns that domain.'", headers: { "Authority": "example.com NS ns1.example.com", "Glue": "199.43.135.53" }, nodeStates: { tld: "Returned authoritative NS referral", rec: "Learned ns1.example.com = 199.43.135.53" } },
        { title: "6. Resolver Queries Authoritative Nameserver", packetType: "dns", packetLabel: "A www.example.com?", from: "rec", to: "auth", detail: "Resolver contacts ns1.example.com directly for the A (IPv4) or AAAA (IPv6) record.", headers: { "Query": "www.example.com IN A", "Target": "199.43.135.53:53" }, nodeStates: { rec: "Querying Authoritative NS directly", auth: "Zone lookup: www.example.com IN A" } },
        { title: "7. Authoritative Server Returns IP + TTL", packetType: "dns", packetLabel: "93.184.216.34 (TTL 3600)", from: "auth", to: "rec", detail: "Authoritative NS answers: 93.184.216.34 with TTL=3600 seconds. Resolver caches it for 1 hour.", headers: { "AA Flag": "1 (Authoritative)", "Answer": "93.184.216.34", "TTL": "3600s" }, nodeStates: { auth: "Returned authoritative A record", rec: "Cached www.example.com -> 93.184.216.34 (TTL 3600)" } },
        { title: "8. Final Answer Returned to Client", packetType: "dns", packetLabel: "IP: 93.184.216.34", from: "rec", to: "pc", detail: "Client receives 93.184.216.34, caches it locally, and can now open a TCP/TLS connection to the web server!", headers: { "Answer": "93.184.216.34", "RA Flag": "1 (Recursion Avail)" }, nodeStates: { rec: "Delivered final A record to client", pc: "Windows DNS Cache: www.example.com -> 93.184.216.34\nReady for TCP/TLS!" } }
      ]
    });
  }

  // --------------------------------------------------------------------------
  // 9. NAT/PAT Translation & Stateful Firewall Decision Simulator
  // --------------------------------------------------------------------------
  function renderNatFirewallSimulator(container) {
    let dir = "outbound";
    let dstPort = "443";
    let srcIp = "192.168.10.25";
    let patEntries = [
      { priv: "192.168.10.25:52100", pub: "203.0.113.10:40001", dst: "93.184.216.34:443", state: "ESTABLISHED" }
    ];
    let verdict = "Configure packet parameters and click Evaluate Firewall & NAT to inspect security policy and PAT translation.";

    function evaluate() {
      let action = "ALLOW";
      let reason = "";
      let natText = "No NAT required";

      if (dir === "outbound") {
        if (dstPort === "23" || dstPort === "445") {
          action = "DENY";
          reason = `Security Policy Rule #204 blocks outbound insecure/lateral port TCP/${dstPort} from Corporate LAN.`;
        } else {
          action = "ALLOW";
          const mappedPort = 40000 + Math.floor(Math.random() * 900);
          patEntries.unshift({ priv: `${srcIp}:54321`, pub: `203.0.113.10:${mappedPort}`, dst: `93.184.216.34:${dstPort}`, state: "SYN_SENT -> ACTIVE" });
          if (patEntries.length > 5) patEntries.pop();
          natText = `PAT (Many-to-One Overload) translates private ${srcIp}:54321 -> public 203.0.113.10:${mappedPort} and records session in Stateful Connection Table.`;
          reason = `Rule #101 (LAN -> Untrust Web/App) PERMITS outbound TCP/${dstPort}. Return traffic will automatically be allowed by stateful inspection!`;
        }
      } else {
        // Inbound unsolicited
        if (dstPort === "443" || dstPort === "80") {
          action = "ALLOW (to DMZ VIP)";
          natText = `Destination NAT (DNAT / Port Forward) maps Public 203.0.113.10:${dstPort} -> DMZ Web Server 172.20.1.10:${dstPort}.`;
          reason = "Rule #301 permits Internet -> DMZ Web VIP only (never directly to internal Corporate LAN!).";
        } else {
          action = "DENY (Implicit Deny)";
          reason = `Unsolicited inbound TCP/${dstPort} from Internet matches no DNAT rule and has no existing entry in the Stateful Table -> Dropped & Logged.`;
        }
      }
      verdict = `[${action}] ${reason} ${natText}`;
      draw();
    }

    function draw() {
      const isDeny = verdict.startsWith("[DENY]");
      container.innerHTML = `
        <div class="sim-card">
          <div class="sim-header">
            <div class="sim-title-wrap">
              <h3><span class="pkt-badge pkt-http">SECURITY LAB</span> Stateful Firewall Policy &amp; NAT/PAT Simulator</h3>
              <p>Test how perimeter firewalls evaluate zones, stateful return traffic, PAT overload, and DMZ Destination NAT.</p>
            </div>
            <div class="sim-controls">
              <select class="sim-select" id="fw-dir">
                <option value="outbound" ${dir === "outbound" ? "selected" : ""}>Outbound (LAN -> Internet)</option>
                <option value="inbound" ${dir === "inbound" ? "selected" : ""}>Inbound (Internet -> Edge)</option>
              </select>
              <select class="sim-select" id="fw-port">
                <option value="443" ${dstPort === "443" ? "selected" : ""}>TCP 443 (HTTPS)</option>
                <option value="22" ${dstPort === "22" ? "selected" : ""}>TCP 22 (SSH)</option>
                <option value="23" ${dstPort === "23" ? "selected" : ""}>TCP 23 (Telnet)</option>
                <option value="445" ${dstPort === "445" ? "selected" : ""}>TCP 445 (SMB)</option>
                <option value="3389" ${dstPort === "3389" ? "selected" : ""}>TCP 3389 (RDP)</option>
              </select>
              <button class="sim-btn primary" id="fw-eval">Evaluate Packet</button>
            </div>
          </div>

          <div class="sim-custom-body">
            <div class="callout ${isDeny ? "warn" : "realworld"}" style="margin-bottom:14px;">
              <div class="callout-label">Firewall &amp; NAT Engine Verdict</div>
              <div>${escapeHtml(verdict)}</div>
            </div>

            <div class="data-table-wrap">
              <table class="data-table">
                <thead><tr><th>Active NAT/PAT &amp; Stateful Session Table</th><th>Translated Public Socket</th><th>Remote Destination</th><th>Session State</th></tr></thead>
                <tbody>
                  ${patEntries.map((e) => `<tr><td><code>${e.priv}</code></td><td><code>${e.pub}</code></td><td><code>${e.dst}</code></td><td><span class="pill level-beginner">${e.state}</span></td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
      container.querySelector("#fw-dir").addEventListener("change", (e) => { dir = e.target.value; });
      container.querySelector("#fw-port").addEventListener("change", (e) => { dstPort = e.target.value; });
      container.querySelector("#fw-eval").addEventListener("click", evaluate);
    }
    draw();
  }

  // --------------------------------------------------------------------------
  // 10. Website Loading Journey Simulator (https://www.example.com)
  // --------------------------------------------------------------------------
  function renderWebsiteJourneySimulator(container) {
    createFlowSimulator(container, {
      id: "website-journey",
      title: "What Happens When You Open https://www.example.com",
      subtitle: "End-to-end journey from URL entry through Wi-Fi, ARP, DNS, NAT, ISP BGP Backbone, Data Center LB, TLS 1.3, and Browser Render.",
      width: 920, height: 320,
      nodes: [
        { id: "laptop", x: 75, y: 170, type: "laptop", label: "Laptop", sublabel: "192.168.1.50", info: "Parses https://www.example.com, checks HSTS & caches, runs DNS stub, TCP/TLS stack, and HTML/DOM renderer." },
        { id: "ap", x: 185, y: 80, type: "ap", label: "Wi-Fi AP", sublabel: "802.11ax", info: "Bridges 802.11 wireless frames to 802.3 wired Ethernet frames." },
        { id: "gw", x: 295, y: 170, type: "router", label: "Home Router", sublabel: "NAT + GW .1.1", info: "Performs ARP responder on LAN, routing lookup, and PAT/NAT from 192.168.1.50 to public IP 198.51.100.44." },
        { id: "dns", x: 295, y: 55, type: "dns", label: "DNS Resolver", sublabel: "1.1.1.1", info: "Resolves www.example.com -> 93.184.216.34 via Root -> .com -> Authoritative NS." },
        { id: "isp", x: 435, y: 170, type: "cloud", label: "Access ISP", sublabel: "AS 7922", info: "Forwards packets over fiber aggregation rings to the Internet peering edge." },
        { id: "backbone", x: 580, y: 170, type: "cloud", label: "Backbone / IXP", sublabel: "BGP + DWDM", info: "Routes across Autonomous Systems and undersea/terrestrial DWDM optical fiber." },
        { id: "dc_edge", x: 720, y: 170, type: "firewall", label: "DC FW & LB", sublabel: "WAF / VIP", info: "Inspects traffic, mitigates DDoS, terminates or forwards TLS, and balances across backend servers." },
        { id: "web", x: 845, y: 170, type: "server", label: "Web Server", sublabel: "93.184.216.34:443", info: "Processes HTTP GET / request and returns 200 OK HTML/CSS/JS." }
      ],
      links: [
        { from: "laptop", to: "ap", label: "Wi-Fi 6" },
        { from: "ap", to: "gw", label: "Eth 1G" },
        { from: "gw", to: "dns", label: "DNS", dashed: true },
        { from: "gw", to: "isp", label: "FTTH Fiber" },
        { from: "isp", to: "backbone", label: "BGP Peering" },
        { from: "backbone", to: "dc_edge", label: "100G Optical" },
        { from: "dc_edge", to: "web", label: "DC Spine-Leaf" }
      ],
      steps: [
        { title: "1. URL Parse & Browser/OS Cache Check", packetType: "http", packetLabel: "Parse URL + Cache Check", from: "laptop", to: "laptop", detail: "Browser parses scheme (https), host (www.example.com), port (443), checks HSTS preload list, browser cache, and Windows DNS cache.", headers: { "Scheme": "https", "Host": "www.example.com", "Port": "443" }, nodeStates: { laptop: "HSTS Check: HTTPS Enforced\nLocal DNS Cache: MISS" } },
        { title: "2. DNS Resolution (If Cache Miss)", packetType: "dns", packetLabel: "DNS Query: www.example.com", from: "laptop", to: "dns", detail: "Laptop sends DNS query via Wi-Fi AP & Home Router to Recursive Resolver (1.1.1.1), which resolves www.example.com -> 93.184.216.34.", headers: { "Query": "A / AAAA www.example.com", "Resolved": "93.184.216.34" }, nodeStates: { laptop: "Sent DNS query to 1.1.1.1", dns: "Resolved www.example.com -> 93.184.216.34 (TTL 3600)" } },
        { title: "3. Local vs Remote Check & ARP for Default Gateway", packetType: "arp", packetLabel: "ARP: Who has 192.168.1.1?", from: "laptop", to: "gw", detail: "93.184.216.34 is outside 192.168.1.0/24, so OS must send packets to its Default Gateway (192.168.1.1) and resolves its MAC via ARP (or NDP for IPv6).", headers: { "Subnet Check": "Remote (use GW)", "ARP Target": "192.168.1.1" }, nodeStates: { laptop: "ARP Cache: 192.168.1.1 -> 00:1C:7F:11:22:33", gw: "Replied with LAN MAC 00:1C:7F:11:22:33" } },
        { title: "4. TCP 3-Way Handshake + NAT Translation", packetType: "tcp", packetLabel: "TCP SYN -> 93.184.216.34:443", from: "laptop", to: "gw", detail: "Laptop initiates TCP SYN to :443. Home Router translates source IP 192.168.1.50 -> public 198.51.100.44 via NAT/PAT.", headers: { "Src": "192.168.1.50:54210", "NAT": "198.51.100.44:40102" }, nodeStates: { laptop: "TCP State: SYN_SENT", gw: "PAT Table: 192.168.1.50:54210 <-> 198.51.100.44:40102" } },
        { title: "5. ISP & BGP Backbone Routing to Data Center", packetType: "route", packetLabel: "BGP Best Path (DWDM Fiber)", from: "isp", to: "dc_edge", detail: "ISP and Tier-1 backbone routers use BGP routing tables to forward TCP segments as light pulses over fiber-optic trunks to the destination AS.", headers: { "BGP": "AS7922 -> AS3356 -> Edge", "Media": "1550nm DWDM Fiber" }, nodeStates: { isp: "Forwarded via BGP best path", backbone: "Optical DWDM transit across IXP", dc_edge: "Packet arrived at Data Center Perimeter" } },
        { title: "6. Load Balancer & Web Server Complete TCP + TLS 1.3", packetType: "tcp", packetLabel: "SYN-ACK + TLS 1.3 Handshake", from: "web", to: "laptop", detail: "TCP handshake finishes, then TLS 1.3 negotiates ephemeral ECDHE keys and verifies the server's X.509 certificate before sending HTTP.", headers: { "TCP": "ESTABLISHED", "TLS": "1.3 AES-256-GCM" }, nodeStates: { web: "TCP ESTABLISHED + TLS 1.3 Session Ready", laptop: "Verified X.509 cert & derived TLS session keys" } },
        { title: "7. Encrypted HTTP/2 GET / Request Sent", packetType: "http", packetLabel: "TLS[GET / HTTP/2]", from: "laptop", to: "web", detail: "Browser sends the encrypted HTTP GET request through the Wi-Fi AP, Router, ISP, Backbone, and Data Center Load Balancer.", headers: { "Method": "GET / HTTP/2", "Host": "www.example.com" }, nodeStates: { laptop: "Sent encrypted HTTP/2 GET /", web: "Decrypted GET /, executing request handler" } },
        { title: "8. Server Responds 200 OK & Browser Renders Page", packetType: "http", packetLabel: "TLS[200 OK HTML/CSS/JS]", from: "web", to: "laptop", detail: "Web server returns 200 OK HTML. Browser decrypts payload, builds DOM/CSSOM, fetches sub-resources, and paints the page!", headers: { "Status": "200 OK", "Content-Type": "text/html" }, nodeStates: { web: "Returned 200 OK HTML payload", laptop: "DOM + CSSOM -> Layout -> Page Rendered!" } }
      ]
    });
  }

  // --------------------------------------------------------------------------
  // 11. Wi-Fi Roaming & Channel Interference Simulator
  // --------------------------------------------------------------------------
  function renderWifiSimulator(container) {
    let posX = 28; // 10..90 percentage along floorplan
    let band = "5"; // 2.4 or 5 or 6

    function calcWifi(distPct, b) {
      const atten = b === "2.4" ? 0.42 : (b === "5" ? 0.62 : 0.78);
      const rssi = Math.round(-36 - distPct * atten);
      const snr = Math.max(5, 95 + rssi);
      const rate = rssi > -55 ? (b === "2.4" ? "286 Mbps" : "1200 Mbps") : (rssi > -70 ? (b === "2.4" ? "144 Mbps" : "600 Mbps") : "54 Mbps");
      return { rssi, snr, rate };
    }

    function draw() {
      const d1 = Math.abs(posX - 20);
      const d2 = Math.abs(posX - 80);
      const s1 = calcWifi(d1, band);
      const s2 = calcWifi(d2, band);
      const connectedAp = s1.rssi >= s2.rssi ? "AP-1 (Ch 36)" : "AP-2 (Ch 149)";
      const channelsNote = band === "2.4"
        ? "2.4 GHz only has 3 non-overlapping 20 MHz channels (1, 6, 11) - prone to neighbor & Bluetooth interference, but longest wall penetration."
        : (band === "5"
          ? "5 GHz offers 20+ non-overlapping channels (e.g., 36, 40, 44, 48, 149-165) for high throughput and clean enterprise cells."
          : "6 GHz (Wi-Fi 6E / Wi-Fi 7) opens 1,200 MHz of clean spectrum with ultra-wide 160/320 MHz channels and zero legacy congestion.");

      container.innerHTML = `
        <div class="sim-card">
          <div class="sim-header">
            <div class="sim-title-wrap">
              <h3><span class="pkt-badge pkt-udp">WIRELESS LAB</span> Wi-Fi Roaming, Signal Strength (RSSI) &amp; Band Simulator</h3>
              <p>Walk the client laptop across the office floor and switch RF bands (2.4 / 5 / 6 GHz) to observe roaming and throughput.</p>
            </div>
            <div class="sim-controls">
              <select class="sim-select" id="wf-band">
                <option value="2.4" ${band === "2.4" ? "selected" : ""}>2.4 GHz (Long Range)</option>
                <option value="5" ${band === "5" ? "selected" : ""}>5 GHz (Enterprise Balanced)</option>
                <option value="6" ${band === "6" ? "selected" : ""}>6 GHz (Wi-Fi 6E Ultra-Fast)</option>
              </select>
            </div>
          </div>

          <div class="sim-stage">
            <svg class="sim-svg" viewBox="0 0 860 220">
              <circle cx="172" cy="70" r="140" fill="rgba(34,211,238,0.08)" stroke="#22d3ee" stroke-dasharray="4 4"/>
              <circle cx="688" cy="70" r="140" fill="rgba(168,85,247,0.08)" stroke="#a855f7" stroke-dasharray="4 4"/>
              <g transform="translate(172,70)">${NP.SimEngine.deviceIconSVG("ap")}<text y="34" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">AP-1 (Ch ${band === "2.4" ? "1" : "36"})</text></g>
              <g transform="translate(688,70)">${NP.SimEngine.deviceIconSVG("ap")}<text y="34" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">AP-2 (Ch ${band === "2.4" ? "11" : "149"})</text></g>
              <line x1="${posX * 8.6}" y1="165" x2="${s1.rssi >= s2.rssi ? 172 : 688}" y2="70" stroke="#34d399" stroke-width="2.5" stroke-dasharray="5 3"/>
              <g transform="translate(${posX * 8.6},165)">
                ${NP.SimEngine.deviceIconSVG("laptop")}
                <text y="32" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Roaming Client -> ${connectedAp}</text>
              </g>
            </svg>
          </div>

          <div class="sim-custom-body">
            <div style="margin-bottom:14px;">
              <label style="display:flex;justify-content:space-between;font-size:0.86rem;font-weight:600;margin-bottom:6px;">
                <span>Walk Client Across Office Hallway (Near AP-1 <---> Near AP-2)</span>
                <code>Position: ${posX}%</code>
              </label>
              <input type="range" id="wf-slider" min="10" max="90" value="${posX}" style="width:100%;accent-color:var(--cyan-400);"/>
            </div>
            <div class="stats-grid" style="margin-bottom:12px;">
              <div class="stat-card"><div class="stat-label">Associated AP</div><div class="stat-value" style="font-size:1.15rem;color:var(--emerald-400)">${connectedAp}</div><div class="stat-sub">802.11r Fast BSS Transition</div></div>
              <div class="stat-card"><div class="stat-label">AP-1 Signal (RSSI)</div><div class="stat-value" style="font-size:1.15rem">${s1.rssi} dBm</div><div class="stat-sub">PHY Rate: ${s1.rate}</div></div>
              <div class="stat-card"><div class="stat-label">AP-2 Signal (RSSI)</div><div class="stat-value" style="font-size:1.15rem">${s2.rssi} dBm</div><div class="stat-sub">PHY Rate: ${s2.rate}</div></div>
            </div>
            <div class="callout tech"><div class="callout-label">RF Band Physics (${band} GHz)</div>${channelsNote}</div>
          </div>
        </div>
      `;

      container.querySelector("#wf-slider").addEventListener("input", (e) => { posX = parseInt(e.target.value, 10); draw(); });
      container.querySelector("#wf-band").addEventListener("change", (e) => { band = e.target.value; draw(); });
    }

    draw();
  }

  // --------------------------------------------------------------------------
  // 12. Enterprise, Data Center & Cloud Topology Explorer
  // --------------------------------------------------------------------------
  function renderEnterpriseExplorer(container) {
    let view = "campus";
    let selected = "core";

    const topologies = {
      campus: {
        title: "Enterprise 3-Tier Campus & Firewall Edge",
        items: [
          { id: "edge", name: "Perimeter NGFW + WAN Edge", role: "North-South Security, BGP/SD-WAN, IPsec VPN, DMZ termination", protocols: "BGP, IPsec, NAT, TLS Inspection" },
          { id: "core", name: "Redundant Core Layer (VSS/StackWise)", role: "High-speed L3 packet switching between campus buildings & Data Center", protocols: "OSPF, ECMP, 40G/100G Fiber" },
          { id: "dist", name: "Distribution Layer Switches", role: "Policy enforcement, Inter-VLAN SVIs, HSRP/VRRP default gateways, RSTP root", protocols: "HSRP/VRRP, OSPF, ACLs, LACP" },
          { id: "access", name: "Access Layer (PoE+ Switches & APs)", role: "Connects endpoints, phones, and APs; enforces 802.1X NAC & Port Security", protocols: "802.1Q, 802.1X, PoE+, DHCP Snooping" }
        ]
      },
      dc: {
        title: "Modern Data Center Spine-Leaf (VXLAN / EVPN)",
        items: [
          { id: "spine", name: "Spine Switches (Non-Blocking Fabric)", role: "Pure L3 high-bandwidth fabric interconnecting every Leaf with equal hops (ECMP)", protocols: "eBGP/OSPF Underlay, ECMP, 100G/400G" },
          { id: "leaf", name: "Top-of-Rack (ToR) Leaf Switches", role: "VTEP endpoints encapsulating L2 frames inside L3 UDP packets (VXLAN) across the fabric", protocols: "VXLAN, MP-BGP EVPN, MLAG/vPC" },
          { id: "lb", name: "Application Load Balancers & East-West FW", role: "Distributes VIP traffic across microservices and enforces micro-segmentation", protocols: "HTTP/2, gRPC, TLS Offload, Health Checks" },
          { id: "srv", name: "Bare-Metal & Kubernetes Compute Racks", role: "Dual-homed 25G/100G NICs bonded with LACP for zero single points of failure", protocols: "LACP 802.3ad, CNI Overlay, iSCSI/NVMe-oF" }
        ]
      },
      cloud: {
        title: "Multi-Region Hybrid Cloud VPC (AWS / Azure / GCP)",
        items: [
          { id: "tgw", name: "Transit Gateway / Cloud Router + Direct Connect", role: "Connects On-Premises HQ to multiple VPCs/VNets via private fiber or IPsec VPN", protocols: "BGP over Direct Connect / ExpressRoute, IPsec" },
          { id: "pub", name: "Public Subnet (ALB + NAT Gateway + IGW)", role: "Routes 0.0.0.0/0 to Internet Gateway (IGW); hosts public load balancers & NAT Gateways", protocols: "IGW, NAT GW, Route Tables, NACLs" },
          { id: "priv", name: "Private App Subnet (Security Groups)", role: "No direct public IP; reaches Internet outbound only via NAT Gateway, locked by stateful SGs", protocols: "Stateful Security Groups, Private DNS" },
          { id: "db", name: "Isolated Data Subnet", role: "Zero Internet route; accessible only from Private App Subnet on DB ports (5432/3306)", protocols: "VPC Peering, PrivateLink / Private Endpoint" }
        ]
      }
    };

    function draw() {
      const t = topologies[view];
      const item = t.items.find((x) => x.id === selected) || t.items[0];
      container.innerHTML = `
        <div class="sim-card">
          <div class="sim-header">
            <div class="sim-title-wrap">
              <h3><span class="pkt-badge pkt-ip">ARCHITECTURE</span> Enterprise, Data Center &amp; Cloud Topology Explorer</h3>
              <p>Switch architectures and click any architectural layer to inspect protocols, redundancy, and design rationale.</p>
            </div>
            <div class="sim-controls">
              <button class="sim-btn ${view === "campus" ? "primary" : ""}" data-v="campus">3-Tier Campus</button>
              <button class="sim-btn ${view === "dc" ? "primary" : ""}" data-v="dc">Spine-Leaf DC</button>
              <button class="sim-btn ${view === "cloud" ? "primary" : ""}" data-v="cloud">Cloud VPC</button>
            </div>
          </div>
          <div class="sim-custom-body">
            <div style="font-weight:700;margin-bottom:12px;color:var(--cyan-400);">${t.title}</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-bottom:16px;">
              ${t.items.map((it) => `
                <button class="ent-node" data-id="${it.id}" style="padding:14px;border-radius:10px;text-align:left;background:${it.id === item.id ? "rgba(59,130,246,0.18)" : "var(--bg-surface-2)"};border:1.5px solid ${it.id === item.id ? "#22d3ee" : "var(--border)"};">
                  <div style="font-weight:700;font-size:0.9rem;margin-bottom:4px;">${it.name}</div>
                  <div style="font-family:monospace;font-size:0.74rem;color:var(--cyan-400);">${it.protocols}</div>
                </button>
              `).join("")}
            </div>
            <div class="callout tech">
              <div class="callout-label">Architecture Deep Dive - ${item.name}</div>
              <div style="margin-bottom:6px;"><strong>Responsibility:</strong> ${item.role}</div>
              <div><strong>Key Protocols &amp; Technologies:</strong> <code>${item.protocols}</code></div>
            </div>
          </div>
        </div>
      `;
      container.querySelectorAll("[data-v]").forEach((b) => {
        b.addEventListener("click", () => { view = b.getAttribute("data-v"); selected = topologies[view].items[0].id; draw(); });
      });
      container.querySelectorAll(".ent-node").forEach((b) => {
        b.addEventListener("click", () => { selected = b.getAttribute("data-id"); draw(); });
      });
    }
    draw();
  }

  // --------------------------------------------------------------------------
  // 13. Enterprise NOC Dashboard & Interactive CLI Troubleshooting Challenge
  // --------------------------------------------------------------------------
  function renderNocTroubleshootSimulator(container) {
    const tickets = [
      {
        id: "INC-1042",
        title: "Ticket 1: Finance PC cannot reach Internal ERP Server (10.30.0.50)",
        symptom: "User at 10.10.30.25 reports ERP timeout. Local gateway 10.10.30.1 is reachable, and ping to 10.30.0.50 works!",
        cmds: {
          "ping 10.30.0.50": "Reply from 10.30.0.50: bytes=32 time=2ms TTL=63 (ICMP works!)",
          "dig erp.corp.local": "; <<>> DiG <<>> erp.corp.local\n;; connection timed out; no servers could be reached (Configured DNS: 10.99.99.99 - UNREACHABLE!)",
          "ipconfig": "IPv4: 10.10.30.25/24 | Gateway: 10.10.30.1 | DNS: 10.99.99.99",
          "traceroute 10.30.0.50": "1  10.10.30.1 (1 ms)\n2  10.30.0.50 (2 ms)"
        },
        options: [
          "Default gateway is misconfigured",
          "DNS Server IP in DHCP scope points to unreachable 10.99.99.99",
          "Switch port is in the wrong VLAN",
          "Duplex mismatch on ERP server NIC"
        ],
        correct: 1,
        fixExplain: "ICMP ping to the IP 10.30.0.50 succeeded, proving L1-L3 connectivity works. `dig` timed out because the DHCP scope handed out a decommissioned DNS IP (10.99.99.99). Updating DNS to 10.10.10.2 resolves the outage."
      },
      {
        id: "INC-1087",
        title: "Ticket 2: Newly Deployed Floor-3 Switch Port Cannot Communicate",
        symptom: "HR laptop plugged into SW3 Gi0/8 gets APIPA 169.254.44.12 and cannot reach the gateway 10.10.20.1.",
        cmds: {
          "ipconfig": "IPv4: 169.254.44.12/16 (APIPA - DHCP Failed) | Gateway: (none)",
          "show vlan brief": "VLAN 10 IT: Gi0/1-4\nVLAN 20 HR: Gi0/5-7\nVLAN 999 BLACKHOLE: Gi0/8 (Shut/Unused!)",
          "show interface Gi0/8": "Gi0/8 is up, line protocol is up (connected), Full-duplex, 1000Mb/s",
          "ping 10.10.20.1": "PING: transmit failed. General failure (No valid IP)."
        },
        options: [
          "Layer 1 cable is unplugged",
          "Access port Gi0/8 is assigned to VLAN 999 instead of VLAN 20 (HR)",
          "BGP route advertisement missing",
          "Firewall blocked TCP port 443"
        ],
        correct: 1,
        fixExplain: "Physical link is Up/Up (1000Mb/s Full), ruling out L1. However, `show vlan brief` shows Gi0/8 in VLAN 999 so DHCP broadcasts never reached VLAN 20. Moving Gi0/8 to `switchport access vlan 20` fixes DHCP and connectivity."
      },
      {
        id: "INC-1105",
        title: "Ticket 3: Branch Office Cannot Reach HQ Subnet 10.50.0.0/16",
        symptom: "Branch users (10.80.1.0/24) can browse the Internet, but traffic to HQ subnet 10.50.0.0/16 drops after 1 hop.",
        cmds: {
          "traceroute 10.50.1.10": "1  10.80.1.1 (Branch-R1) 1ms\n2  203.0.113.1 (Public ISP!) 9ms -> * * * Request timed out",
          "show ip route": "0.0.0.0/0 -> 203.0.113.1 (ISP)\n10.80.1.0/24 -> Connected\n(Missing 10.50.0.0/16 route over IPsec Tunnel0!)",
          "ping 8.8.8.8": "Reply from 8.8.8.8: time=12ms (Internet works)"
        },
        options: [
          "Branch-R1 lacks the route for 10.50.0.0/16 via Tunnel0, falling back to 0.0.0.0/0 ISP",
          "Branch switch has a STP loop",
          "NAT overload exhausted public ports",
          "MTU on client laptop is too small"
        ],
        correct: 0,
        fixExplain: "Traceroute reveals traffic to private IP 10.50.1.10 leaked out to the public ISP (203.0.113.1) because Branch-R1's routing table lacked an OSPF/static route for 10.50.0.0/16 via Tunnel0, so Longest Prefix Match fell back to the 0.0.0.0/0 default route."
      }
    ];

    let tIdx = 0;
    let terminalLog = "Select a diagnostic command below to investigate the incident.\n";
    let fixedMap = {};

    function draw() {
      const t = tickets[tIdx];
      const isFixed = !!fixedMap[t.id];
      const healthPct = Math.round(((Object.keys(fixedMap).length + 7) / 10) * 100);

      container.innerHTML = `
        <div class="sim-card">
          <div class="sim-header">
            <div class="sim-title-wrap">
              <h3><span class="pkt-badge pkt-icmp">NOC &amp; CLI LAB</span> Enterprise NOC Dashboard &amp; Troubleshooting Simulator</h3>
              <p>Inspect live telemetry, run CLI diagnostic tools, and resolve broken network tickets.</p>
            </div>
            <div class="sim-controls">
              ${tickets.map((tk, i) => `<button class="sim-btn ${i === tIdx ? "primary" : ""}" data-t="${i}">${tk.id} ${fixedMap[tk.id] ? "OK" : ""}</button>`).join("")}
            </div>
          </div>

          <div class="sim-custom-body">
            <!-- NOC Telemetry Strip -->
            <div class="stats-grid" style="margin-bottom:14px;">
              <div class="stat-card"><div class="stat-label">Fleet Health</div><div class="stat-value" style="color:${isFixed ? "var(--emerald-400)" : "var(--amber-400)"}">${healthPct}%</div><div class="stat-sub">${Object.keys(fixedMap).length}/${tickets.length} lab incidents resolved</div></div>
              <div class="stat-card"><div class="stat-label">Core Utilization</div><div class="stat-value">42%</div><div class="stat-sub">100G Uplinks Up/Up</div></div>
              <div class="stat-card"><div class="stat-label">WAN Latency</div><div class="stat-value">14 ms</div><div class="stat-sub">0.01% Packet Loss</div></div>
              <div class="stat-card"><div class="stat-label">Active Alert</div><div class="stat-value" style="font-size:1.05rem;color:${isFixed ? "var(--emerald-400)" : "var(--rose-400)"}">${isFixed ? "CLEARED" : t.id}</div><div class="stat-sub">${isFixed ? "SLA Restored" : "Action Required"}</div></div>
            </div>

            <div class="callout warn" style="margin-bottom:12px;">
              <div class="callout-label">${t.title}</div>
              <div>${escapeHtml(t.symptom)}</div>
            </div>

            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;">
              ${Object.keys(t.cmds).map((cmd) => `<button class="sim-btn" data-cmd="${escapeHtml(cmd)}">$ ${escapeHtml(cmd)}</button>`).join("")}
            </div>

            <div class="cli-box" style="margin-bottom:14px;min-height:110px;">${escapeHtml(terminalLog)}</div>

            <div style="font-weight:700;font-size:0.9rem;margin-bottom:8px;">Identify the Root Cause &amp; Apply Fix:</div>
            <div class="quiz-options">
              ${t.options.map((opt, idx) => `
                <button class="quiz-opt ${isFixed && idx === t.correct ? "correct" : ""}" data-ans="${idx}">${escapeHtml(opt)}</button>
              `).join("")}
            </div>
            <div id="noc-feedback">
              ${isFixed ? `<div class="quiz-feedback"><strong style="color:var(--emerald-400)">OK Incident Resolved:</strong> ${escapeHtml(t.fixExplain)}</div>` : ""}
            </div>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-t]").forEach((b) => {
        b.addEventListener("click", () => {
          tIdx = parseInt(b.getAttribute("data-t"), 10);
          terminalLog = `Loaded ${tickets[tIdx].id}. Run CLI commands above to gather evidence.\n`;
          draw();
        });
      });

      container.querySelectorAll("[data-cmd]").forEach((b) => {
        b.addEventListener("click", () => {
          const cmd = b.getAttribute("data-cmd");
          terminalLog += `\n$ ${cmd}\n${t.cmds[cmd]}\n`;
          draw();
        });
      });

      container.querySelectorAll("[data-ans]").forEach((b) => {
        b.addEventListener("click", () => {
          const pick = parseInt(b.getAttribute("data-ans"), 10);
          if (pick === t.correct) {
            fixedMap[t.id] = true;
            draw();
          } else {
            b.classList.add("wrong");
            container.querySelector("#noc-feedback").innerHTML = `<div class="quiz-feedback"><strong style="color:var(--rose-400)">X Incorrect Diagnosis:</strong> Run the CLI commands above and compare the actual evidence before applying a fix.</div>`;
          }
        });
      });
    }

    draw();
  }

  // --------------------------------------------------------------------------
  // 14. Global Internet Infrastructure & Fiber-Optic DWDM Simulator
  // --------------------------------------------------------------------------
  function renderFiberInternetSimulator(container) {
    let mode = "global";
    function mount() {
      const isGlobal = mode === "global";
      container.innerHTML = `
        <div class="tab-strip" style="margin-bottom:10px;">
          <button class="tab-btn ${isGlobal ? "active" : ""}" data-fm="global">Global Internet &amp; Undersea Cables</button>
          <button class="tab-btn ${!isGlobal ? "active" : ""}" data-fm="dwdm">Fiber-Optic DWDM Light Physics</button>
        </div>
        <div id="fiber-mount"></div>
      `;

      const cfg = isGlobal ? {
        id: "global-internet",
        title: "Global Internet Backbone, IXPs & Submarine Fiber Simulator",
        subtitle: "Trace how packets traverse Access ISPs, Internet Exchange Points (IXPs), Tier-1 Backbones, and Subsea Repeaters.",
        width: 880, height: 270,
        nodes: [
          { id: "nyc", x: 100, y: 135, type: "router", label: "New York POP", sublabel: "AS 174 / 60G Edge", info: "Tier-1 Point of Presence and Equinix NY IXP where regional ISPs peer." },
          { id: "cls_us", x: 270, y: 135, type: "switch", label: "US Landing Station", sublabel: "Subsea Terminal", info: "Converts metro optical wavelengths onto armored submarine repeatered fiber cables." },
          { id: "rep", x: 455, y: 135, type: "cloud", label: "Atlantic Subsea Cable", sublabel: "EDFA Repeaters (60km)", info: "Optical amplifiers (EDFAs) boost 1550nm laser pulses every ~60 km using ~10kV DC power feed." },
          { id: "cls_eu", x: 640, y: 135, type: "switch", label: "UK/EU Landing", sublabel: "Bude / Cornwall", info: "Terminates transatlantic cable and hands off to European terrestrial DWDM rings." },
          { id: "lon", x: 790, y: 135, type: "server", label: "London DC (LINX)", sublabel: "RTT ~68 ms", info: "Data center connected to London Internet Exchange (LINX). Speed of light in silica glass (~200,000 km/s) sets the physical floor on latency." }
        ],
        links: [
          { from: "nyc", to: "cls_us", label: "Metro SMF" },
          { from: "cls_us", to: "rep", label: "Subsea Armored" },
          { from: "rep", to: "cls_eu", label: "5,500 km Ocean" },
          { from: "cls_eu", to: "lon", label: "100G/400G DWDM" }
        ],
        steps: [
          { title: "1. Regional ISP Hands Off at IXP / Tier-1 POP", packetType: "route", packetLabel: "BGP Path -> LINX", from: "nyc", to: "cls_us", detail: "Your packet leaves New York via BGP peering toward the transatlantic cable landing station." },
          { title: "2. Optical Transponder Encodes Bits into DWDM Wavelengths", packetType: "http", packetLabel: "1550nm Laser Pulse", from: "cls_us", to: "rep", detail: "A coherent optical transceiver modulates bits onto 100+ distinct laser wavelengths (DWDM) inside a hair-thin single-mode glass core." },
          { title: "3. EDFA Optical Repeaters Boost Light Mid-Ocean", packetType: "http", packetLabel: "Amplified Light (No O-E-O)", from: "rep", to: "cls_eu", detail: "Every 60-80 km on the seabed, Erbium-Doped Fiber Amplifiers amplify weakened light directly in the optical domain without converting back to electricity." },
          { title: "4. Packet Arrives at London Data Center (~34ms one-way)", packetType: "ip", packetLabel: "Delivered to London DC", from: "cls_eu", to: "lon", detail: "Even at ~200,000 km/s in glass fiber (c / 1.47 refractive index), 5,500 km imposes ~28-34 ms one-way propagation delay (~68 ms RTT)." }
        ]
      } : {
        id: "dwdm-physics",
        title: "Single-Mode Fiber & DWDM Multiplexing Simulator",
        subtitle: "See how 1530nm-1565nm C-Band wavelengths carry terabits simultaneously through total internal reflection.",
        width: 860, height: 240,
        nodes: [
          { id: "tx1", x: 100, y: 65, type: "server", label: "Ch 1 (1550.12nm)", sublabel: "400G Client A" },
          { id: "tx2", x: 100, y: 175, type: "server", label: "Ch 2 (1550.92nm)", sublabel: "400G Client B" },
          { id: "mux", x: 320, y: 120, type: "switch", label: "Optical MUX", sublabel: "Combines lambda 1 + lambda 2" },
          { id: "demux", x: 580, y: 120, type: "switch", label: "Optical DEMUX", sublabel: "Splits lambda 1 / lambda 2" },
          { id: "rx", x: 775, y: 120, type: "router", label: "Remote Core POP", sublabel: "Up to 32+ Tbps" }
        ],
        links: [
          { from: "tx1", to: "mux", label: "lambda 1" },
          { from: "tx2", to: "mux", label: "lambda 2" },
          { from: "mux", to: "demux", label: "Single 9um Core SMF", color: "#22d3ee" },
          { from: "demux", to: "rx", label: "Separated Channels" }
        ],
        steps: [
          { title: "1. Transceivers Generate Distinct Laser Colors", packetType: "http", packetLabel: "lambda 1 = 1550.12 nm", from: "tx1", to: "mux", detail: "Each SFP/QSFP-DD optical transceiver converts electrical 1s and 0s into a precise infrared wavelength." },
          { title: "2. Second Channel Uses Adjacent Wavelength", packetType: "tcp", packetLabel: "lambda 2 = 1550.92 nm", from: "tx2", to: "mux", detail: "A second stream uses a different wavelength separated by 100 GHz (0.8 nm) so the light waves do not interfere." },
          { title: "3. DWDM Multiplexes 96+ Wavelengths Down One Glass Strand", packetType: "dns", packetLabel: "lambda 1 + lambda 2 Combined!", from: "mux", to: "demux", detail: "Total Internal Reflection traps laser pulses inside the 9-micron Single-Mode core for 80+ km spans." },
          { title: "4. Optical DEMUX Separates Channels at Destination", packetType: "ip", packetLabel: "Clean 400G Streams", from: "demux", to: "rx", detail: "Prism/AWG grating separates each wavelength back to its dedicated receiver port without upgrading buried fiber." }
        ]
      };

      createFlowSimulator(container.querySelector("#fiber-mount"), cfg);
      container.querySelectorAll("[data-fm]").forEach((b) => {
        b.addEventListener("click", () => { mode = b.getAttribute("data-fm"); mount(); });
      });
    }
    mount();
  }

  // --------------------------------------------------------------------------
  // 15. Beginner-Friendly Home, Office & Topology Visual Explorer
  // --------------------------------------------------------------------------
  function renderHomeOfficeIntroExplorer(container) {
    let scene = "home";
    let pickedId = "router";

    const scenes = {
      home: {
        title: "Everyday Home Network (How Your Devices Get Online)",
        subtitle: "Click any device in a typical home setup to see what it does in plain English.",
        items: [
          { id: "laptop", name: "Laptop & Phone (Clients)", role: "Your everyday devices that request web pages, stream video, or print documents.", detail: "They connect wirelessly via Wi-Fi (or with an Ethernet cable) to your home router." },
          { id: "router", name: "Home Wi-Fi Router (All-in-One)", role: "The traffic director of your home. It shares your single Internet connection with all your devices.", detail: "Inside one box, it acts as a Wi-Fi Access Point (wireless), a small Switch (wired LAN ports), and a Router (gateway to your ISP)." },
          { id: "modem", name: "Modem / ONT (ISP Bridge)", role: "Translates the signal from your Internet provider's street cable or fiber into standard Ethernet for your router.", detail: "Think of it as a language translator between your ISP's line and your home network." },
          { id: "internet", name: "The Internet (ISP & Websites)", role: "Millions of interconnected networks worldwide hosting websites, video servers, and cloud apps.", detail: "Your router sends requests here when a website is not on your local home network." }
        ]
      },
      office: {
        title: "Small Office Network (Switches, Access Points & Servers)",
        subtitle: "See how a growing company connects 50+ desks, ceiling Wi-Fi, printers, and shared servers.",
        items: [
          { id: "desks", name: "Workstations & Printers", role: "Employee computers plug into wall jacks wired back to a central switch, while phones/laptops use Wi-Fi.", detail: "Wired connections give desktops fast, steady speeds; wireless gives meeting rooms mobility." },
          { id: "switch", name: "Network Switch (Central Hub)", role: "Connects all wired computers, printers, servers, and ceiling Wi-Fi Access Points inside the office.", detail: "Unlike a simple splitter, a switch learns where each device sits and sends data only to the right desk." },
          { id: "ap", name: "Ceiling Wi-Fi Access Point", role: "Broadcasts the office Wi-Fi signal and bridges wireless laptops onto the wired office switch.", detail: "Large offices place multiple Access Points across ceilings so Wi-Fi stays strong in every room." },
          { id: "server", name: "Local File Server + Office Router", role: "The file server stores shared company documents; the office router/firewall connects the whole office safely to the Internet.", detail: "Even if the Internet goes down, employees can still print and open files on the local server!" }
        ]
      },
      topologies: {
        title: "Network Topologies (How Networks Are Shaped)",
        subtitle: "Click any topology shape to understand how devices are wired and what happens if a cable breaks.",
        items: [
          { id: "star", name: "Star Topology (Most Common Today)", role: "Every computer plugs into one central Switch. Used in almost all modern homes and offices.", detail: "Strength: If one cable breaks, only that single computer goes offline. Weakness: If the central switch loses power, devices on it lose connection." },
          { id: "mesh", name: "Mesh Topology (Maximum Reliability)", role: "Devices or core routers have multiple backup paths between them (Full Mesh or Partial Mesh).", detail: "Strength: If one link is cut, traffic automatically takes another path. Weakness: Needs many cables, so used mostly in core networks and Data Centers." },
          { id: "ring", name: "Ring Topology (Closed Loop)", role: "Each node connects to two neighbors forming a circle; data travels around the ring.", detail: "Used in some city fiber rings (dual-ring designs survive a cut by looping traffic the other way)." },
          { id: "bus", name: "Bus Topology (Historical / Legacy)", role: "All computers tapped into one shared backbone cable with terminators at both ends.", detail: "Simple in the 1980s, but if the main cable broke anywhere, the entire network went down." }
        ]
      }
    };

    function draw() {
      const sc = scenes[scene];
      const active = sc.items.find((x) => x.id === pickedId) || sc.items[0];
      container.innerHTML = `
        <div class="sim-card">
          <div class="sim-header">
            <div class="sim-title-wrap">
              <h3><span class="pkt-badge pkt-dns">STARTER LAB</span> Home, Office &amp; Topology Visual Explorer</h3>
              <p>${escapeHtml(sc.subtitle)}</p>
            </div>
            <div class="sim-controls">
              <button class="sim-btn ${scene === "home" ? "primary" : ""}" data-sc="home">Home Network</button>
              <button class="sim-btn ${scene === "office" ? "primary" : ""}" data-sc="office">Office Network</button>
              <button class="sim-btn ${scene === "topologies" ? "primary" : ""}" data-sc="topologies">Topologies</button>
            </div>
          </div>
          <div class="sim-custom-body">
            <div style="font-weight:700;margin-bottom:12px;color:var(--cyan-400);">${escapeHtml(sc.title)}</div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(195px,1fr));gap:10px;margin-bottom:16px;">
              ${sc.items.map((it) => `
                <button class="intro-pick" data-id="${it.id}" style="padding:14px;border-radius:10px;text-align:left;background:${it.id === active.id ? "rgba(16,185,129,0.16)" : "var(--bg-surface-2)"};border:1.5px solid ${it.id === active.id ? "#34d399" : "var(--border)"};">
                  <div style="font-weight:700;font-size:0.92rem;margin-bottom:4px;">${escapeHtml(it.name)}</div>
                  <div style="font-size:0.78rem;color:var(--text-secondary);">Click to inspect</div>
                </button>
              `).join("")}
            </div>
            <div class="callout realworld">
              <div class="callout-label">Plain-English Explanation - ${escapeHtml(active.name)}</div>
              <div style="margin-bottom:6px;"><strong>What it does:</strong> ${escapeHtml(active.role)}</div>
              <div style="color:var(--text-secondary);"><strong>How it fits in:</strong> ${escapeHtml(active.detail)}</div>
            </div>
          </div>
        </div>
      `;
      container.querySelectorAll("[data-sc]").forEach((b) => {
        b.addEventListener("click", () => {
          scene = b.getAttribute("data-sc");
          pickedId = scenes[scene].items[0].id;
          draw();
        });
      });
      container.querySelectorAll(".intro-pick").forEach((b) => {
        b.addEventListener("click", () => {
          pickedId = b.getAttribute("data-id");
          draw();
        });
      });
    }
    draw();
  }

  // Registry of all labs
  const LABS = {
    home_office_intro: { title: "Home, Office & Topology Visual Explorer", category: "Beginner", render: renderHomeOfficeIntroExplorer },
    osi_explorer: { title: "OSI 7-Layer & Encapsulation Simulator", category: "Fundamentals", render: renderOsiSimulator },
    switch_mac_vlan: { title: "Switch MAC Learning & VLAN Simulator", category: "Switching", render: renderSwitchVlanSimulator },
    subnet_calc: { title: "IPv4 Subnetting Calculator & Drill", category: "Addressing", render: renderSubnetCalculator },
    tcp_handshake: { title: "TCP 3-Way Handshake & Retransmission Lab", category: "Transport", render: renderTcpSimulator },
    arp_dhcp: { title: "DHCP DORA & ARP Resolution Simulator", category: "Core Services", render: renderArpDhcpSimulator },
    routing_lpm: { title: "Routing Table LPM & Multi-Hop Journey", category: "Routing", render: renderRoutingSimulator },
    ospf_bgp: { title: "OSPF SPF & Internet BGP Propagation", category: "Routing", render: renderOspfBgpSimulator },
    dns_hierarchy: { title: "DNS Resolution Hierarchy Simulator", category: "Internet", render: renderDnsSimulator },
    nat_firewall: { title: "Stateful Firewall & NAT/PAT Simulator", category: "Security", render: renderNatFirewallSimulator },
    website_journey: { title: "Website Loading Journey (https://www.example.com)", category: "Internet", render: renderWebsiteJourneySimulator },
    fiber_internet: { title: "Global Internet Backbone & DWDM Fiber Lab", category: "Internet", render: renderFiberInternetSimulator },
    wifi_roaming: { title: "Wi-Fi Roaming & RF Band Simulator", category: "Wireless", render: renderWifiSimulator },
    enterprise_arch: { title: "Enterprise, Spine-Leaf DC & Cloud VPC Explorer", category: "Enterprise", render: renderEnterpriseExplorer },
    noc_troubleshoot: { title: "NOC Operations & CLI Troubleshooting Lab", category: "Operations", render: renderNocTroubleshootSimulator }
  };

  NP.Labs = LABS;
})(window.NetPortal);
