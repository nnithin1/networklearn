/* ==========================================================================
   Section 1 (Part 1): Modules 1 - 4
   ========================================================================== */
window.NetPortal = window.NetPortal || {};
window.NetPortal.Modules = window.NetPortal.Modules || [];

window.NetPortal.Modules.push(
  {
    id: "s1-m1",
    sectionId: "sec1",
    number: 1,
    title: "Introduction to Networking",
    level: "Beginner",
    duration: "30 min",
    summary: "Understand what computer networks are, why they exist, how they evolved from ARPANET to modern cloud fabrics, network types (PAN, LAN, WLAN, MAN, WAN), topologies, and core devices.",
    labId: "enterprise_arch",
    keyTerms: [
      { term: "LAN (Local Area Network)", def: "High-speed private network confined to a home, office floor, or campus building." },
      { term: "WAN (Wide Area Network)", def: "Interconnects geographically separated LANs across cities or continents using ISP circuits." },
      { term: "Topology", def: "Physical or logical layout of devices and links (Star, Mesh, Bus, Ring, Spine-Leaf)." },
      { term: "Client-Server vs P2P", def: "Centralized dedicated servers serving clients vs equal peers sharing resources directly." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 220" class="sim-svg">
        <rect x="14" y="16" width="180" height="188" rx="12" fill="rgba(59,130,246,0.1)" stroke="#3b82f6"/>
        <text x="104" y="38" text-anchor="middle" fill="#60a5fa" font-size="12" font-weight="700">PAN / Home LAN</text>
        <text x="104" y="65" text-anchor="middle" fill="currentColor" font-size="11">Laptop + Phone (Wi-Fi)</text>
        <text x="104" y="95" text-anchor="middle" fill="#94a3b8" font-size="11">↓ 802.11ax / Cat6</text>
        <text x="104" y="125" text-anchor="middle" fill="currentColor" font-size="11">Home Router / AP</text>
        <text x="104" y="155" text-anchor="middle" fill="#94a3b8" font-size="10.5">192.168.1.0/24</text>

        <rect x="218" y="16" width="185" height="188" rx="12" fill="rgba(6,182,212,0.1)" stroke="#06b6d4"/>
        <text x="310" y="38" text-anchor="middle" fill="#22d3ee" font-size="12" font-weight="700">Office Campus LAN</text>
        <text x="310" y="65" text-anchor="middle" fill="currentColor" font-size="11">Star Topology Switches</text>
        <text x="310" y="95" text-anchor="middle" fill="#94a3b8" font-size="11">↓ 1G/10G Fiber Uplinks</text>
        <text x="310" y="125" text-anchor="middle" fill="currentColor" font-size="11">Core Router + Firewall</text>
        <text x="310" y="155" text-anchor="middle" fill="#94a3b8" font-size="10.5">VLANs 10, 20, 30</text>

        <rect x="426" y="16" width="180" height="188" rx="12" fill="rgba(168,85,247,0.1)" stroke="#a855f7"/>
        <text x="516" y="38" text-anchor="middle" fill="#c084fc" font-size="12" font-weight="700">MAN / WAN Backbone</text>
        <text x="516" y="65" text-anchor="middle" fill="currentColor" font-size="11">Metro Fiber &amp; MPLS</text>
        <text x="516" y="95" text-anchor="middle" fill="#94a3b8" font-size="11">↓ BGP Peering / Subsea</text>
        <text x="516" y="125" text-anchor="middle" fill="currentColor" font-size="11">Tier-1 ISP Circuits</text>
        <text x="516" y="155" text-anchor="middle" fill="#94a3b8" font-size="10.5">City-to-Continent Span</text>

        <rect x="628" y="16" width="178" height="188" rx="12" fill="rgba(16,185,129,0.1)" stroke="#10b981"/>
        <text x="717" y="38" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Data Center Fabric</text>
        <text x="717" y="65" text-anchor="middle" fill="currentColor" font-size="11">Spine-Leaf (Full Mesh)</text>
        <text x="717" y="95" text-anchor="middle" fill="#94a3b8" font-size="11">↓ 100G/400G East-West</text>
        <text x="717" y="125" text-anchor="middle" fill="currentColor" font-size="11">App + DB Clusters</text>
        <text x="717" y="155" text-anchor="middle" fill="#94a3b8" font-size="10.5">99.999% Redundancy</text>

        <path d="M194 110h24M403 110h23M606 110h22" stroke="#22d3ee" stroke-width="2.5" marker-end="url(#arrow)"/>
      </svg>
    `,
    concepts: [
      {
        title: "What is a Computer Network & Why Does It Exist?",
        analogy: "Think of a city road and postal system: individual houses (computers) are isolated until roads (cables/radio) and street addresses (IP/MAC) connect them to share deliveries, utilities, and services.",
        what: "A computer network is two or more computing devices interconnected over wired or wireless media to exchange data, share hardware resources, and run distributed applications.",
        why: "Without networks, data must be physically carried via USB drives ('sneakernet'), centralized databases and cloud services cannot exist, and real-time collaboration fails.",
        how: "From 1969 ARPANET packet switching to Ethernet (1973), TCP/IP standardization (1983), and modern SD-WAN/cloud fabrics, networks break messages into small packets routed dynamically across shared links.",
        realWorld: "Home network: Phone & laptop connect over Wi-Fi (WLAN) to an ISP gateway. Office network: 200 workstations connect via Cat6a copper to PoE switches. Data center: Thousands of servers use 100GbE Spine-Leaf fiber fabrics.",
        commonMistakes: "Confusing 'the Internet' with 'a network'. Your home Wi-Fi still forms a working LAN for local printing and NAS backups even if your ISP WAN link is unplugged."
      },
      {
        title: "Network Scopes, Architectures & Topologies",
        analogy: "PAN is your desk, LAN is your office building, MAN is a city transit grid, and WAN is an international airline network.",
        what: "Networks are classified by geographic span (PAN, LAN, WLAN, MAN, WAN), control model (Client-Server vs Peer-to-Peer), and layout (Star, Mesh, Ring, Bus, Spine-Leaf).",
        why: "Choosing the right topology balances cost, cable length, fault tolerance, and bandwidth bottlenecks.",
        how: "Modern LANs use Star (or Extended Star) topology centered on switches so one broken cable only affects one endpoint. Core/Data Center fabrics use Partial or Full Mesh (or Spine-Leaf) so link failures route around faults in milliseconds.",
        realWorld: "Client-Server: Corporate Active Directory authenticates 5,000 laptops. Peer-to-Peer: Local file sharing or blockchain nodes where every peer acts as both client and server.",
        commonMistakes: "Assuming wireless replaces wired infrastructure. Even 'wireless' offices rely on wired Ethernet backhaul cabling to every ceiling Access Point.",
        table: {
          headers: ["Type", "Typical Span", "Technology Examples", "Primary Use Case"],
          rows: [
            ["PAN", "1–10 meters", "Bluetooth, NFC, Zigbee", "Headphones, smartwatch to phone"],
            ["LAN / WLAN", "Room to Campus", "Ethernet (802.3), Wi-Fi (802.11)", "Home, office, school, hospital"],
            ["MAN", "City-wide (5–50 km)", "Metro Ethernet, Dark Fiber", "Connecting municipal buildings"],
            ["WAN", "Global", "MPLS, SD-WAN, Subsea Fiber, 5G", "Connecting HQ, branches & cloud"]
          ]
        }
      },
      {
        title: "Core Network Devices at a Glance",
        analogy: "A Switch is an apartment mailroom sorting letters by apartment unit (MAC), a Router is the post office routing between cities (IP), and a Firewall is building security checking IDs.",
        what: "NICs connect hosts; Hubs repeat raw electrical bits (obsolete); Switches forward Layer 2 frames inside a LAN; Access Points bridge Wi-Fi to Ethernet; Routers connect different IP networks; Firewalls enforce security policy.",
        why: "Each device specializes at a specific layer to keep forwarding fast and scalable.",
        how: "ASIC hardware chips inside switches forward millions of frames per second at Layer 2, while routers perform Longest Prefix Match lookups across IP routing tables at Layer 3.",
        realWorld: "A small home 'wireless router' actually bundles four devices in one plastic box: a Switch (LAN ports), an Access Point (Wi-Fi radios), a Router (NAT + default gateway), and a basic Stateful Firewall.",
        commonMistakes: "Using a legacy Hub or unmanaged consumer switch in an enterprise rack — hubs create massive collision domains and broadcast storms."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which network type interconnects branch offices across different countries using leased ISP circuits?",
        options: ["PAN", "LAN", "WAN", "WLAN"],
        correct: 2,
        explainCorrect: "A Wide Area Network (WAN) spans large geographic distances across cities, countries, or continents.",
        explainWrong: "PAN covers ~10m, LAN covers a single site/building, and WLAN is a wireless LAN.",
        lessonRef: "Network Scopes, Architectures & Topologies"
      },
      {
        level: "Intermediate",
        question: "Why did modern Ethernet offices replace Bus and Hub topologies with Star topology using Switches?",
        options: [
          "Star topology eliminates the need for IP addresses",
          "A single broken drop cable only isolates one host, and switches isolate collision domains per port",
          "Bus topology cannot carry TCP traffic",
          "Switches broadcast every frame to every port for redundancy"
        ],
        correct: 1,
        explainCorrect: "In a Star topology centered on a switch, each cable serves one endpoint and each port is a dedicated collision domain.",
        explainWrong: "IP addresses are still required; switches learn MACs to avoid flooding every port.",
        lessonRef: "Core Network Devices at a Glance"
      },
      {
        level: "Advanced",
        question: "In a Full Mesh topology of N core routers, how many point-to-point links are required (N*(N-1)/2) for N = 6?",
        options: ["6", "12", "15", "30"],
        correct: 2,
        explainCorrect: "6 * (6 - 1) / 2 = 15 dedicated links, which explains why Full Mesh gets expensive at scale and Spine-Leaf is preferred in Data Centers.",
        explainWrong: "Check the formula N*(N-1)/2: 6*5/2 = 15.",
        lessonRef: "Network Scopes, Architectures & Topologies"
      }
    ]
  },

  {
    id: "s1-m2",
    sectionId: "sec1",
    number: 2,
    title: "Networking Fundamentals",
    level: "Beginner",
    duration: "40 min",
    summary: "Master the essential building blocks: nodes, hosts, NICs, MAC vs IP addresses, ports, PDUs (frames/packets/segments/datagrams), bandwidth vs throughput, latency, jitter, duplex, and casting modes.",
    labId: "arp_dhcp",
    keyTerms: [
      { term: "MAC Address", def: "48-bit (6-byte) physical hardware address burned into a NIC (e.g., 00:1A:2B:3C:4D:5E) for local LAN delivery." },
      { term: "IP Address", def: "Logical hierarchical address (IPv4 32-bit / IPv6 128-bit) used to route packets across networks." },
      { term: "Port Number", def: "16-bit identifier (0–65535) multiplexing traffic to a specific application process (e.g., 443 = HTTPS)." },
      { term: "Bandwidth vs Throughput", def: "Bandwidth is theoretical link capacity (1 Gbps); Throughput is actual data successfully delivered." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 200" class="sim-svg">
        <rect x="20" y="20" width="245" height="160" rx="10" fill="rgba(245,158,11,0.1)" stroke="#f59e0b"/>
        <text x="142" y="44" text-anchor="middle" fill="#fbbf24" font-size="12.5" font-weight="700">Unicast (1-to-1)</text>
        <circle cx="65" cy="110" r="16" fill="#1e293b" stroke="#38bdf8"/><text x="65" y="114" text-anchor="middle" fill="#fff" font-size="10">Src</text>
        <circle cx="215" cy="70" r="14" fill="#1e293b" stroke="#34d399"/><text x="215" y="74" text-anchor="middle" fill="#fff" font-size="10">Dst</text>
        <circle cx="215" cy="115" r="14" fill="#1e293b" stroke="#475569"/><text x="215" y="119" text-anchor="middle" fill="#64748b" font-size="10">H2</text>
        <circle cx="215" cy="155" r="14" fill="#1e293b" stroke="#475569"/><text x="215" y="159" text-anchor="middle" fill="#64748b" font-size="10">H3</text>
        <line x1="82" y1="104" x2="198" y2="73" stroke="#fbbf24" stroke-width="2.5"/>

        <rect x="287" y="20" width="245" height="160" rx="10" fill="rgba(168,85,247,0.1)" stroke="#a855f7"/>
        <text x="410" y="44" text-anchor="middle" fill="#c084fc" font-size="12.5" font-weight="700">Multicast (1-to-Group)</text>
        <circle cx="332" cy="110" r="16" fill="#1e293b" stroke="#38bdf8"/><text x="332" y="114" text-anchor="middle" fill="#fff" font-size="10">Src</text>
        <circle cx="482" cy="70" r="14" fill="#1e293b" stroke="#c084fc"/><text x="482" y="74" text-anchor="middle" fill="#fff" font-size="10">Grp</text>
        <circle cx="482" cy="115" r="14" fill="#1e293b" stroke="#c084fc"/><text x="482" y="119" text-anchor="middle" fill="#fff" font-size="10">Grp</text>
        <circle cx="482" cy="155" r="14" fill="#1e293b" stroke="#475569"/><text x="482" y="159" text-anchor="middle" fill="#64748b" font-size="10">H3</text>
        <line x1="348" y1="104" x2="466" y2="72" stroke="#c084fc" stroke-width="2"/>
        <line x1="348" y1="112" x2="466" y2="115" stroke="#c084fc" stroke-width="2"/>

        <rect x="554" y="20" width="245" height="160" rx="10" fill="rgba(6,182,212,0.1)" stroke="#06b6d4"/>
        <text x="676" y="44" text-anchor="middle" fill="#22d3ee" font-size="12.5" font-weight="700">Broadcast (1-to-All LAN)</text>
        <circle cx="598" cy="110" r="16" fill="#1e293b" stroke="#38bdf8"/><text x="598" y="114" text-anchor="middle" fill="#fff" font-size="10">Src</text>
        <circle cx="748" cy="70" r="14" fill="#1e293b" stroke="#22d3ee"/><text x="748" y="74" text-anchor="middle" fill="#fff" font-size="10">All</text>
        <circle cx="748" cy="115" r="14" fill="#1e293b" stroke="#22d3ee"/><text x="748" y="119" text-anchor="middle" fill="#fff" font-size="10">All</text>
        <circle cx="748" cy="155" r="14" fill="#1e293b" stroke="#22d3ee"/><text x="748" y="159" text-anchor="middle" fill="#fff" font-size="10">All</text>
        <line x1="614" y1="104" x2="732" y2="72" stroke="#22d3ee" stroke-width="2"/>
        <line x1="614" y1="110" x2="732" y2="115" stroke="#22d3ee" stroke-width="2"/>
        <line x1="614" y1="118" x2="732" y2="153" stroke="#22d3ee" stroke-width="2"/>
      </svg>
    `,
    concepts: [
      {
        title: "Nodes, Hosts, Clients, Servers & Network Interfaces",
        analogy: "In a restaurant, every person or kitchen station is a Node; tables with an address are Hosts; customers ordering food are Clients; the kitchen fulfilling orders is the Server; the doorway you walk through is the NIC.",
        what: "Any connected device (router, switch, printer, laptop) is a Node. Devices with an IP address sending/receiving user traffic are Hosts. A Network Interface Card (NIC) is the physical/virtual adapter bridging OS memory to the wire or radio.",
        why: "Separating client roles from server roles lets one powerful machine serve thousands of users, while a single laptop can act as both client (browser) and server (local dev server) simultaneously.",
        how: "Every NIC has a unique 48-bit MAC address (e.g., 3C:22:FB:91:04:A2) where the first 24 bits identify the manufacturer (OUI). A server can have multiple NICs bonded for redundancy or segmented across different subnets.",
        realWorld: "Your laptop has at least two NICs: `wlan0` (Wi-Fi) and `eth0` (Ethernet), plus virtual loopback `lo` (127.0.0.1).",
        commonMistakes: "Assuming one computer has only one IP and one MAC. Every active NIC has its own MAC and IP address!"
      },
      {
        title: "MAC vs IP vs Port + Frames, Packets, Segments, Datagrams",
        analogy: "Sending an office memo: Port = the specific person/desk inside the building (443 = Web Dept), IP = the building street address (10.20.1.5), MAC = the courier handing the envelope to the next truck at each stop.",
        what: "Protocols are agreed rules of communication. Different layers name data units differently: L4 TCP = Segment, L4 UDP = Datagram, L3 IP = Packet, L2 Ethernet = Frame.",
        why: "MAC addresses are flat hardware IDs (cannot route globally), IP addresses are hierarchical (route globally), and Ports identify which app on the host gets the data.",
        how: "When an app opens `https://10.20.1.5:443`, the OS binds an ephemeral source port (e.g., 52411) to destination port 443 -> forms a TCP Segment -> wraps in an IP Packet -> wraps in an Ethernet Frame.",
        realWorld: "A browser with 10 tabs open to the same web server IP distinguishes each tab's stream by its unique source port number (e.g. 52411, 52412, 52413).",
        commonMistakes: "Using 'packet' for everything when troubleshooting: if a switch drops a corrupted CRC, that's a Layer 2 Frame issue; if a router has no route, that's a Layer 3 Packet issue."
      },
      {
        title: "Performance Metrics: Bandwidth, Throughput, Latency, Jitter & Duplex",
        analogy: "Bandwidth = width of a 4-lane highway; Throughput = cars actually arriving per minute (reduced by traffic jams/tolls); Latency = time one car takes to drive A->B; Jitter = inconsistency in arrival spacing.",
        what: "Bandwidth is maximum bit rate (bps). Throughput is actual goodput after protocol overhead and loss. Latency (RTT) is round-trip delay in milliseconds. Jitter is latency variation. Packet loss is % of dropped packets.",
        why: "Voice/video calls break at >30ms jitter even on a 1 Gbps fiber line; file downloads suffer from packet loss because TCP shrinks its window.",
        how: "Full Duplex allows simultaneous send & receive on separate wire pairs (or frequencies), effectively doubling bidirectional capacity with zero collisions. Half Duplex (like Wi-Fi RF or legacy hubs) allows only one transmitter at a time.",
        realWorld: "VoIP engineering target: Latency < 150ms one-way, Jitter < 30ms, Packet Loss < 1%. A duplex mismatch (one side Full, one side Half) causes massive late collisions and sluggish ~2 Mbps throughput on a 1G link!",
        commonMistakes: "Thinking 'more bandwidth fixes lag'. Gaming lag or VoIP choppiness is usually caused by latency/jitter/bufferbloat, not lack of Mbps.",
        table: {
          headers: ["Metric", "Unit", "Healthy Target (Enterprise)", "Common Cause of Degradation"],
          rows: [
            ["Bandwidth", "Mbps / Gbps", "1G Access / 10G–100G Core", "Wrong SFP optic or cable category"],
            ["Throughput", "Mbps / Gbps", "85–95% of line rate (TCP)", "Packet loss, small TCP window, duplex mismatch"],
            ["Latency (RTT)", "ms", "<5ms LAN, <50ms regional WAN", "Long fiber distance, queuing/bufferbloat"],
            ["Jitter", "ms", "<15ms for VoIP/Video", "Congested WAN queue without QoS"],
            ["Packet Loss", "%", "0% (LAN), <0.1% (WAN)", "Damaged cable/fiber, CRC errors, full buffers"]
          ]
        }
      },
      {
        title: "Unicast, Multicast & Broadcast Communication",
        analogy: "Unicast is a private phone call; Multicast is a subscribed podcast livestream; Broadcast is a fire alarm loudspeaker in one building.",
        what: "Unicast = 1-to-1. Multicast = 1-to-interested-group (224.0.0.0/4 in IPv4). Broadcast = 1-to-all hosts in a local broadcast domain (255.255.255.255 / FF:FF:FF:FF:FF:FF).",
        why: "ARP and DHCP need Broadcast to reach unknown peers on a LAN; IPTV/OSPF use Multicast so uninterested hosts drop traffic cleanly; web browsing uses Unicast.",
        how: "Routers block Layer 2/Layer 3 broadcasts by default so one noisy office cannot flood the global Internet. IPv6 eliminates Broadcast entirely, replacing it with targeted Multicast!",
        realWorld: "OSPF routers talk to `224.0.0.5` (AllSPFRouters multicast) so switches/NICs not running OSPF don't waste CPU processing routing hellos.",
        commonMistakes: "Allowing flat /16 LANs with thousands of hosts: excessive ARP/mDNS broadcasts consume CPU and airtime across every device."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which address is permanently burned into a Network Interface Card (NIC) and used by Ethernet switches inside a LAN?",
        options: ["IPv4 Address", "Port Number", "MAC Address", "Autonomous System Number"],
        correct: 2,
        explainCorrect: "A 48-bit MAC address is the hardware Layer 2 identifier switches learn into their MAC table.",
        explainWrong: "IP addresses operate at Layer 3; Port numbers operate at Layer 4.",
        lessonRef: "MAC vs IP vs Port + Frames, Packets, Segments, Datagrams"
      },
      {
        level: "Intermediate",
        question: "A user on a 1 Gbps fiber connection complains that Zoom audio sounds robotic and choppy, though speed tests show 850 Mbps. Which metric is the prime suspect?",
        options: ["Insufficient Bandwidth", "High Jitter / Packet Loss", "Half-duplex fiber mismatch", "MAC address exhaustion"],
        correct: 1,
        explainCorrect: "Real-time audio/video requires low, steady latency; high jitter (variation in packet arrival times) and packet loss cause robotic audio even with high bandwidth.",
        explainWrong: "850 Mbps proves bandwidth is ample; single-mode fiber doesn't typically run half-duplex.",
        lessonRef: "Performance Metrics: Bandwidth, Throughput, Latency, Jitter & Duplex"
      },
      {
        level: "Advanced",
        question: "Why do routers drop Layer 2 broadcast frames (FF:FF:FF:FF:FF:FF) instead of forwarding them onto other subnets?",
        options: [
          "Routers cannot understand Ethernet headers",
          "To contain broadcast domains and prevent broadcast storms from flooding the entire internetwork",
          "Because broadcasts only work over UDP port 80",
          "Because IPv4 lacks a broadcast address"
        ],
        correct: 1,
        explainCorrect: "Each router interface defines a broadcast domain boundary; isolating broadcasts keeps local ARP/DHCP chatter from scaling into global meltdowns.",
        explainWrong: "Routers understand Ethernet on LAN ports; IPv4 does have broadcast addresses (255.255.255.255 and subnet directed broadcast).",
        lessonRef: "Unicast, Multicast & Broadcast Communication"
      }
    ]
  },

  {
    id: "s1-m3",
    sectionId: "sec1",
    number: 3,
    title: "OSI Model & TCP/IP Model",
    level: "Beginner",
    duration: "45 min",
    summary: "Deeply master all 7 OSI layers, their PDUs, headers, devices, encapsulation/decapsulation, troubleshooting workflows, and exact mapping to the 4-layer TCP/IP (DoD) suite.",
    labId: "osi_explorer",
    keyTerms: [
      { term: "Encapsulation", def: "Adding protocol headers (and L2 trailer) at each layer as data moves down the sender stack." },
      { term: "Decapsulation", def: "Stripping and validating headers layer-by-layer as data moves up the receiver stack." },
      { term: "PDU (Protocol Data Unit)", def: "Layer-specific data unit: Bits (L1), Frame (L2), Packet (L3), Segment/Datagram (L4), Data (L5-L7)." },
      { term: "TCP/IP Model", def: "4-layer practical Internet stack (Network Access, Internet, Transport, Application) mapped onto OSI." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 230" class="sim-svg">
        <text x="195" y="24" text-anchor="middle" fill="#22d3ee" font-size="13" font-weight="800">OSI 7-Layer Reference Model</text>
        <text x="615" y="24" text-anchor="middle" fill="#c084fc" font-size="13" font-weight="800">TCP/IP 4-Layer Practical Model</text>
        <!-- OSI Boxes -->
        <rect x="40" y="36" width="310" height="24" rx="4" fill="rgba(236,72,153,0.22)" stroke="#ec4899"/><text x="195" y="52" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L7 Application (HTTP, DNS, SSH) — Data</text>
        <rect x="40" y="63" width="310" height="24" rx="4" fill="rgba(217,70,239,0.2)" stroke="#d946ef"/><text x="195" y="79" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L6 Presentation (TLS, JSON, UTF-8) — Data</text>
        <rect x="40" y="90" width="310" height="24" rx="4" fill="rgba(168,85,247,0.2)" stroke="#a855f7"/><text x="195" y="106" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L5 Session (SMB, RPC, Dialogs) — Data</text>
        <rect x="40" y="117" width="310" height="24" rx="4" fill="rgba(6,182,212,0.22)" stroke="#06b6d4"/><text x="195" y="133" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L4 Transport (TCP, UDP, Ports) — Segment</text>
        <rect x="40" y="144" width="310" height="24" rx="4" fill="rgba(59,130,246,0.22)" stroke="#3b82f6"/><text x="195" y="160" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L3 Network (IPv4/IPv6, ICMP, OSPF) — Packet</text>
        <rect x="40" y="171" width="310" height="24" rx="4" fill="rgba(245,158,11,0.22)" stroke="#f59e0b"/><text x="195" y="187" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L2 Data Link (Ethernet, MAC, 802.1Q) — Frame</text>
        <rect x="40" y="198" width="310" height="24" rx="4" fill="rgba(16,185,129,0.22)" stroke="#10b981"/><text x="195" y="214" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L1 Physical (Cat6a, Fiber, Wi-Fi RF) — Bits</text>

        <!-- TCP/IP Mapped Boxes -->
        <rect x="450" y="36" width="330" height="78" rx="6" fill="rgba(217,70,239,0.16)" stroke="#c084fc"/><text x="615" y="79" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">Application Layer (Maps to OSI L5–L7)</text>
        <rect x="450" y="117" width="330" height="24" rx="4" fill="rgba(6,182,212,0.22)" stroke="#06b6d4"/><text x="615" y="133" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Transport Layer (Maps to OSI L4)</text>
        <rect x="450" y="144" width="330" height="24" rx="4" fill="rgba(59,130,246,0.22)" stroke="#3b82f6"/><text x="615" y="160" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Internet Layer (Maps to OSI L3)</text>
        <rect x="450" y="171" width="330" height="51" rx="6" fill="rgba(16,185,129,0.16)" stroke="#10b981"/><text x="615" y="201" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">Network Access / Link Layer (OSI L1–L2)</text>

        <path d="M355 75h90M355 129h90M355 156h90M355 196h90" stroke="#94a3b8" stroke-dasharray="4 3"/>
      </svg>
    `,
    concepts: [
      {
        title: "Why Layered Models Exist (Modularity & Interoperability)",
        analogy: "Think of shipping a fragile mug: You put it in a box (L4), print an address label (L3), put it in a mail truck (L2), which drives on asphalt roads (L1). Changing from a truck to an airplane doesn't require changing the mug or street address.",
        what: "The OSI (Open Systems Interconnection) 7-layer model is a conceptual framework standardizing how networking protocols interact cleanly through defined interfaces.",
        why: "Without layering, every application (Chrome, Outlook, Zoom) would need custom drivers for every Ethernet card, Wi-Fi chip, and fiber transceiver on Earth.",
        how: "Each layer communicates logically with its peer layer on the remote machine (e.g. L4 TCP talks to remote L4 TCP) by passing PDUs vertically down/up to adjacent layers on its own host.",
        realWorld: "When an engineer says 'It's a Layer 2 issue', everyone immediately knows to check switches, VLANs, MAC tables, and ARP rather than rewriting application code.",
        commonMistakes: "Treating OSI literally as 7 separate software daemons running in modern OS kernels. Real operating systems implement the 4-layer TCP/IP stack (RFC 1122), where L5–L7 live together in application/library space (e.g., browser + OpenSSL)."
      },
      {
        title: "Encapsulation & Decapsulation Step by Step",
        analogy: "Russian nesting dolls or putting a letter (L7) inside a registered envelope (L4), inside a city shipping box (L3), inside a local delivery van (L2).",
        what: "As data travels down the sender's stack, each layer prepends its own header (and L2 appends an FCS trailer). As it reaches the receiver, each layer reads and strips its matching header.",
        why: "Intermediate switches only inspect L2 headers; routers only inspect L3 headers; only the final destination inspects L4–L7. That separation keeps core networks blazing fast.",
        how: "Sender: App Data -> TCP adds Ports/Seq (Segment) -> IP adds Src/Dst IP (Packet) -> Ethernet adds Src/Dst MAC + FCS (Frame) -> NIC transmits Bits. Receiver reverses the exact order.",
        realWorld: "Inspecting any Wireshark capture shows these exact nested layers from bottom to top: Frame -> Ethernet II -> IPv4 -> TCP -> TLS -> HTTP.",
        commonMistakes: "Forgetting that intermediate routers rewrite Layer 2 Ethernet headers at EVERY hop while keeping the Layer 3 IP header (except TTL and checksum) intact end-to-end."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "What is the Protocol Data Unit (PDU) at OSI Layer 3 (Network Layer)?",
        options: ["Frame", "Segment", "Packet", "Bits"],
        correct: 2,
        explainCorrect: "Layer 3 (Network) encapsulates Transport segments into IP Packets.",
        explainWrong: "Frame is Layer 2, Segment is Layer 4 (TCP), Bits is Layer 1.",
        lessonRef: "Encapsulation & Decapsulation Step by Step"
      },
      {
        level: "Intermediate",
        question: "Which layer is responsible for encrypting data with TLS/SSL and formatting JSON/UTF-8 character sets in the OSI model?",
        options: ["Layer 3 (Network)", "Layer 4 (Transport)", "Layer 6 (Presentation)", "Layer 2 (Data Link)"],
        correct: 2,
        explainCorrect: "Layer 6 (Presentation) handles syntax, encoding (UTF-8), compression, and encryption (TLS).",
        explainWrong: "In TCP/IP this falls under Application, but in the 7-layer OSI model it is specifically Layer 6.",
        lessonRef: "Why Layered Models Exist (Modularity & Interoperability)"
      },
      {
        level: "Advanced",
        question: "As a packet traverses 4 routers between a laptop and a cloud server, how many times is its Layer 2 Ethernet header rewritten?",
        options: ["0 times", "1 time", "5 times (once per hop)", "Only if NAT is enabled"],
        correct: 2,
        explainCorrect: "Each link between adjacent L2/L3 hops is a new physical data-link hop: Laptop->R1, R1->R2, R2->R3, R3->R4, R4->Server = 5 L2 rewrites.",
        explainWrong: "Layer 2 MAC addresses only have local scope on a single broadcast segment.",
        lessonRef: "Encapsulation & Decapsulation Step by Step"
      }
    ]
  },

  {
    id: "s1-m4",
    sectionId: "sec1",
    number: 4,
    title: "Ethernet & Switching",
    level: "Intermediate",
    duration: "50 min",
    summary: "Master Ethernet 802.3 frames, CAM/MAC tables, learning/forwarding/flooding, collision vs broadcast domains, VLANs, 802.1Q trunking, STP/RSTP loop prevention, LACP link aggregation, and Port Security.",
    labId: "switch_mac_vlan",
    keyTerms: [
      { term: "CAM / MAC Table", def: "Switch memory mapping MAC address + VLAN ID -> Switch Port (ages out after ~300s)." },
      { term: "802.1Q Trunk", def: "Link carrying multiple VLANs by inserting a 4-byte VLAN tag (12-bit VID) into Ethernet frames." },
      { term: "STP / RSTP (802.1w)", def: "Blocks redundant switch paths logically to prevent Layer 2 broadcast storms while preserving failover." },
      { term: "LACP (802.3ad)", def: "Bundles multiple physical switch links into one logical high-bandwidth Port-Channel with load balancing." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 150" class="sim-svg">
        <text x="410" y="24" text-anchor="middle" fill="#fbbf24" font-size="13" font-weight="800">IEEE 802.3 Ethernet Frame with 802.1Q VLAN Tag</text>
        <rect x="20" y="44" width="95" height="60" fill="rgba(148,163,184,0.16)" stroke="#64748b"/>
        <text x="67" y="70" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Preamble+SFD</text>
        <text x="67" y="88" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">8 Bytes</text>

        <rect x="115" y="44" width="115" height="60" fill="rgba(245,158,11,0.18)" stroke="#f59e0b"/>
        <text x="172" y="70" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Dst MAC</text>
        <text x="172" y="88" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">6 Bytes</text>

        <rect x="230" y="44" width="115" height="60" fill="rgba(245,158,11,0.18)" stroke="#f59e0b"/>
        <text x="287" y="70" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">Src MAC</text>
        <text x="287" y="88" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">6 Bytes</text>

        <rect x="345" y="44" width="115" height="60" fill="rgba(6,182,212,0.22)" stroke="#06b6d4"/>
        <text x="402" y="70" text-anchor="middle" fill="#22d3ee" font-size="11" font-weight="700">802.1Q Tag</text>
        <text x="402" y="88" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">4B (VID 1-4094)</text>

        <rect x="460" y="44" width="90" height="60" fill="rgba(59,130,246,0.18)" stroke="#3b82f6"/>
        <text x="505" y="70" text-anchor="middle" fill="#60a5fa" font-size="11" font-weight="700">EtherType</text>
        <text x="505" y="88" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">2B (0x0800)</text>

        <rect x="550" y="44" width="165" height="60" fill="rgba(168,85,247,0.18)" stroke="#a855f7"/>
        <text x="632" y="70" text-anchor="middle" fill="#c084fc" font-size="11" font-weight="700">Payload (IP Packet)</text>
        <text x="632" y="88" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">46–1500 Bytes (MTU)</text>

        <rect x="715" y="44" width="85" height="60" fill="rgba(244,63,94,0.18)" stroke="#f43f5e"/>
        <text x="757" y="70" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">FCS (CRC)</text>
        <text x="757" y="88" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">4 Bytes</text>
      </svg>
    `,
    concepts: [
      {
        title: "Switch Operation: Learn, Forward, Flood & Domains",
        analogy: "A smart receptionist writes down every caller's extension (Source MAC) as soon as they speak, so future calls for them go straight to their desk instead of paging the whole building.",
        what: "Managed switches build a MAC Address Table by inspecting the Source MAC of every incoming frame. Forwarding uses the Destination MAC: known unicast goes out 1 port; unknown unicast, broadcast, and multicast flood out all other ports in that VLAN.",
        why: "Every switch port is its own Collision Domain (especially at Full Duplex, zero collisions occur), eliminating the shared-wire contention of legacy hubs. However, all ports in the same VLAN still share one Broadcast Domain.",
        how: "Managed switches support SNMP, VLANs, STP, LACP, QoS, and CLI/SSH, whereas unmanaged switches are plug-and-play. Layer 3 (Multilayer) switches combine hardware-accelerated L2 switching with L3 SVI routing on ASICs.",
        realWorld: "Auto-negotiation (IEEE 802.3u/ab) exchanges link pulses so both sides agree on 1000Mbps Full Duplex. Never hardcode one side to 100/Full while leaving the other on Auto — the Auto side falls back to Half Duplex, causing late collisions!",
        commonMistakes: "Assuming a Layer 2 switch isolates broadcasts by default. Without VLANs, a 48-port switch is still 1 big broadcast domain."
      },
      {
        title: "VLANs, Access Ports, 802.1Q Trunks & Inter-VLAN Routing",
        analogy: "VLANs slice one physical apartment building (switch) into separate soundproof floors using color-coded keycards (802.1Q tags) on the elevator (trunk link).",
        what: "A Virtual LAN (VLAN) logically groups ports into separate Layer 2 broadcast domains. Access ports belong to one untagged VLAN for end devices. Trunk ports carry multiple VLANs between switches or routers using 4-byte IEEE 802.1Q tags.",
        why: "Departments like Finance, Guest Wi-Fi, and Servers shouldn't share the same broadcast domain or direct L2 reachability for both security and performance.",
        how: "On a Trunk, all VLANs get an 802.1Q tag (TPID 0x8100 + 12-bit VLAN ID 1–4094) EXCEPT the Native VLAN (default VLAN 1; best practice: change to an unused VLAN like 999). Inter-VLAN routing requires either a Router-on-a-Stick (subinterfaces) or L3 Switch SVIs.",
        realWorld: "Enterprise standard: `switchport mode access; switchport access vlan 20` for HR PCs, and `switchport mode trunk; switchport trunk native vlan 999` on uplinks.",
        commonMistakes: "Native VLAN mismatch between two switches causes CDP/syslog warnings and can leak traffic across VLANs (VLAN hopping risk)."
      },
      {
        title: "STP/RSTP, LACP Link Aggregation & Port Security",
        analogy: "STP locks the emergency spare bridge until the main bridge collapses, preventing cars from driving in endless circles. LACP merges 4 highway lanes into one wide 4-lane expressway.",
        what: "Spanning Tree Protocol (STP 802.1D / Rapid STP 802.1w) prevents Layer 2 switching loops when redundant cables exist. LACP (802.3ad) bonds 2–8 links into one logical Port-Channel. Port Security limits allowed MAC addresses per access port.",
        why: "Ethernet frames have NO TTL field! A physical loop causes broadcasts to multiply infinitely in milliseconds (Broadcast Storm), crashing the entire LAN.",
        how: "STP elects one Root Bridge (lowest Bridge ID = Priority + MAC) and puts redundant loops into Blocking/Discarding state. RSTP converges in <1–2 seconds vs 30–50 seconds for legacy 802.1D. LACP negotiates bundles dynamically and load-balances flows via Src/Dst MAC/IP hashing.",
        realWorld: "Best practice on user access ports: enable `spanning-tree portfast` + `bpduguard` so PCs come online instantly and rogue switches plugged into wall jacks get err-disabled.",
        commonMistakes: "Forgetting BPDU Guard or plugging both ends of a patch cable into two access ports — instant L2 loop without STP."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "What does a switch do when it receives a unicast frame whose Destination MAC address is NOT yet in its MAC address table?",
        options: [
          "Drops the frame and sends ICMP Unreachable",
          "Floods the frame out all other ports in the same VLAN",
          "Queries DNS for the MAC address",
          "Rewrites the Destination MAC to FF:FF:FF:FF:FF:FF"
        ],
        correct: 1,
        explainCorrect: "Unknown unicast frames are flooded out all other forwarding ports belonging to the source port's VLAN.",
        explainWrong: "Switches don't send ICMP or query DNS; flooding preserves original destination MAC.",
        lessonRef: "Switch Operation: Learn, Forward, Flood & Domains"
      },
      {
        level: "Intermediate",
        question: "Why does Ethernet require Spanning Tree Protocol (STP/RSTP) when redundant links exist between switches?",
        options: [
          "Ethernet frames lack a TTL (Time-To-Live) field, so loops cause endless broadcast storms",
          "STP assigns IP addresses to switch ports",
          "Ethernet cannot run Full Duplex without STP",
          "STP encrypts 802.1Q trunk frames"
        ],
        correct: 0,
        explainCorrect: "Unlike IP packets (which expire when TTL=0), Ethernet frames have no hop counter, so L2 loops replicate broadcasts until CPU and links saturate.",
        explainWrong: "DHCP assigns IPs; STP is strictly for loop-free L2 topology.",
        lessonRef: "STP/RSTP, LACP Link Aggregation & Port Security"
      },
      {
        level: "Advanced",
        question: "A 1000BASE-T link has one side hardcoded to `100/Full` and the other left on `Auto-Negotiation`. What happens?",
        options: [
          "Both sides negotiate 1000/Full automatically",
          "The Auto side senses 100 Mbps via parallel detection and defaults to Half Duplex, causing late collisions",
          "The link stays down completely",
          "Traffic runs at 200 Mbps"
        ],
        correct: 1,
        explainCorrect: "When Auto-Negotiation receives no FLP bursts from a hardcoded peer, IEEE 802.3 parallel detection detects speed (100 Mbps) and safely assumes Half Duplex, creating a duplex mismatch!",
        explainWrong: "Link comes up, but severe late collisions and FCS errors cripple TCP throughput.",
        lessonRef: "Switch Operation: Learn, Forward, Flood & Domains"
      }
    ]
  }
);
