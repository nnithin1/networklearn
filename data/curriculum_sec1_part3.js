/* ==========================================================================
   Section 1 (Part 3): Modules 9 - 12
   ========================================================================== */
window.NetPortal = window.NetPortal || {};
window.NetPortal.Modules = window.NetPortal.Modules || [];

window.NetPortal.Modules.push(
  {
    id: "s1-m9",
    sectionId: "sec1",
    number: 9,
    title: "Essential Network Protocols & Services",
    level: "Intermediate",
    duration: "55 min",
    summary: "Master the core protocol suite powering every network: ARP, DHCP, DNS, HTTP/HTTPS/TLS, SSH/Telnet, FTP/SFTP, SMTP/POP3/IMAP, ICMP, NTP, SNMP, Syslog, LDAP, RADIUS, and TACACS+.",
    labId: "arp_dhcp",
    keyTerms: [
      { term: "DORA (DHCP)", def: "Discover -> Offer -> Request -> Acknowledge over UDP ports 67/68 to dynamically assign IP, Mask, Gateway, and DNS." },
      { term: "TLS 1.3", def: "Cryptographic protocol encrypting HTTPS, verifying server X.509 identity, and ensuring integrity." },
      { term: "RADIUS vs TACACS+", def: "RADIUS (UDP 1812/1813) authenticates network access (Wi-Fi/VPN); TACACS+ (TCP 49) encrypts full payload + command authorization for switch/router admins." },
      { term: "NTP & Syslog", def: "NTP (UDP 123) synchronizes clocks for logs/TLS certs; Syslog (UDP 514 / TLS 6514) centralizes event logs." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 170" class="sim-svg">
        <rect x="18" y="18" width="185" height="134" rx="8" fill="rgba(234,179,8,0.12)" stroke="#eab308"/>
        <text x="110" y="40" text-anchor="middle" fill="#facc15" font-size="12" font-weight="800">Boot &amp; Naming</text>
        <text x="110" y="64" text-anchor="middle" fill="currentColor" font-size="11">ARP (L2 IP-&gt;MAC)</text>
        <text x="110" y="84" text-anchor="middle" fill="currentColor" font-size="11">DHCP (UDP 67/68)</text>
        <text x="110" y="104" text-anchor="middle" fill="currentColor" font-size="11">DNS (UDP/TCP 53)</text>
        <text x="110" y="124" text-anchor="middle" fill="currentColor" font-size="11">NTP (UDP 123)</text>

        <rect x="218" y="18" width="185" height="134" rx="8" fill="rgba(236,72,153,0.12)" stroke="#ec4899"/>
        <text x="310" y="40" text-anchor="middle" fill="#f472b6" font-size="12" font-weight="800">Web, Files &amp; Admin</text>
        <text x="310" y="64" text-anchor="middle" fill="currentColor" font-size="11">HTTP/HTTPS (80 / 443)</text>
        <text x="310" y="84" text-anchor="middle" fill="currentColor" font-size="11">SSH / SFTP (TCP 22)</text>
        <text x="310" y="104" text-anchor="middle" fill="currentColor" font-size="11">FTP (20/21) &amp; Telnet (23)</text>
        <text x="310" y="124" text-anchor="middle" fill="#fb7185" font-size="10">(Avoid cleartext 21/23!)</text>

        <rect x="418" y="18" width="185" height="134" rx="8" fill="rgba(6,182,212,0.12)" stroke="#06b6d4"/>
        <text x="510" y="40" text-anchor="middle" fill="#22d3ee" font-size="12" font-weight="800">Email &amp; Diagnostics</text>
        <text x="510" y="64" text-anchor="middle" fill="currentColor" font-size="11">SMTP (25 / 587 Send)</text>
        <text x="510" y="84" text-anchor="middle" fill="currentColor" font-size="11">IMAP (143/993 Sync)</text>
        <text x="510" y="104" text-anchor="middle" fill="currentColor" font-size="11">POP3 (110/995 Pull)</text>
        <text x="510" y="124" text-anchor="middle" fill="currentColor" font-size="11">ICMP (Ping / Unreach)</text>

        <rect x="618" y="18" width="185" height="134" rx="8" fill="rgba(168,85,247,0.12)" stroke="#a855f7"/>
        <text x="710" y="40" text-anchor="middle" fill="#c084fc" font-size="12" font-weight="800">Ops, Directory &amp; AAA</text>
        <text x="710" y="64" text-anchor="middle" fill="currentColor" font-size="11">SNMP (UDP 161/162)</text>
        <text x="710" y="84" text-anchor="middle" fill="currentColor" font-size="11">Syslog (UDP 514)</text>
        <text x="710" y="104" text-anchor="middle" fill="currentColor" font-size="11">LDAP / LDAPS (389/636)</text>
        <text x="710" y="124" text-anchor="middle" fill="currentColor" font-size="11">RADIUS / TACACS+ (49)</text>
      </svg>
    `,
    concepts: [
      {
        title: "Network Bootstrap & Control Protocols (ARP, DHCP, DNS, ICMP, NTP)",
        analogy: "Moving into a new city: DHCP assigns your apartment & street address, DNS is your contacts app turning names into phone numbers, ARP shouts across the lobby to match a face to a name, and NTP synchronizes everyone's watches.",
        what: "ARP maps IPv4->MAC locally. DHCP automates IP/Mask/Gateway/DNS leases via DORA. DNS translates domain names to IP records. ICMP reports network errors & Echo ping. NTP synchronizes system clocks to UTC.",
        why: "Without DHCP/ARP/DNS, humans would type 32-bit/128-bit IPs manually and configure static host files on every machine. Without NTP, TLS certificates fail validation and SIEM security logs cannot correlate attacks!",
        how: "Because DHCP Discover is a broadcast (`255.255.255.255`), routers don't forward it by default; enterprises configure a **DHCP Relay Agent** (`ip helper-address`) on the gateway to forward client broadcasts as unicast to a central DHCP server.",
        realWorld: "Troubleshooting tip: If a PC has `169.254.x.x` (APIPA), DHCP failed. Check VLAN assignment, DHCP pool exhaustion, or missing `ip helper-address`!",
        commonMistakes: "Blaming 'Internet is down' when `ping 8.8.8.8` succeeds — that actually proves IP routing works and only DNS resolution failed!"
      },
      {
        title: "Application, Security, Mail & Management Protocols",
        analogy: "HTTP vs HTTPS is a postcard vs a locked armored briefcase; Telnet vs SSH is shouting passwords across a room vs an encrypted tunnel.",
        what: "Every modern service relies on standard application protocols and ports, with encrypted variants replacing legacy cleartext protocols.",
        why: "Understanding exact port numbers, transport protocols (TCP vs UDP), and packet flows lets engineers design accurate firewall rules and decode Wireshark traces.",
        how: "Complete protocol matrix below:",
        realWorld: "Never enable Telnet (23), FTP (21), or SNMPv1/v2c read-write over untrusted links — migrate to SSHv2 (22), SFTP (22), HTTPS (443), and SNMPv3 (AES+SHA).",
        commonMistakes: "Confusing RADIUS and TACACS+: RADIUS only encrypts the password (not the whole packet) and bundles Authentication+Authorization; TACACS+ encrypts the entire packet and gives per-command CLI authorization for network engineers.",
        table: {
          headers: ["Protocol", "Port / Transport", "Encrypted?", "Purpose & Notes"],
          rows: [
            ["HTTP / HTTPS", "TCP 80 / 443", "No / Yes (TLS)", "Web pages & REST APIs (HTTP/3 uses UDP 443 QUIC)"],
            ["SSH / SFTP", "TCP 22", "Yes", "Secure remote CLI & encrypted file transfer"],
            ["Telnet / FTP", "TCP 23 / 20,21", "No (Cleartext!)", "Legacy CLI & file transfer — insecure"],
            ["SMTP / IMAP / POP3", "TCP 25,587 / 143,993 / 110,995", "Optional STARTTLS/TLS", "SMTP sends mail; IMAP syncs folders; POP3 downloads"],
            ["SNMPv3 / Syslog", "UDP 161,162 / 514 (TLS 6514)", "SNMPv3 Yes", "Metrics polling/traps & centralized event logging"],
            ["LDAP / LDAPS", "TCP 389 / 636", "No / Yes (TLS)", "Active Directory queries & user lookups"],
            ["RADIUS / TACACS+", "UDP 1812,1813 / TCP 49", "Password / Full Body", "802.1X Wi-Fi/VPN AAA vs Device Admin AAA"]
          ]
        }
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which protocol automatically leases an IPv4 address, subnet mask, default gateway, and DNS server to a newly connected laptop?",
        options: ["ARP", "DHCP", "ICMP", "SNMP"],
        correct: 1,
        explainCorrect: "DHCP uses the 4-step DORA process (Discover, Offer, Request, Acknowledge) on UDP ports 67/68.",
        explainWrong: "ARP resolves IPs to MACs; ICMP tests reachability; SNMP monitors devices.",
        lessonRef: "Network Bootstrap & Control Protocols (ARP, DHCP, DNS, ICMP, NTP)"
      },
      {
        level: "Intermediate",
        question: "An enterprise centralizes its DHCP server in VLAN 60, while client PCs sit in VLAN 10. What must be configured on the VLAN 10 router/SVI gateway so DHCP works?",
        options: [
          "Enable STP PortFast on the DHCP server",
          "Configure a DHCP Relay Agent (`ip helper-address`) pointing to the VLAN 60 DHCP server",
          "Change client ports to Trunk ports",
          "Disable ARP on VLAN 10"
        ],
        correct: 1,
        explainCorrect: "Routers drop local broadcasts; `ip helper-address` intercepts UDP 67 broadcasts on the VLAN 10 gateway and relays them via unicast to the central DHCP server.",
        explainWrong: "Client ports should remain access ports.",
        lessonRef: "Network Bootstrap & Control Protocols (ARP, DHCP, DNS, ICMP, NTP)"
      },
      {
        level: "Advanced",
        question: "Why do enterprises prefer TACACS+ over RADIUS for router and switch administrator login (Device Administration)?",
        options: [
          "TACACS+ uses UDP so it is faster",
          "TACACS+ encrypts the entire packet payload over TCP 49 and supports granular per-command authorization",
          "RADIUS does not support passwords",
          "TACACS+ assigns dynamic VLANs to Wi-Fi users"
        ],
        correct: 1,
        explainCorrect: "TACACS+ uses TCP port 49, encrypts the entire packet body (not just the password), and separates Authentication, Authorization (per-CLI-command checks), and Accounting.",
        explainWrong: "RADIUS uses UDP and is primarily designed for network access (802.1X/VPN).",
        lessonRef: "Application, Security, Mail & Management Protocols"
      }
    ]
  },

  {
    id: "s1-m10",
    sectionId: "sec1",
    number: 10,
    title: "Wireless Networking (Wi-Fi)",
    level: "Intermediate",
    duration: "45 min",
    summary: "Understand IEEE 802.11 Wi-Fi physics, 2.4/5/6 GHz spectrum, channels & co-channel interference, BSS/ESS, controllers vs autonomous APs, fast roaming, WPA2/WPA3, and troubleshooting.",
    labId: "wifi_roaming",
    keyTerms: [
      { term: "BSS & ESS", def: "Basic Service Set = one AP radio (BSSID = MAC); Extended Service Set = multiple APs sharing one SSID." },
      { term: "CSMA/CA", def: "Carrier Sense Multiple Access with Collision Avoidance — Wi-Fi is Half-Duplex shared RF medium." },
      { term: "WPA3-Enterprise", def: "Uses 802.1X/EAP + RADIUS with Protected Management Frames (PMF) and forward secrecy." },
      { term: "802.11k / 802.11v / 802.11r", def: "Neighbor reports, BSS transition hints, and Fast BSS Transition enabling <50ms VoIP roaming." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 165" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#22d3ee" font-size="13" font-weight="800">2.4 GHz Non-Overlapping Channels (1, 6, 11) vs 5/6 GHz</text>
        <rect x="25" y="42" width="115" height="90" rx="45" fill="rgba(59,130,246,0.18)" stroke="#3b82f6"/>
        <text x="82" y="92" text-anchor="middle" fill="#60a5fa" font-size="12" font-weight="700">Ch 1 (2412)</text>
        <rect x="155" y="42" width="115" height="90" rx="45" fill="rgba(16,185,129,0.18)" stroke="#10b981"/>
        <text x="212" y="92" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Ch 6 (2437)</text>
        <rect x="285" y="42" width="115" height="90" rx="45" fill="rgba(168,85,247,0.18)" stroke="#a855f7"/>
        <text x="342" y="92" text-anchor="middle" fill="#c084fc" font-size="12" font-weight="700">Ch 11 (2462)</text>
        <text x="212" y="150" text-anchor="middle" fill="#94a3b8" font-size="10.5">2.4 GHz: Only 3 clean 20MHz channels! Never use Ch 3 or 8.</text>

        <rect x="440" y="42" width="355" height="90" rx="10" fill="rgba(6,182,212,0.1)" stroke="#06b6d4"/>
        <text x="617" y="66" text-anchor="middle" fill="#22d3ee" font-size="12" font-weight="700">5 GHz (Wi-Fi 5/6) &amp; 6 GHz (Wi-Fi 6E/7)</text>
        <text x="617" y="88" text-anchor="middle" fill="currentColor" font-size="11">20+ clean non-overlapping channels in 5 GHz</text>
        <text x="617" y="108" text-anchor="middle" fill="currentColor" font-size="11">59 new 20MHz channels in 6 GHz (160/320 MHz wide)</text>
        <text x="617" y="124" text-anchor="middle" fill="#94a3b8" font-size="10">Supports OFDMA, MU-MIMO &amp; WPA3 Mandatory on 6GHz</text>
      </svg>
    `,
    concepts: [
      {
        title: "Wi-Fi Standards, Frequency Bands & Channel Planning",
        analogy: "2.4 GHz is a bass drum heard through walls three rooms away (long range, crowded 3-lane road). 5 GHz and 6 GHz are crisp high notes with 20+ express lanes that drop off faster through concrete.",
        what: "IEEE 802.11 defines Wi-Fi generations: 802.11n (Wi-Fi 4), 802.11ac (Wi-Fi 5, 5 GHz), 802.11ax (Wi-Fi 6/6E, OFDMA + 6 GHz), and 802.11be (Wi-Fi 7, 320 MHz + MLO).",
        why: "Wi-Fi shares open unlicensed airwaves using CSMA/CA (listen-before-talk Half Duplex). Poor channel reuse causes Adjacent-Channel Interference (worse than Co-Channel!).",
        how: "In 2.4 GHz, channels are 5 MHz apart while signals are 20 MHz wide — ONLY channels **1, 6, and 11** do not overlap. In 5 GHz/6 GHz, channels are spaced cleanly every 20 MHz (e.g., 36, 40, 44, 48).",
        realWorld: "Enterprise design rule: Place APs for **-65 dBm** RSSI and **>= 25 dB SNR** on 5 GHz; turn OFF excess 2.4 GHz radios or lower their transmit power so clients don't stick to distant slow 2.4 GHz cells.",
        commonMistakes: "Cranking AP transmit power to 100% ('Max Power')! Your AP shouts loud enough for the laptop to hear at 100m, but the laptop's tiny battery antenna cannot shout back — causing asymmetric drop-offs and sticky clients!"
      },
      {
        title: "Wi-Fi Architecture, Roaming & WPA2/WPA3 Security",
        analogy: "Autonomous APs are standalone mom-and-pop shops; Controller-managed Lightweight APs (CAPWAP) are chain stores synced from one headquarters.",
        what: "Enterprise deployments use Lightweight APs tunneling control/data to a Wireless LAN Controller (WLC) or cloud dashboard. Security progresses from WPA2-PSK (shared passphrase — weak for companies) to WPA3-SAE (resistant to offline dictionary attacks) and WPA2/3-Enterprise (802.1X per-user credentials/certs via RADIUS).",
        why: "If an employee leaves in a PSK office, everyone's Wi-Fi password must be rotated; with 802.1X Enterprise, revoking their AD account instantly blocks Wi-Fi.",
        how: "Fast roaming uses 802.11k (AP hands client a list of neighbor channels), 802.11v (AP suggests better AP), and 802.11r (pre-caches Pairwise Master Key so re-auth skips full RADIUS roundtrip).",
        realWorld: "Target VoIP over Wi-Fi roam time: < 50 ms.",
        commonMistakes: "Enabling 80 MHz wide channels in a dense 5 GHz office — 80 MHz eats 4 channels at once, causing massive co-channel contention across neighboring rooms. Stick to 20 or 40 MHz in dense enterprise offices!"
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which three 20 MHz channels in the 2.4 GHz band are completely non-overlapping?",
        options: ["Channels 1, 2, 3", "Channels 1, 6, 11", "Channels 2, 7, 12", "Channels 36, 40, 44"],
        correct: 1,
        explainCorrect: "Because each 2.4 GHz channel is 20–22 MHz wide and centers are 5 MHz apart, Channels 1, 6, and 11 are the only 3 non-overlapping set.",
        explainWrong: "36, 40, 44 are in the 5 GHz band.",
        lessonRef: "Wi-Fi Standards, Frequency Bands & Channel Planning"
      },
      {
        level: "Intermediate",
        question: "Why does setting all enterprise ceiling APs to maximum transmit power actually degrade Wi-Fi performance?",
        options: [
          "APs overheat and disable 802.1Q",
          "Clients hear the AP from too far away ('sticky client') and fail to roam while their weaker client radio cannot reach back cleanly",
          "Maximum power converts 5 GHz to 2.4 GHz",
          "DHCP refuses to issue leases above 20 dBm"
        ],
        correct: 1,
        explainCorrect: "Wi-Fi links are bidirectional; a 15 mW laptop radio cannot talk back as far as a 1000 mW AP, and excessive cell size causes co-channel interference and delayed roaming.",
        explainWrong: "Lowering AP power to match client power creates balanced, fast-roaming micro-cells.",
        lessonRef: "Wi-Fi Standards, Frequency Bands & Channel Planning"
      },
      {
        level: "Advanced",
        question: "Which cryptographic upgrade makes WPA3-Personal (SAE) vastly stronger than WPA2-Personal (PSK) against offline dictionary cracking?",
        options: [
          "WPA3 hides the SSID beacon",
          "Simultaneous Authentication of Equals (Dragonfly handshake) prevents passive capture of a crackable 4-way handshake",
          "WPA3 uses WEP-128",
          "WPA3 disables MAC addresses"
        ],
        correct: 1,
        explainCorrect: "WPA2-PSK lets attackers capture the 4-way EAPOL handshake and brute-force passphrases offline on GPUs; WPA3's SAE forces online interactive exchange per guess with Forward Secrecy.",
        explainWrong: "Hiding SSIDs provides zero cryptographic protection.",
        lessonRef: "Wi-Fi Architecture, Roaming & WPA2/WPA3 Security"
      }
    ]
  },

  {
    id: "s1-m11",
    sectionId: "sec1",
    number: 11,
    title: "Network Security Fundamentals",
    level: "Intermediate",
    duration: "50 min",
    summary: "Master defensive network engineering: CIA triad, stateful firewalls, ACLs, NAT/PAT, IPsec & TLS VPNs, IDS vs IPS, segmentation, Zero Trust, 802.1X NAC, and secure management.",
    labId: "nat_firewall",
    keyTerms: [
      { term: "Stateful Inspection", def: "Firewall tracks active TCP/UDP sessions so valid return packets are permitted automatically without wide-open inbound rules." },
      { term: "NAT / PAT", def: "Translates private RFC 1918 IPs to public IPs; PAT multiplexes thousands of internal hosts onto 1 public IP using unique source ports." },
      { term: "IPsec VPN", def: "Network-layer encrypted tunneling using IKEv2 key exchange + ESP encryption/authentication." },
      { term: "Zero Trust (ZTNA)", def: "'Never trust, always verify' — continuously authenticate user, device posture, and least-privilege context regardless of network location." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 170" class="sim-svg">
        <rect x="20" y="30" width="210" height="110" rx="10" fill="rgba(16,185,129,0.12)" stroke="#10b981"/>
        <text x="125" y="54" text-anchor="middle" fill="#34d399" font-size="12" font-weight="800">TRUST ZONE (LAN)</text>
        <text x="125" y="78" text-anchor="middle" fill="currentColor" font-size="11">10.10.0.0/16 + 802.1X NAC</text>
        <text x="125" y="100" text-anchor="middle" fill="#94a3b8" font-size="10.5">Internal Segmentation +</text>
        <text x="125" y="116" text-anchor="middle" fill="#94a3b8" font-size="10.5">DHCP Snooping / DAI</text>

        <rect x="295" y="20" width="220" height="130" rx="10" fill="rgba(244,63,94,0.15)" stroke="#f43f5e"/>
        <text x="405" y="45" text-anchor="middle" fill="#fb7185" font-size="12.5" font-weight="800">NGFW + IPS + PAT</text>
        <text x="405" y="68" text-anchor="middle" fill="currentColor" font-size="11">Stateful Session Table</text>
        <text x="405" y="88" text-anchor="middle" fill="#94a3b8" font-size="10.5">App-ID + Threat Signatures</text>
        <text x="405" y="108" text-anchor="middle" fill="#94a3b8" font-size="10.5">Implicit DENY at bottom</text>
        <text x="405" y="128" text-anchor="middle" fill="#22d3ee" font-size="10.5">DMZ Zone (Public Servers)</text>

        <rect x="580" y="30" width="220" height="110" rx="10" fill="rgba(168,85,247,0.12)" stroke="#a855f7"/>
        <text x="690" y="54" text-anchor="middle" fill="#c084fc" font-size="12" font-weight="800">UNTRUST (Internet/VPN)</text>
        <text x="690" y="78" text-anchor="middle" fill="currentColor" font-size="11">IPsec Site-to-Site VPN</text>
        <text x="690" y="100" text-anchor="middle" fill="#94a3b8" font-size="10.5">SSL/TLS Remote Access</text>
        <text x="690" y="116" text-anchor="middle" fill="#94a3b8" font-size="10.5">Zero Trust Micro-tunnels</text>

        <path d="M230 85h65M515 85h65" stroke="#fb7185" stroke-width="2.5"/>
      </svg>
    `,
    concepts: [
      {
        title: "Firewalls, ACLs, Stateful Inspection & IDS/IPS",
        analogy: "A stateless ACL is a bouncer checking every person's ticket both entering AND leaving from scratch; a Stateful Firewall remembers who walked out and lets their reply back in; an IPS actively inspects luggage for hidden weapons and stops threats inline.",
        what: "ACLs filter top-down with an implicit `deny any` at the end. Stateful Firewalls track session state (SYN/ACK/FIN). Next-Gen Firewalls (NGFW) add L7 App-ID, TLS inspection, and inline IPS (Intrusion Prevention System, vs passive IDS alerting).",
        why: "Perimeter defense alone fails once an attacker lands on one endpoint; micro-segmentation and East-West firewalling contain lateral movement.",
        how: "Order matters! Put specific `permit`/`deny` rules BEFORE broad rules, because evaluation stops at the FIRST match.",
        realWorld: "Always place a DMZ (Demilitarized Zone) on its own firewall interface for public web/mail servers so a compromised web server cannot directly reach internal HR/Finance VLANs.",
        commonMistakes: "Placing `deny ip any any` above a new `permit` rule — ACLs stop processing at the first match!"
      },
      {
        title: "NAT/PAT, VPNs (IPsec & TLS), 802.1X NAC & Zero Trust",
        analogy: "NAT/PAT is a corporate receptionist sharing one public phone number across 500 internal extensions. Zero Trust checks your badge at EVERY vault door, not just the front lobby.",
        what: "Static NAT maps 1:1 (DMZ server); PAT (NAT Overload) maps thousands of private IPs to 1 public IP via unique ports. IPsec VPN (IKEv2 + ESP) encrypts site-to-site WAN traffic; SSL/TLS VPN (or WireGuard) serves remote laptops. 802.1X NAC authenticates devices via EAP + RADIUS before unlocking switch ports.",
        why: "Castle-and-moat networking assumed everyone inside the LAN was safe. Cloud apps, remote work, and ransomware proved every connection must be authenticated, encrypted, and least-privileged.",
        how: "Secure management planes using SSHv2, out-of-band Management VLANs, SNMPv3, NTP with authentication, and RBAC via TACACS+.",
        realWorld: "Zero Trust Network Access (ZTNA) replaces broad full-tunnel VPN access with identity-aware per-app access checks (user + MFA + healthy OS + EDR check).",
        commonMistakes: "Assuming NAT is a security firewall! NAT hides internal addressing, but true security requires explicit stateful firewall policies and segmentation."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "What happens to a packet that does NOT match any explicit rule in a firewall policy or router ACL?",
        options: [
          "It is forwarded with lower priority",
          "It hits the implicit `Deny Any` at the end and is dropped",
          "It is sent to the DMZ",
          "It triggers a DHCP renewal"
        ],
        correct: 1,
        explainCorrect: "Firewalls and ACLs end with an invisible/implicit `deny all` (default-deny), dropping unmatched traffic.",
        explainWrong: "Default-allow would leave networks exposed.",
        lessonRef: "Firewalls, ACLs, Stateful Inspection & IDS/IPS"
      },
      {
        level: "Intermediate",
        question: "How does PAT (Port Address Translation / NAT Overload) allow 500 office laptops to share a single public IPv4 address simultaneously?",
        options: [
          "By rotating the public IP every second",
          "By mapping each internal private IP:port to a unique translated source port on the public IP in a NAT state table",
          "By disabling TCP handshakes",
          "By converting IPv4 into IPv6"
        ],
        correct: 1,
        explainCorrect: "PAT tracks `(Internal IP, Internal Port) <-> (Public IP, Unique Mapped Port)` so return packets route cleanly back to the exact requesting host.",
        explainWrong: "Public IP remains fixed; ports distinguish sessions.",
        lessonRef: "NAT/PAT, VPNs (IPsec & TLS), 802.1X NAC & Zero Trust"
      },
      {
        level: "Advanced",
        question: "What is the key architectural difference between an IDS and an IPS?",
        options: [
          "IDS works at Layer 1; IPS works at Layer 7",
          "IDS monitors a mirrored/SPAN copy out-of-band and alerts, whereas IPS sits inline in the traffic path and actively drops malicious packets",
          "IDS encrypts VPN tunnels; IPS performs NAT",
          "They are identical terms"
        ],
        correct: 1,
        explainCorrect: "IDS is passive/detective (copy of traffic); IPS is inline/preventive (traffic flows through it so it can block exploits in real time).",
        explainWrong: "Both analyze L3–L7 signatures and anomalies.",
        lessonRef: "Firewalls, ACLs, Stateful Inspection & IDS/IPS"
      }
    ]
  },

  {
    id: "s1-m12",
    sectionId: "sec1",
    number: 12,
    title: "Network Troubleshooting Methodology & Tools",
    level: "Advanced",
    duration: "55 min",
    summary: "Master systematic OSI-layered troubleshooting (Bottom-Up, Top-Down, Divide-and-Conquer) and real CLI tools: ping, traceroute, ip/ipconfig, dig/nslookup, arp, ss/netstat, route, tcpdump, and Wireshark.",
    labId: "noc_troubleshoot",
    keyTerms: [
      { term: "Divide-and-Conquer", def: "Start at Layer 3 (`ping` IP) — if it works, troubleshoot L4–L7 (ports/DNS/TLS); if it fails, check L1–L3 (link/VLAN/IP/route)." },
      { term: "dig / nslookup", def: "Queries DNS records directly to separate DNS failures from IP connectivity failures." },
      { term: "traceroute / tracert", def: "Uses incrementing IP TTL values (1, 2, 3...) to reveal every Layer 3 hop and where latency or drops begin." },
      { term: "tcpdump / Wireshark", def: "Packet capture tools exposing exact L2–L7 headers, TCP retransmissions, resets, and TLS handshakes." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 175" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#14b8a6" font-size="13" font-weight="800">Divide-and-Conquer Troubleshooting Decision Tree</text>
        <rect x="290" y="38" width="240" height="36" rx="8" fill="rgba(6,182,212,0.18)" stroke="#06b6d4"/>
        <text x="410" y="61" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Step 1: ping &lt;Target IP&gt; (L3 Test)</text>

        <line x1="340" y1="74" x2="190" y2="104" stroke="#f43f5e" stroke-width="2"/>
        <line x1="480" y1="74" x2="630" y2="104" stroke="#10b981" stroke-width="2"/>
        <text x="235" y="92" fill="#fb7185" font-size="10.5" font-weight="700">FAILS (L1–L3 Issue)</text>
        <text x="530" y="92" fill="#34d399" font-size="10.5" font-weight="700">SUCCEEDS (L4–L7 Issue)</text>

        <rect x="35" y="105" width="330" height="58" rx="8" fill="rgba(244,63,94,0.1)" stroke="#f43f5e"/>
        <text x="200" y="125" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Check Cable/Wi-Fi -> ip addr -> ping GW -> arp</text>
        <text x="200" y="145" text-anchor="middle" fill="#94a3b8" font-size="10.5">Verify VLAN, Mask, Default Route &amp; traceroute</text>

        <rect x="455" y="105" width="330" height="58" rx="8" fill="rgba(16,185,129,0.1)" stroke="#10b981"/>
        <text x="620" y="125" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Check DNS (dig) -> Port (nc/ss) -> Firewall</text>
        <text x="620" y="145" text-anchor="middle" fill="#94a3b8" font-size="10.5">Verify TLS cert, MTU/PMTU, &amp; tcpdump/Wireshark</text>
      </svg>
    `,
    concepts: [
      {
        title: "Systematic Troubleshooting Methodology",
        analogy: "A good doctor doesn't replace your heart when you have a sore throat — they gather symptoms, isolate the organ system, form a hypothesis, test one change at a time, and verify recovery.",
        what: "Always follow a structured loop: (1) Define problem & scope (one user vs entire VLAN?), (2) Gather facts (recent changes? CLI outputs), (3) Isolate layer (Bottom-Up L1->L7, Top-Down L7->L1, or Divide-and-Conquer at L3), (4) Fix & verify, (5) Document root cause.",
        why: "Randomly rebooting switches or editing firewall rules mid-outage hides root causes and often creates second outages.",
        how: "Divide-and-Conquer is fastest: `ping 127.0.0.1` (local TCP/IP stack) -> `ping <Default Gateway>` (local LAN/VLAN/Wi-Fi) -> `ping <Remote IP>` (routing/WAN) -> `dig <hostname>` (DNS) -> `Test-NetConnection / nc -zv <host> <port>` (L4 firewall/listening service).",
        realWorld: "MTU blackhole mystery: `ping` (small 64-byte packets) succeeds, SSH logs in, yet large HTTPS downloads hang! Test with DF bit set: `ping -M do -s 1472 <target>` (Linux) or `ping -f -l 1472 <target>` (Windows) to catch GRE/IPsec tunnel MTU clamping issues.",
        commonMistakes: "Assuming `ping` failure always means the server is down — many cloud firewalls simply drop ICMP Echo while TCP 443 works fine! Always test the actual TCP port too."
      },
      {
        title: "Essential CLI & Packet Capture Arsenal",
        analogy: "CLI commands are your stethoscope; `tcpdump` and Wireshark are your MRI scan showing every single byte on the wire.",
        what: "Every engineer must be fluent with OS and network diagnostics across Windows, Linux, macOS, and network NOS.",
        why: "GUI dashboards summarize averages; CLI tools reveal exact ARP entries, routing prefixes, listening sockets, and microsecond packet timings.",
        how: "Master the reference table below and practice in the live NOC Troubleshooting Lab!",
        realWorld: "Wireshark killer filter for spotting sick TCP streams immediately: `tcp.analysis.retransmission || tcp.analysis.duplicate_ack || tcp.flags.reset == 1`.",
        commonMistakes: "Running `tcpdump` on a busy 10G server without `-c 500` or host/port filters — filling up `/var/log` disk in seconds!",
        table: {
          headers: ["Tool / Command", "OS / Scope", "What It Reveals"],
          rows: [
            ["ipconfig /all | ip addr", "Win / Linux", "IP, subnet mask, gateway, DNS servers, link state, MAC"],
            ["ping / ping -f -l 1472", "All", "L3 reachability, RTT, packet loss, and Path MTU limits"],
            ["tracert / traceroute", "All", "Hop-by-hop L3 path, routing loops, where packets drop"],
            ["arp -a / ip neigh", "All", "Cached IP-to-MAC mappings on the local subnet"],
            ["nslookup / dig +trace", "All", "DNS resolution path, A/AAAA/MX/TXT records, TTL"],
            ["netstat -ano / ss -tulnp", "Win / Linux", "Open listening ports, active TCP states, owning PID"],
            ["route print / ip route", "Win / Linux", "Host routing table and active default gateway"],
            ["tcpdump / Wireshark", "Capture", "Full L2–L7 packet inspection, retransmissions, TLS alerts"]
          ]
        }
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which command shows the hop-by-hop Layer 3 routers a packet passes through on its way to a destination?",
        options: ["arp -a", "traceroute / tracert", "nslookup", "ipconfig"],
        correct: 1,
        explainCorrect: "`traceroute` (or `tracert` on Windows) sends probes with incrementing TTL (1, 2, 3...) to list every L3 router hop.",
        explainWrong: "`arp -a` shows local MACs; `nslookup` queries DNS; `ipconfig` shows local NIC config.",
        lessonRef: "Essential CLI & Packet Capture Arsenal"
      },
      {
        level: "Intermediate",
        question: "A laptop can `ping 1.1.1.1` with 8 ms latency, and `ping 93.184.216.34` works, yet opening `https://www.example.com` shows `ERR_NAME_NOT_RESOLVED`. What failed?",
        options: ["Physical cable", "Default Gateway", "DNS Resolution", "Duplex negotiation"],
        correct: 2,
        explainCorrect: "Direct IP pings succeed (proving L1–L3 connectivity), while hostname resolution fails (`ERR_NAME_NOT_RESOLVED`), pointing directly to DNS.",
        explainWrong: "Gateway and cable must be working for 1.1.1.1 pings to succeed.",
        lessonRef: "Systematic Troubleshooting Methodology"
      },
      {
        level: "Advanced",
        question: "Small 64-byte pings and SSH banners work over an IPsec VPN tunnel, but large web transfers stall after the TLS handshake. Which diagnostic test confirms the root cause?",
        options: [
          "Testing Path MTU with Don't Fragment (`ping -M do -s 1472` or `ping -f -l 1472`)",
          "Flushing the browser cookies",
          "Disabling STP on the ISP router",
          "Checking MAC address aging timers"
        ],
        correct: 0,
        explainCorrect: "IPsec headers add ~50–70 bytes of overhead, shrinking tunnel MTU below 1500. If Path MTU Discovery (ICMP Fragmentation Needed) is blocked, large 1500B segments silently blackhole!",
        explainWrong: "Small packets fit inside the tunnel MTU, which is why tiny pings pass.",
        lessonRef: "Systematic Troubleshooting Methodology"
      }
    ]
  }
);
