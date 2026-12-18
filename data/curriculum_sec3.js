/* ==========================================================================
   Section 3: ENTERPRISE NETWORK ARCHITECTURE (10 Modules)
   ========================================================================== */
window.NetPortal = window.NetPortal || {};
window.NetPortal.Modules = window.NetPortal.Modules || [];

window.NetPortal.Modules.push(
  {
    id: "s3-m1",
    sectionId: "sec3",
    number: 1,
    title: "Enterprise Network Fundamentals",
    level: "Intermediate",
    duration: "35 min",
    summary: "Understand what separates corporate networks from consumer LANs: HQ, branch offices, data centers, remote workers, segmentation, High Availability (99.999%), scalability, and living documentation.",
    labId: "enterprise_arch",
    keyTerms: [
      { term: "High Availability (HA)", def: "Eliminating Single Points of Failure (SPOFs) via dual switches, dual power supplies, dual ISPs, and sub-second failover." },
      { term: "Five Nines (99.999%)", def: "Maximum 5.26 minutes of unplanned downtime per year across mission-critical core infrastructure." },
      { term: "Network Segmentation", def: "Dividing corporate assets into isolated zones (Corp, Guest, IoT, Servers, Management) to contain breaches." },
      { term: "SoT (Source of Truth)", def: "Central IPAM/DCIM documentation (e.g., NetBox) tracking racks, VLANs, IPs, circuits, and physical patch maps." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 165" class="sim-svg">
        <rect x="20" y="30" width="175" height="105" rx="8" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/>
        <text x="107" y="55" text-anchor="middle" fill="#60a5fa" font-size="12" font-weight="700">HQ &amp; Campus LAN</text>
        <text x="107" y="78" text-anchor="middle" fill="currentColor" font-size="10.5">Redundant Core/Access</text>
        <text x="107" y="96" text-anchor="middle" fill="#94a3b8" font-size="10">802.1X + Corp/Guest Wi-Fi</text>

        <rect x="225" y="30" width="175" height="105" rx="8" fill="rgba(6,182,212,0.12)" stroke="#06b6d4"/>
        <text x="312" y="55" text-anchor="middle" fill="#22d3ee" font-size="12" font-weight="700">Internet &amp; WAN Edge</text>
        <text x="312" y="78" text-anchor="middle" fill="currentColor" font-size="10.5">Dual ISP + SD-WAN / MPLS</text>
        <text x="312" y="96" text-anchor="middle" fill="#94a3b8" font-size="10">HA Perimeter Firewalls</text>

        <rect x="430" y="30" width="175" height="105" rx="8" fill="rgba(168,85,247,0.12)" stroke="#a855f7"/>
        <text x="517" y="55" text-anchor="middle" fill="#c084fc" font-size="12" font-weight="700">Branch &amp; Remote</text>
        <text x="517" y="78" text-anchor="middle" fill="currentColor" font-size="10.5">Regional Offices + ZTNA</text>
        <text x="517" y="96" text-anchor="middle" fill="#94a3b8" font-size="10">IPsec + 5G LTE Backup</text>

        <rect x="635" y="30" width="165" height="105" rx="8" fill="rgba(16,185,129,0.12)" stroke="#10b981"/>
        <text x="717" y="55" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Data Center &amp; Cloud</text>
        <text x="717" y="78" text-anchor="middle" fill="currentColor" font-size="10.5">Spine-Leaf + AWS/Azure</text>
        <text x="717" y="96" text-anchor="middle" fill="#94a3b8" font-size="10">Direct Connect + DR</text>

        <path d="M195 82h30M400 82h30M605 82h30" stroke="#22d3ee" stroke-width="2"/>
      </svg>
    `,
    concepts: [
      {
        title: "Designing for Scale, Redundancy & Determinism",
        analogy: "A home router is a bicycle - cheap and easy to fix by rebooting. An enterprise network is a commercial airliner: twin engines (dual power/dual links), autopilot failover (HSRP/OSPF), black-box telemetry (Syslog/NetFlow), and strict pre-flight checklists (Change Management).",
        what: "Enterprise networks integrate Campus LANs, Branch Offices, Remote ZTNA/VPN users, On-Prem Data Centers, and Public Clouds under unified security, IP addressing, and SLA monitoring.",
        why: "A 1-hour core outage at a 5,000-person company halts phones, ERP, email, badge readers, and payment terminals, costing tens or hundreds of thousands of dollars.",
        how: "Design pillars: (1) **Modularity** (predictable per-floor & per-branch templates), (2) **Redundancy** (dual fiber paths, dual PSUs, Active/Standby or Active/Active firewalls), (3) **Segmentation** (VLANs + VRFs + Zones), (4) **Documentation** (updated L1-L3 diagrams, IPAM, runbooks).",
        realWorld: "Even the best redundancy fails if both 'redundant' ISP fibers run through the exact same street conduit and a single backhoe cuts both! Always verify physical carrier diversity.",
        commonMistakes: "Outdated Visio diagrams and spreadsheets nobody updates - leading to IP conflicts and mystery outages during emergencies."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "What does a Single Point of Failure (SPOF) mean in enterprise network design?",
        options: [
          "A firewall rule blocking one port",
          "Any single device, link, or power source whose failure takes down the network or critical service",
          "A single VLAN per department",
          "One DNS A record"
        ],
        correct: 1,
        explainCorrect: "High Availability designs eliminate SPOFs using dual uplinks, redundant switches/routers, and dual ISP circuits.",
        explainWrong: "Segmentation and DNS records are normal design elements.",
        lessonRef: "Designing for Scale, Redundancy & Determinism"
      },
      {
        level: "Intermediate",
        question: "Approximately how much unplanned downtime per year is allowed under a 'Five Nines' (99.999%) availability SLA?",
        options: ["8.76 hours", "52.6 minutes", "5.26 minutes", "30 seconds"],
        correct: 2,
        explainCorrect: "0.001% of 525,600 minutes/year = ~5.26 minutes/year total downtime.",
        explainWrong: "99.9% is 8.76 hours; 99.99% is 52.6 minutes.",
        lessonRef: "Designing for Scale, Redundancy & Determinism"
      },
      {
        level: "Advanced",
        question: "An office purchases two separate 1G fiber circuits from ISP-A and ISP-B, yet a single construction dig drops both circuits simultaneously. What design check was missed?",
        options: [
          "BGP AS_PATH prepending",
          "Physical path / last-mile conduit diversity verification",
          "STP PortFast",
          "NAT Overload"
        ],
        correct: 1,
        explainCorrect: "Logical carrier diversity means nothing if both ISPs lease the same physical trench/conduit entering the building!",
        explainWrong: "BGP cannot route around a shared physical fiber cut.",
        lessonRef: "Designing for Scale, Redundancy & Determinism"
      }
    ]
  },

  {
    id: "s3-m2",
    sectionId: "sec3",
    number: 2,
    title: "Enterprise Network Architecture (3-Tier, Collapsed Core, Spine-Leaf)",
    level: "Intermediate",
    duration: "45 min",
    summary: "Compare Three-Tier Campus (Access-Distribution-Core), Two-Tier Collapsed Core, and Spine-Leaf Data Center topologies, understanding North-South vs East-West traffic patterns.",
    labId: "enterprise_arch",
    keyTerms: [
      { term: "Three-Tier Campus", def: "Access (user ports/PoE) -> Distribution (policy/SVIs/HSRP) -> Core (ultra-fast L3 backbone)." },
      { term: "Collapsed Core (2-Tier)", def: "Combines Distribution + Core into one redundant L3 switch pair for small/medium campuses." },
      { term: "Spine-Leaf Fabric", def: "Every Leaf connects to every Spine (ECMP L3) guaranteeing deterministic 2-hop East-West latency in Data Centers." },
      { term: "East-West vs North-South", def: "North-South = user<->Internet/campus; East-West = server<->server inside the Data Center." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 175" class="sim-svg">
        <text x="200" y="22" text-anchor="middle" fill="#60a5fa" font-size="12.5" font-weight="800">Campus 3-Tier (North-South)</text>
        <rect x="115" y="34" width="170" height="28" rx="5" fill="rgba(59,130,246,0.22)" stroke="#3b82f6"/><text x="200" y="52" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">CORE (High-Speed L3)</text>
        <rect x="65" y="82" width="120" height="28" rx="5" fill="rgba(6,182,212,0.2)" stroke="#06b6d4"/><text x="125" y="100" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Distribution 1</text>
        <rect x="215" y="82" width="120" height="28" rx="5" fill="rgba(6,182,212,0.2)" stroke="#06b6d4"/><text x="275" y="100" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Distribution 2</text>
        <rect x="45" y="132" width="95" height="28" rx="5" fill="rgba(16,185,129,0.2)" stroke="#10b981"/><text x="92" y="150" text-anchor="middle" fill="currentColor" font-size="10.5">Access SW1</text>
        <rect x="152" y="132" width="95" height="28" rx="5" fill="rgba(16,185,129,0.2)" stroke="#10b981"/><text x="200" y="150" text-anchor="middle" fill="currentColor" font-size="10.5">Access SW2</text>
        <rect x="260" y="132" width="95" height="28" rx="5" fill="rgba(16,185,129,0.2)" stroke="#10b981"/><text x="307" y="150" text-anchor="middle" fill="currentColor" font-size="10.5">Access SW3</text>
        <path d="M160 62l-35 20M240 62l35 20M115 110l-22 22M135 110l65 22M265 110l-65 22M285 110l22 22" stroke="#475569" stroke-width="1.8"/>

        <text x="615" y="22" text-anchor="middle" fill="#c084fc" font-size="12.5" font-weight="800">Data Center Spine-Leaf (East-West)</text>
        <rect x="495" y="42" width="105" height="30" rx="5" fill="rgba(168,85,247,0.24)" stroke="#a855f7"/><text x="547" y="61" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Spine 1</text>
        <rect x="635" y="42" width="105" height="30" rx="5" fill="rgba(168,85,247,0.24)" stroke="#a855f7"/><text x="687" y="61" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Spine 2</text>
        <rect x="450" y="128" width="95" height="30" rx="5" fill="rgba(6,182,212,0.2)" stroke="#06b6d4"/><text x="497" y="147" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Leaf 1 (ToR)</text>
        <rect x="568" y="128" width="95" height="30" rx="5" fill="rgba(6,182,212,0.2)" stroke="#06b6d4"/><text x="615" y="147" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Leaf 2 (ToR)</text>
        <rect x="686" y="128" width="95" height="30" rx="5" fill="rgba(6,182,212,0.2)" stroke="#06b6d4"/><text x="733" y="147" text-anchor="middle" fill="currentColor" font-size="10.5" font-weight="700">Leaf 3 (ToR)</text>
        <path d="M530 72l-33 56M547 72l68 56M565 72l168 56M670 72l-173 56M687 72l-72 56M705 72l28 56" stroke="#c084fc" stroke-width="1.6"/>
      </svg>
    `,
    concepts: [
      {
        title: "Campus Hierarchy vs Spine-Leaf Data Center Fabrics",
        analogy: "A 3-Tier Campus is like a corporate office building (desks -> floor reception -> main lobby elevator); Spine-Leaf is a modern Amazon fulfillment warehouse where every aisle connects equally to every overhead conveyor.",
        what: "In a Campus LAN, Access switches provide PoE+ and 802.1X to users, Distribution switches terminate VLANs/ACLs/HSRP, and the Core forwards high-speed L3 packets between buildings without complex policy slowdowns. Small sites merge Core + Distribution into a Two-Tier Collapsed Core.",
        why: "Classic 3-Tier relied on STP blocking half the uplinks and suffered bottlenecks when server-to-server (East-West) microservice traffic exploded in data centers.",
        how: "Spine-Leaf uses Layer 3 ECMP across all uplinks (no STP blocked ports!) so any Leaf reaches any other Leaf in an identical hop count (Leaf -> Spine -> Leaf), scaling horizontally simply by adding Spine or Leaf switches.",
        realWorld: "Rule of thumb: Never connect Spine switches directly to each other, and never connect Leaf switches directly to each other (except MLAG/vPC peer-links for dual-homed servers).",
        commonMistakes: "Putting firewall ACLs or NAT on Core switches - keep the Core lean and ultra-fast; enforce policies at Distribution or dedicated Security/Firewall edges."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which layer in a Three-Tier Campus architecture connects end-user workstations, IP phones, and Wireless Access Points with PoE+?",
        options: ["Core Layer", "Distribution Layer", "Access Layer", "Spine Layer"],
        correct: 2,
        explainCorrect: "The Access Layer provides endpoint connectivity, PoE+, port security, and VLAN port assignment.",
        explainWrong: "Distribution handles aggregation/SVIs; Core handles high-speed backbone switching.",
        lessonRef: "Campus Hierarchy vs Spine-Leaf Data Center Fabrics"
      },
      {
        level: "Intermediate",
        question: "When should an enterprise choose a Two-Tier (Collapsed Core) design over Three-Tier?",
        options: [
          "When building a global hyperscale cloud",
          "For small-to-medium offices or single buildings where Distribution and Core can safely reside on one redundant switch pair",
          "When STP must be disabled globally",
          "Only for wireless networks"
        ],
        correct: 1,
        explainCorrect: "Collapsed Core reduces hardware cost, rack space, and hop latency in single-building or midsize sites while keeping full redundancy.",
        explainWrong: "Large multi-building campuses still benefit from a dedicated Core tier.",
        lessonRef: "Campus Hierarchy vs Spine-Leaf Data Center Fabrics"
      },
      {
        level: "Advanced",
        question: "Why did Data Centers replace STP-based 3-Tier designs with Layer 3 Spine-Leaf architectures?",
        options: [
          "Spine-Leaf uses hubs instead of switches",
          "All Leaf-to-Spine links remain active via L3 ECMP (zero STP blocked bandwidth) and deliver predictable low-latency East-West paths",
          "Spine-Leaf eliminates IP addresses",
          "Spine switches act as DHCP servers for the Internet"
        ],
        correct: 1,
        explainCorrect: "ECMP utilizes 100% of uplink bandwidth simultaneously with deterministic 2-hop server-to-server latency.",
        explainWrong: "STP blocks redundant links, wasting 50%+ of expensive 100G optics.",
        lessonRef: "Campus Hierarchy vs Spine-Leaf Data Center Fabrics"
      }
    ]
  },

  {
    id: "s3-m3",
    sectionId: "sec3",
    number: 3,
    title: "Enterprise VLAN Architecture",
    level: "Intermediate",
    duration: "45 min",
    summary: "Design real corporate departmental segmentation (VLAN 10 IT, 20 HR, 30 Finance, 40 Eng, 50 Guest, 60 Servers, 70 Mgmt) with trunks, inter-VLAN routing, DHCP scopes, and ACL isolation.",
    labId: "switch_mac_vlan",
    keyTerms: [
      { term: "Departmental VLANs", def: "Separate L2 broadcast domains & IP subnets per business function (e.g., Finance VLAN 30, Guest VLAN 50)." },
      { term: "SVI (Switched Virtual Interface)", def: "Virtual L3 interface (`interface Vlan30`) on a Multilayer Switch acting as the subnet's default gateway." },
      { term: "Management VLAN (VLAN 70)", def: "Dedicated restricted VLAN for switch/AP SSH & SNMP management, unreachable by regular users or guests." },
      { term: "Inter-VLAN ACLs", def: "Stateless/Stateful policies controlling which VLANs can reach Servers (VLAN 60) while blocking Guest -> Corp." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 155" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#22d3ee" font-size="13" font-weight="800">Corporate VLAN Segmentation Plan (Acme Corp)</text>
        <rect x="20" y="38" width="110" height="96" rx="7" fill="rgba(59,130,246,0.16)" stroke="#3b82f6"/><text x="75" y="60" text-anchor="middle" fill="#60a5fa" font-size="11" font-weight="700">VLAN 10: IT</text><text x="75" y="84" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="monospace">10.10.10.0/24</text><text x="75" y="108" text-anchor="middle" fill="#94a3b8" font-size="9.5">Full Admin Access</text>
        <rect x="135" y="38" width="110" height="96" rx="7" fill="rgba(16,185,129,0.16)" stroke="#10b981"/><text x="190" y="60" text-anchor="middle" fill="#34d399" font-size="11" font-weight="700">VLAN 20: HR</text><text x="190" y="84" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="monospace">10.10.20.0/24</text><text x="190" y="108" text-anchor="middle" fill="#94a3b8" font-size="9.5">HRIS Portal Only</text>
        <rect x="250" y="38" width="110" height="96" rx="7" fill="rgba(168,85,247,0.16)" stroke="#a855f7"/><text x="305" y="60" text-anchor="middle" fill="#c084fc" font-size="11" font-weight="700">VLAN 30: Fin</text><text x="305" y="84" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="monospace">10.10.30.0/24</text><text x="305" y="108" text-anchor="middle" fill="#94a3b8" font-size="9.5">PCI/ERP Isolated</text>
        <rect x="365" y="38" width="110" height="96" rx="7" fill="rgba(6,182,212,0.16)" stroke="#06b6d4"/><text x="420" y="60" text-anchor="middle" fill="#22d3ee" font-size="11" font-weight="700">VLAN 40: Eng</text><text x="420" y="84" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="monospace">10.10.40.0/23</text><text x="420" y="108" text-anchor="middle" fill="#94a3b8" font-size="9.5">Dev/CI Clusters</text>
        <rect x="480" y="38" width="110" height="96" rx="7" fill="rgba(245,158,11,0.16)" stroke="#f59e0b"/><text x="535" y="60" text-anchor="middle" fill="#fbbf24" font-size="11" font-weight="700">VLAN 50: Guest</text><text x="535" y="84" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="monospace">172.30.50.0/24</text><text x="535" y="108" text-anchor="middle" fill="#fb7185" font-size="9.5">Internet ONLY!</text>
        <rect x="595" y="38" width="105" height="96" rx="7" fill="rgba(236,72,153,0.16)" stroke="#ec4899"/><text x="647" y="60" text-anchor="middle" fill="#f472b6" font-size="11" font-weight="700">VLAN 60: Srv</text><text x="647" y="84" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="monospace">10.10.60.0/24</text><text x="647" y="108" text-anchor="middle" fill="#94a3b8" font-size="9.5">AD/DNS/Apps</text>
        <rect x="705" y="38" width="100" height="96" rx="7" fill="rgba(244,63,94,0.16)" stroke="#f43f5e"/><text x="755" y="60" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">VLAN 70: Mgmt</text><text x="755" y="84" text-anchor="middle" fill="currentColor" font-size="9.5" font-family="monospace">10.10.70.0/24</text><text x="755" y="108" text-anchor="middle" fill="#94a3b8" font-size="9.5">Switch/AP SSH</text>
      </svg>
    `,
    concepts: [
      {
        title: "End-to-End Corporate VLAN Design & Policy Isolation",
        analogy: "VLANs are separate bank vaults inside one building; Inter-VLAN Routing with ACLs/Firewalls are the armored doors checking credentials between vaults.",
        what: "Every department receives its own VLAN ID, dedicated IP subnet, and DHCP scope (using `ip helper-address` to reach centralized DHCP in VLAN 60). Guest Wi-Fi (VLAN 50) uses an unroutable or VRF-isolated subnet straight to the Internet firewall.",
        why: "If a visitor on Guest Wi-Fi (VLAN 50) has malware, VLAN isolation + Guest ACLs guarantee they cannot scan Finance PCs (VLAN 30) or SSH into switches (VLAN 70).",
        how: "Create VLANs on all switches -> assign Access ports (`switchport access vlan 30`) -> allow only needed VLANs on Trunks (`switchport trunk allowed vlan 10,20,30,40,50,60,70`) -> enforce ACLs/Firewall rules at the L3 boundary (SVI or Internal Firewall).",
        realWorld: "Always pair 1 VLAN = 1 IP Subnet cleanly (e.g., VLAN `X` -> `10.10.X.0/24`). Never put two different IP subnets on the same VLAN, or broadcasts mix!",
        commonMistakes: "Enabling `ip routing` on the Distribution switch and forgetting to add ACLs/Firewall rules - by default, a Layer 3 switch routes ALL SVIs to ALL SVIs, accidentally letting Guest VLAN 50 reach Finance VLAN 30!"
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "In our standard enterprise design (VLAN 50 Guest Wi-Fi, VLAN 30 Finance), why must VLAN 50 be blocked from routing to VLAN 30?",
        options: [
          "Switches don't support more than 2 VLANs",
          "To prevent untrusted visitor devices from accessing confidential Finance workstations and ERP systems",
          "Guest Wi-Fi doesn't use IP addresses",
          "VLAN 50 only supports IPv6"
        ],
        correct: 1,
        explainCorrect: "Guest networks are untrusted zones and should only reach the Internet (and optionally DNS/DHCP), never internal corporate subnets.",
        explainWrong: "Modern switches support up to 4094 VLANs.",
        lessonRef: "End-to-End Corporate VLAN Design & Policy Isolation"
      },
      {
        level: "Intermediate",
        question: "You create SVI `interface Vlan30` and `interface Vlan50` on a Layer 3 switch with `ip routing` enabled, and realize Guest users can ping Finance PCs! Why?",
        options: [
          "802.1Q tagging broke",
          "L3 switches route between all directly connected SVIs by default unless restricted by ACLs, VRFs, or an inline firewall",
          "STP forwarded the pings across VLANs",
          "DHCP bridged both subnets"
        ],
        correct: 1,
        explainCorrect: "L3 routing tables know all connected SVIs; security requires explicit ACLs or VRF-Lite/Firewall separation for Guest VLANs.",
        explainWrong: "STP operates at L2 inside each VLAN/instance, not across L3 SVIs.",
        lessonRef: "End-to-End Corporate VLAN Design & Policy Isolation"
      },
      {
        level: "Advanced",
        question: "Why is `switchport trunk allowed vlan ...` considered an enterprise best practice instead of leaving all 4094 VLANs allowed on every trunk?",
        options: [
          "It doubles cable speed",
          "It prunes unnecessary broadcast/multicast flooding and STP instances from switches that don't host those VLANs, and reduces VLAN-hopping exposure",
          "It disables MAC learning",
          "It converts trunks into access ports"
        ],
        correct: 1,
        explainCorrect: "Manual trunk pruning eliminates unneeded broadcast/STP traffic across uplinks and enforces strict topology boundaries.",
        explainWrong: "Link speed remains 1G/10G regardless of allowed VLAN list.",
        lessonRef: "End-to-End Corporate VLAN Design & Policy Isolation"
      }
    ]
  },

  {
    id: "s3-m4",
    sectionId: "sec3",
    number: 4,
    title: "Enterprise Routing Architecture (OSPF, BGP, HSRP/VRRP, ECMP)",
    level: "Advanced",
    duration: "45 min",
    summary: "Engineer resilient enterprise routing: OSPF internals, BGP WAN/edge, route redistribution, redundant First-Hop gateways (HSRP/VRRP), and Equal-Cost Multi-Path (ECMP) scaling.",
    labId: "routing_lpm",
    keyTerms: [
      { term: "HSRP / VRRP (FHRP)", def: "First-Hop Redundancy Protocols sharing a virtual gateway IP/MAC across two routers so LAN hosts survive a router crash." },
      { term: "ECMP", def: "Equal-Cost Multi-Path routing hashing flows across multiple equal-metric paths simultaneously." },
      { term: "Route Redistribution", def: "Injecting routes from one protocol (e.g. OSPF) into another (e.g. BGP) - requires tagging/filtering to avoid loops!" },
      { term: "vPC / StackWise / MLAG", def: "Multi-chassis link aggregation turning two physical switches into one logical L2/L3 pair." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 155" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#60a5fa" font-size="13" font-weight="800">First-Hop Redundancy (HSRP / VRRP) + Core ECMP</text>
        <rect x="65" y="45" width="160" height="44" rx="8" fill="rgba(59,130,246,0.2)" stroke="#3b82f6"/>
        <text x="145" y="65" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Dist-R1 (ACTIVE)</text>
        <text x="145" y="81" text-anchor="middle" fill="#34d399" font-size="10" font-family="monospace">Real .2 | VIP .1</text>

        <rect x="595" y="45" width="160" height="44" rx="8" fill="rgba(59,130,246,0.14)" stroke="#64748b"/>
        <text x="675" y="65" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">Dist-R2 (STANDBY)</text>
        <text x="675" y="81" text-anchor="middle" fill="#fbbf24" font-size="10" font-family="monospace">Real .3 | VIP .1</text>

        <rect x="295" y="102" width="230" height="40" rx="8" fill="rgba(6,182,212,0.18)" stroke="#06b6d4"/>
        <text x="410" y="120" text-anchor="middle" fill="#22d3ee" font-size="11" font-weight="700">LAN Hosts Gateway = 10.10.10.1</text>
        <text x="410" y="135" text-anchor="middle" fill="#94a3b8" font-size="9.5">Failover &lt;1s with BFD / Sub-sec timers</text>
        <path d="M225 67h370M145 89l150 28M675 89l-150 28" stroke="#22d3ee" stroke-width="1.8"/>
      </svg>
    `,
    concepts: [
      {
        title: "Eliminating Gateway Failure & Scaling Bandwidth",
        analogy: "HSRP/VRRP gives two redundant bank tellers one shared counter number (`10.10.10.1`): customers always walk to counter `.1`, and if Teller A steps away, Teller B picks up the exact virtual nameplate seamlessly.",
        what: "End hosts only hold ONE Default Gateway IP. HSRP (Cisco) and VRRP (open standard RFC 5798) let two Distribution routers share a Virtual IP (`.1`) and Virtual MAC. Meanwhile, OSPF/BGP **ECMP** spreads upstream traffic across multiple active uplinks simultaneously.",
        why: "Even if you buy two Distribution routers, a PC pointing statically to `.2` dies when Router 1 reboots unless FHRP provides a floating virtual `.1`.",
        how: "Active router answers ARP for `.1` with the virtual MAC (`0000.5e00.01XX` for VRRP). Combine with **BFD (Bidirectional Forwarding Detection)** for <100 ms dead-peer detection. For routing between OSPF (campus) and BGP (WAN), use route-maps + route tagging during redistribution so routes never feed back in loops.",
        realWorld: "Always redistribute ONLY summarized campus blocks (e.g. `10.10.0.0/16`) into WAN BGP rather than leaking 50 flapping `/24` LAN interfaces globally.",
        commonMistakes: "Doing two-way mutual route redistribution between OSPF and EIGRP/BGP without route tags or prefix-lists - a classic cause of sub-optimal routing and routing loops!"
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "What problem do HSRP and VRRP solve on an enterprise LAN?",
        options: [
          "They compress HTTP packets",
          "They provide a redundant virtual Default Gateway IP/MAC across two routers so LAN hosts stay online if one router fails",
          "They replace DNS",
          "They encrypt Wi-Fi"
        ],
        correct: 1,
        explainCorrect: "HSRP/VRRP allow hosts to use one virtual gateway IP while two physical routers back it up Active/Standby.",
        explainWrong: "They operate strictly at the First-Hop gateway.",
        lessonRef: "Eliminating Gateway Failure & Scaling Bandwidth"
      },
      {
        level: "Intermediate",
        question: "How does ECMP (Equal-Cost Multi-Path) prevent packet reordering within a single TCP download when load-balancing across 4 uplinks?",
        options: [
          "By sending every other packet down a different link (per-packet round robin)",
          "By hashing the 5-tuple (Src/Dst IP, Ports, Proto) so all packets of a given flow follow the same link",
          "By turning off TCP sequence numbers",
          "By slowing all links to 10 Mbps"
        ],
        correct: 1,
        explainCorrect: "Per-flow hashing keeps packets of the same TCP flow on one physical path (preserving order) while spreading different flows across all 4 links.",
        explainWrong: "Per-packet round robin causes out-of-order delivery and spurious TCP retransmissions.",
        lessonRef: "Eliminating Gateway Failure & Scaling Bandwidth"
      },
      {
        level: "Advanced",
        question: "What is the biggest operational danger of configuring mutual two-way route redistribution between OSPF and BGP on two border routers without route tags/filters?",
        options: [
          "VLAN IDs reset to 1",
          "Routing loops and route feedback where redistributed routes are re-learned at a better AD and re-injected back",
          "DHCP leases expire immediately",
          "SFP lasers burn out"
        ],
        correct: 1,
        explainCorrect: "Two-point mutual redistribution without tags/route-maps can cause Domain A routes to leak into Domain B and bounce back into Domain A with lower Administrative Distance.",
        explainWrong: "Always tag and filter redistributed prefixes at boundary points.",
        lessonRef: "Eliminating Gateway Failure & Scaling Bandwidth"
      }
    ]
  },

  {
    id: "s3-m5",
    sectionId: "sec3",
    number: 5,
    title: "Enterprise Firewall Architecture (Zones, DMZ, East-West)",
    level: "Advanced",
    duration: "45 min",
    summary: "Architect defense-in-depth firewalls: Perimeter NGFW vs Internal Segmentation Firewalls (ISFW), DMZs, Security Zones, North-South vs East-West inspection, HA clusters, and NAT/VPN termination.",
    labId: "nat_firewall",
    keyTerms: [
      { term: "Security Zones", def: "Logical interfaces grouped by trust level (Untrust/Internet, DMZ, Trust/User, Server/DC, Mgmt)." },
      { term: "DMZ (Demilitarized Zone)", def: "Isolated buffer zone for public-facing servers (Web, Reverse Proxy, Mail) with zero direct access into Corporate Trust." },
      { term: "North-South vs East-West FW", def: "North-South protects perimeter Internet edge; East-West ISFW stops lateral ransomware spread inside the company." },
      { term: "Active/Passive HA Cluster", def: "Two synchronized firewalls mirroring stateful session tables so failover drops zero active connections." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 165" class="sim-svg">
        <rect x="25" y="48" width="150" height="72" rx="8" fill="rgba(168,85,247,0.14)" stroke="#a855f7"/><text x="100" y="78" text-anchor="middle" fill="#c084fc" font-size="11.5" font-weight="700">UNTRUST Zone</text><text x="100" y="98" text-anchor="middle" fill="#94a3b8" font-size="10">Internet / Threats</text>
        <rect x="225" y="34" width="165" height="100" rx="8" fill="rgba(244,63,94,0.16)" stroke="#f43f5e"/><text x="307" y="64" text-anchor="middle" fill="#fb7185" font-size="12" font-weight="800">Perimeter NGFW</text><text x="307" y="86" text-anchor="middle" fill="currentColor" font-size="10">HA Pair + IPS + NAT</text><text x="307" y="106" text-anchor="middle" fill="#94a3b8" font-size="9.5">App-ID + SSL Inspection</text>
        <rect x="440" y="16" width="155" height="58" rx="8" fill="rgba(245,158,11,0.15)" stroke="#f59e0b"/><text x="517" y="42" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">DMZ Zone</text><text x="517" y="59" text-anchor="middle" fill="#94a3b8" font-size="9.5">Public Web / Mail / VPN</text>
        <rect x="440" y="94" width="155" height="58" rx="8" fill="rgba(16,185,129,0.15)" stroke="#10b981"/><text x="517" y="120" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">TRUST / Campus</text><text x="517" y="137" text-anchor="middle" fill="#94a3b8" font-size="9.5">User VLANs (802.1X)</text>
        <rect x="645" y="94" width="155" height="58" rx="8" fill="rgba(6,182,212,0.15)" stroke="#06b6d4"/><text x="722" y="120" text-anchor="middle" fill="#22d3ee" font-size="11.5" font-weight="700">DC / ISFW Zone</text><text x="722" y="137" text-anchor="middle" fill="#94a3b8" font-size="9.5">East-West Micro-seg</text>
        <path d="M175 84h50M390 64l50-18M390 106l50 18M595 123h50" stroke="#fb7185" stroke-width="2"/>
      </svg>
    `,
    concepts: [
      {
        title: "Zone-Based Enterprise Firewalling & East-West Defense",
        analogy: "A submarine has watertight bulkheads between compartments so flooding in one room doesn't sink the entire vessel - Internal Segmentation Firewalls are your network's watertight bulkheads.",
        what: "Enterprise firewalls enforce Zone-to-Zone policies (`Trust -> Untrust`, `Untrust -> DMZ`, `User -> DC-App`) using Application-Aware NGFW inspection (detecting SSH tunneling on port 443, blocking malware signatures, and terminating TLS/IPsec).",
        why: "If an employee opens a phishing attachment in the Campus Trust Zone, perimeter firewalls never even see lateral SMB/RDP attacks moving East-West toward Data Center servers unless an Internal Segmentation Firewall (ISFW) sits in between.",
        how: "HA pairs sync state tables continuously over a dedicated HA link. Rules follow Least Privilege: specify exact Source Zone, Source Subnet/User Identity, Destination Zone, Destination IP, Application/Port, and Action + Logging.",
        realWorld: "Strict DMZ rule: `DMZ -> Trust` is **DENIED** by default! If a DMZ web server needs database data, only `DMZ-Web -> DC-DB:TCP/5432` is allowed (or the internal server pulls data), never open `Any`.",
        commonMistakes: "Asymmetric routing around a Stateful Firewall! If outbound SYN goes through Firewall-1 and return SYN-ACK bypasses Firewall-1 via another router, the stateful firewall drops the connection!"
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Why should a company place its public-facing web server in a DMZ instead of inside the internal Corporate Trust LAN?",
        options: [
          "DMZ ports run at 100 Gbps",
          "If the public server is compromised, firewall policies isolate it from directly attacking internal employee PCs and databases",
          "DMZs don't require IP addresses",
          "Browsers only trust DMZ servers"
        ],
        correct: 1,
        explainCorrect: "A DMZ acts as a contained buffer zone separating Internet-exposed services from sensitive internal zones.",
        explainWrong: "Link speeds and browser behavior are unaffected by DMZ placement.",
        lessonRef: "Zone-Based Enterprise Firewalling & East-West Defense"
      },
      {
        level: "Intermediate",
        question: "What kind of traffic does an Internal Segmentation Firewall (ISFW) inspect that a traditional Internet perimeter firewall misses?",
        options: ["North-South web browsing", "East-West lateral traffic between internal VLANs, departments, and Data Center tiers", "Subsea BGP advertisements", "2.4 GHz Wi-Fi beacons"],
        correct: 1,
        explainCorrect: "East-West firewalls inspect internal subnet-to-subnet traffic, stopping ransomware lateral movement.",
        explainWrong: "Perimeter firewalls only see North-South traffic crossing to/from the Internet.",
        lessonRef: "Zone-Based Enterprise Firewalling & East-West Defense"
      },
      {
        level: "Advanced",
        question: "After adding a second parallel router path, TCP connections through a Stateful Firewall abruptly stall right after `SYN`. What likely happened?",
        options: [
          "Asymmetric routing caused `SYN` to pass through the firewall while `SYN-ACK` took the bypass path, failing stateful inspection",
          "MAC table overflowed",
          "UDP checksum mismatch",
          "DNS cache poisoned"
        ],
        correct: 0,
        explainCorrect: "Stateful firewalls must see both directions of a handshake (or sync state in an HA cluster) to track TCP state; asymmetric paths break stateful inspection.",
        explainWrong: "MAC tables and DNS don't stall established L3 SYN flows asymmetrically.",
        lessonRef: "Zone-Based Enterprise Firewalling & East-West Defense"
      }
    ]
  },

  {
    id: "s3-m6",
    sectionId: "sec3",
    number: 6,
    title: "Enterprise WAN Architecture (MPLS, IPsec, SD-WAN)",
    level: "Intermediate",
    duration: "45 min",
    summary: "Compare MPLS, Dedicated Internet Access (DIA), Broadband/5G cellular backup, Site-to-Site IPsec VPNs, and modern SD-WAN application-aware steering across HQ, branches, and cloud.",
    labId: "ospf_bgp",
    keyTerms: [
      { term: "MPLS", def: "Carrier-managed private WAN using short labels (LSPs) with strict QoS SLAs - high reliability, higher cost." },
      { term: "DIA (Dedicated Internet Access)", def: "Symmetric enterprise fiber with guaranteed SLA bandwidth and static IPs, vs cheaper asymmetric broadband." },
      { term: "SD-WAN", def: "Software-Defined WAN abstracting MPLS + DIA + 5G into encrypted IPsec overlays steered dynamically by real-time loss/jitter." },
      { term: "Local Internet Breakout", def: "Sending SaaS/Cloud traffic (M365, Zoom) straight out a branch's local DIA link instead of backhauling to HQ." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 155" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#22d3ee" font-size="13" font-weight="800">Hybrid SD-WAN Connecting Branch, HQ, Data Center &amp; Cloud</text>
        <rect x="25" y="45" width="160" height="86" rx="8" fill="rgba(59,130,246,0.14)" stroke="#3b82f6"/><text x="105" y="75" text-anchor="middle" fill="#60a5fa" font-size="12" font-weight="700">Branch Office</text><text x="105" y="96" text-anchor="middle" fill="currentColor" font-size="10">SD-WAN Edge</text><text x="105" y="114" text-anchor="middle" fill="#94a3b8" font-size="9.5">DIA + Broadband + 5G</text>
        <rect x="260" y="34" width="240" height="44" rx="8" fill="rgba(168,85,247,0.14)" stroke="#a855f7"/><text x="380" y="55" text-anchor="middle" fill="#c084fc" font-size="11" font-weight="700">Underlay 1: MPLS Private Circuit</text><text x="380" y="70" text-anchor="middle" fill="#94a3b8" font-size="9.5">Low Jitter (VoIP/ERP Priority)</text>
        <rect x="260" y="96" width="240" height="44" rx="8" fill="rgba(6,182,212,0.14)" stroke="#06b6d4"/><text x="380" y="117" text-anchor="middle" fill="#22d3ee" font-size="11" font-weight="700">Underlay 2: DIA + 5G IPsec Overlay</text><text x="380" y="132" text-anchor="middle" fill="#94a3b8" font-size="9.5">Sub-sec Brownout Failover + Local SaaS</text>
        <rect x="580" y="45" width="215" height="86" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981"/><text x="687" y="75" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">HQ / DC / Cloud</text><text x="687" y="96" text-anchor="middle" fill="currentColor" font-size="10">Hub Gateways + AWS/Azure</text><text x="687" y="114" text-anchor="middle" fill="#94a3b8" font-size="9.5">Central Orchestrator Policy</text>
        <path d="M185 75l75-18M185 98l75 18M500 57l80 18M500 116l80-18" stroke="#22d3ee" stroke-width="2"/>
      </svg>
    `,
    concepts: [
      {
        title: "From Legacy MPLS Backhaul to Application-Aware SD-WAN",
        analogy: "Legacy MPLS backhaul is forcing every delivery truck from every branch to drive through HQ before visiting the local grocery store; SD-WAN puts GPS traffic-aware dispatchers in every branch using both toll highways (MPLS) and local expressways (DIA/5G) simultaneously.",
        what: "Traditional WANs used expensive carrier MPLS circuits backhauling all branch Internet/SaaS traffic to HQ firewalls. Modern SD-WAN bonds MPLS, DIA fiber, Broadband, and 5G cellular using encrypted IPsec tunnels managed from a central controller.",
        why: "When Microsoft 365, Zoom, and AWS replaced on-prem HQ servers, hair-pinning branch cloud traffic through HQ wasted expensive MPLS bandwidth and added 60+ ms of lag.",
        how: "SD-WAN continuously measures packet loss, latency, and jitter across every underlay link (Active-Active!). If DIA starts dropping 3% of packets ('brownout' where the link is still technically UP), SD-WAN seamlessly shifts VoIP flows to MPLS or 5G in milliseconds without dropping the call!",
        realWorld: "Classic enterprise branch template: Primary 1G DIA + Secondary Broadband/LTE 5G + Local SaaS Breakout + Automated IPsec overlay back to HQ & Cloud VPCs.",
        commonMistakes: "Assuming SD-WAN fixes bad ISP physics - SD-WAN cannot create bandwidth out of thin air; if both underlays share the same congested local tower or conduit, calls still suffer."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Why do enterprises add a 5G/LTE cellular modem as a backup WAN link at retail and branch offices?",
        options: [
          "To replace internal Ethernet switches",
          "Because cellular uses wireless carrier infrastructure independent of buried fiber/cable conduits, surviving street construction cuts",
          "Because 5G eliminates IP addressing",
          "To boost Wi-Fi signal inside the office"
        ],
        correct: 1,
        explainCorrect: "Cellular provides true physical path diversity against local ground/fiber cuts at low monthly cost.",
        explainWrong: "Cellular is strictly for WAN backup/branch uplinks, not internal LAN Wi-Fi.",
        lessonRef: "From Legacy MPLS Backhaul to Application-Aware SD-WAN"
      },
      {
        level: "Intermediate",
        question: "What problem does 'Local Internet Breakout' in SD-WAN solve for branch employees using Microsoft 365, Salesforce, and Zoom?",
        options: [
          "It removes TLS encryption",
          "It sends trusted SaaS traffic straight from the branch's local DIA link instead of hairpinning through HQ's WAN",
          "It disables DNS caching",
          "It forces all traffic over MPLS"
        ],
        correct: 1,
        explainCorrect: "Direct local breakout cuts latency to nearby cloud edge POPs and frees HQ WAN bandwidth.",
        explainWrong: "SaaS traffic stays TLS-encrypted end-to-end.",
        lessonRef: "From Legacy MPLS Backhaul to Application-Aware SD-WAN"
      },
      {
        level: "Advanced",
        question: "How does SD-WAN outperform traditional BGP/OSPF failover during an ISP 'brownout' (link stays physically UP, but suffers 8% packet loss and 120ms jitter)?",
        options: [
          "SD-WAN turns off IPsec",
          "SD-WAN continuously probes SLA metrics (loss/latency/jitter) per path and steers sensitive apps like VoIP to a clean path before total link failure",
          "SD-WAN increases TCP window size to 1 GB",
          "SD-WAN reboots the ISP router"
        ],
        correct: 1,
        explainCorrect: "Traditional routing only detects hard link-down or dead neighbor timers; SD-WAN actively monitors real-time path quality (SLA probes) to steer around degraded links.",
        explainWrong: "Link stays physically UP during brownouts, fooling basic routing.",
        lessonRef: "From Legacy MPLS Backhaul to Application-Aware SD-WAN"
      }
    ]
  },

  {
    id: "s3-m7",
    sectionId: "sec3",
    number: 7,
    title: "Enterprise Wireless Architecture",
    level: "Intermediate",
    duration: "40 min",
    summary: "Deploy corporate Wi-Fi at scale: Wireless LAN Controllers, Lightweight APs, SSID-to-VLAN mapping, 802.1X/RADIUS EAP-TLS, guest captive portals, and seamless multi-floor roaming.",
    labId: "wifi_roaming",
    keyTerms: [
      { term: "Lightweight AP + WLC", def: "APs boot minimal firmware and pull RF channels, power, SSIDs, and security policies centrally from a Wireless Controller." },
      { term: "SSID-to-VLAN Mapping", def: "Corp-WiFi SSID maps to internal VLAN 10/40; Guest-WiFi SSID maps to isolated VLAN 50." },
      { term: "EAP-TLS (802.1X)", def: "Gold-standard enterprise Wi-Fi authentication using mutual client & RADIUS server X.509 certificates (no passwords to phish)." },
      { term: "RRM (Radio Resource Mgmt)", def: "Controller AI automatically tunes AP channels and transmit power across floors to minimize interference." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 155" class="sim-svg">
        <rect x="30" y="38" width="175" height="86" rx="8" fill="rgba(6,182,212,0.14)" stroke="#06b6d4"/><text x="117" y="65" text-anchor="middle" fill="#22d3ee" font-size="11.5" font-weight="700">Ceiling Light APs</text><text x="117" y="86" text-anchor="middle" fill="currentColor" font-size="10">SSID: Corp (VLAN 10)</text><text x="117" y="104" text-anchor="middle" fill="#fbbf24" font-size="10">SSID: Guest (VLAN 50)</text>
        <rect x="290" y="38" width="220" height="86" rx="8" fill="rgba(59,130,246,0.14)" stroke="#3b82f6"/><text x="400" y="65" text-anchor="middle" fill="#60a5fa" font-size="11.5" font-weight="700">WLC / Cloud Controller</text><text x="400" y="86" text-anchor="middle" fill="currentColor" font-size="10">CAPWAP Mgmt + RRM</text><text x="400" y="104" text-anchor="middle" fill="#94a3b8" font-size="9.5">802.11k/v/r Fast Roaming</text>
        <rect x="595" y="38" width="195" height="86" rx="8" fill="rgba(168,85,247,0.14)" stroke="#a855f7"/><text x="692" y="65" text-anchor="middle" fill="#c084fc" font-size="11.5" font-weight="700">RADIUS / NAC (ISE/NPS)</text><text x="692" y="86" text-anchor="middle" fill="currentColor" font-size="10">802.1X EAP-TLS Certs</text><text x="692" y="104" text-anchor="middle" fill="#34d399" font-size="9.5">Dynamic VLAN Assignment</text>
        <path d="M205 81h85M510 81h85" stroke="#22d3ee" stroke-width="2.2"/>
      </svg>
    `,
    concepts: [
      {
        title: "Centralized Enterprise Wi-Fi & Zero-Password 802.1X Security",
        analogy: "Configuring 300 standalone APs by hand is like tuning 300 car radios individually; a Wireless Controller conducts all 300 radios like one symphony orchestra.",
        what: "Enterprise Wi-Fi separates Control/Management from RF transmission. APs connect over PoE+ switch ports and either switch traffic locally into trunked VLANs (FlexConnect/Local Bridging) or tunnel traffic centrally to a WLC.",
        why: "Companies need consistent policies across every conference room, dynamic channel tuning when neighbors appear, and identity-based VLAN assignment without sharing static passwords.",
        how: "On `Corp-WiFi`, client connects via 802.1X -> AP forwards EAPOL frames to **RADIUS** -> RADIUS verifies AD user/machine certificate (**EAP-TLS**) and returns an `Access-Accept` with optional Dynamic VLAN ID (e.g., Engineering -> VLAN 40, Contractor -> VLAN 50).",
        realWorld: "Always disable legacy 802.11b rates (1, 2, 5.5, 11 Mbps) on enterprise SSIDs! Low basic data rates force management beacons to crawl across huge distances, eating up precious airtime.",
        commonMistakes: "Broadcasting 6+ SSIDs per AP! Every SSID sends beacons every 102.4 ms on every channel - 8 SSIDs can waste >25% of your wireless airtime on empty beacons alone! Stick to 2-3 SSIDs max and use Dynamic VLANs."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "How does a single physical enterprise Access Point broadcast both `Corp-WiFi` and `Guest-WiFi` while keeping their traffic completely separated?",
        options: [
          "By running two separate Ethernet cables to every AP",
          "By mapping each SSID to a distinct 802.1Q VLAN ID over the AP's switch trunk uplink",
          "By putting Guests on 2.4 GHz and Employees on Bluetooth",
          "By disabling encryption on both"
        ],
        correct: 1,
        explainCorrect: "Each SSID maps to its own VLAN ID (e.g. Corp -> VLAN 10, Guest -> VLAN 50), tagged across the AP's trunk port.",
        explainWrong: "One PoE+ trunk uplink carries multiple tagged VLANs cleanly.",
        lessonRef: "Centralized Enterprise Wi-Fi & Zero-Password 802.1X Security"
      },
      {
        level: "Intermediate",
        question: "Why should enterprise wireless engineers limit the number of SSIDs broadcast per AP to 2 or 3?",
        options: [
          "802.11 only allows 3 SSIDs by law",
          "Every SSID broadcasts periodic Beacon/Probe management frames at low basic rates, wasting airtime across the whole channel",
          "RADIUS crashes above 3 SSIDs",
          "PoE switches lose power"
        ],
        correct: 1,
        explainCorrect: "Beacon overhead scales linearly with SSID count * active APs in range, degrading airtime efficiency for real user data.",
        explainWrong: "Hardware supports more SSIDs, but RF airtime physics penalizes excessive SSIDs.",
        lessonRef: "Centralized Enterprise Wi-Fi & Zero-Password 802.1X Security"
      },
      {
        level: "Advanced",
        question: "Why is `EAP-TLS` preferred over `PEAP-MSCHAPv2` for corporate 802.1X Wi-Fi authentication?",
        options: [
          "EAP-TLS uses no certificates",
          "EAP-TLS performs mutual certificate authentication (both RADIUS server and client device present X.509 certs), eliminating password theft and evil-twin credential capture",
          "PEAP doesn't work on 5 GHz",
          "EAP-TLS disables WPA3"
        ],
        correct: 1,
        explainCorrect: "Password-based PEAP can be targeted if users accept untrusted certs; EAP-TLS relies on PKI certificates pushed by MDM/Intune/AD CS.",
        explainWrong: "EAP-TLS is strictly certificate-based.",
        lessonRef: "Centralized Enterprise Wi-Fi & Zero-Password 802.1X Security"
      }
    ]
  },

  {
    id: "s3-m8",
    sectionId: "sec3",
    number: 8,
    title: "Enterprise Data Center Networking (Spine-Leaf, VXLAN, EVPN)",
    level: "Advanced",
    duration: "50 min",
    summary: "Master modern Data Center fabrics: ToR vs EoR switching, Spine-Leaf underlay, VXLAN overlay tunneling, MP-BGP EVPN control plane, L4/L7 Load Balancing, and Storage Networking (iSCSI/NVMe-oF).",
    labId: "enterprise_arch",
    keyTerms: [
      { term: "ToR (Top-of-Rack) vs EoR", def: "ToR places Leaf switches inside every server rack (short DAC/fiber); EoR concentrates switches at row ends." },
      { term: "VXLAN (RFC 7348)", def: "Encapsulates Layer 2 Ethernet frames inside Layer 3 UDP (port 4789) packets across an L3 Spine-Leaf underlay." },
      { term: "MP-BGP EVPN", def: "Control plane distributing MAC+IP reachability via BGP so VXLAN avoids noisy flood-and-learn." },
      { term: "VTEP", def: "VXLAN Tunnel Endpoint (typically Leaf switches or hypervisor vSwitches) encapsulating/decapsulating VXLAN." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 155" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#c084fc" font-size="13" font-weight="800">VXLAN / EVPN Overlay Over an L3 ECMP Spine-Leaf Underlay</text>
        <rect x="30" y="42" width="165" height="90" rx="8" fill="rgba(6,182,212,0.14)" stroke="#06b6d4"/><text x="112" y="68" text-anchor="middle" fill="#22d3ee" font-size="11.5" font-weight="700">Rack 1: Leaf-1 (VTEP)</text><text x="112" y="90" text-anchor="middle" fill="currentColor" font-size="10">VM-A (VNI 10010)</text><text x="112" y="108" text-anchor="middle" fill="#94a3b8" font-size="9.5">25G LACP + Storage</text>
        <rect x="275" y="42" width="270" height="90" rx="8" fill="rgba(168,85,247,0.14)" stroke="#a855f7"/><text x="410" y="68" text-anchor="middle" fill="#c084fc" font-size="11.5" font-weight="700">L3 Underlay (Spine ECMP)</text><text x="410" y="90" text-anchor="middle" fill="currentColor" font-size="10">UDP/4789 VXLAN Tunnel</text><text x="410" y="108" text-anchor="middle" fill="#94a3b8" font-size="9.5">16M VNIs (vs 4094 VLAN limit!)</text>
        <rect x="625" y="42" width="165" height="90" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981"/><text x="707" y="68" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Rack 20: Leaf-20 (VTEP)</text><text x="707" y="90" text-anchor="middle" fill="currentColor" font-size="10">VM-B (VNI 10010)</text><text x="707" y="108" text-anchor="middle" fill="#94a3b8" font-size="9.5">Live vMotion Anywhere</text>
        <path d="M195 87h80M545 87h80" stroke="#c084fc" stroke-width="2.5"/>
      </svg>
    `,
    concepts: [
      {
        title: "Virtualizing Layer 2 Across an All-Layer-3 Data Center Fabric",
        analogy: "VXLAN is shipping a complete office desk inside a standardized shipping container (UDP packet): the Spine highway only cares about container shipping labels (L3 IP), while VMs inside think they sit on the exact same Ethernet switch!",
        what: "Modern virtualization and Kubernetes clusters need VMs to live-migrate across racks keeping their same IP/MAC, yet traditional VLANs max out at 4,094 IDs and break when stretched over L2 STP. **VXLAN** (24-bit VNI = 16.7 million segments!) tunnels L2 frames inside UDP/4789 over a pure L3 Spine-Leaf fabric, while **EVPN** advertises MAC/IP locations via BGP.",
        why: "Combines the stability and ECMP bandwidth of Layer 3 routing with the tenant isolation and workload mobility of Layer 2 overlays.",
        how: "Raise Data Center MTU to **9000-9216 bytes (Jumbo Frames)** on Spine/Leaf interfaces so the 50-byte VXLAN encapsulation header never fragments 1500-byte tenant packets! Storage networks (iSCSI, NVMe/TCP, Fibre Channel) use dedicated lossless queues (PFC/ECN) or separate SAN switches.",
        realWorld: "VMware NSX, Cisco ACI, Arista EVPN, and Kubernetes Cilium/Calico CNIs all use VXLAN/GENEVE overlay concepts.",
        commonMistakes: "Forgetting to raise underlay MTU above 1550 bytes when enabling VXLAN - causing mysterious silent fragmentation drops on large payloads!"
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "What does a ToR (Top-of-Rack) switch physically connect to in a Data Center?",
        options: [
          "Only external ISP subsea cables",
          "Servers inside that rack via short copper DAC/fiber cables, with redundant 40G/100G uplinks to Spine switches",
          "Employee Wi-Fi laptops",
          "Residential DSL modems"
        ],
        correct: 1,
        explainCorrect: "ToR Leaf switches aggregate all servers in a rack locally, slashing long horizontal copper cabling.",
        explainWrong: "EoR runs long cables to row ends; ToR terminates inside each rack.",
        lessonRef: "Virtualizing Layer 2 Across an All-Layer-3 Data Center Fabric"
      },
      {
        level: "Intermediate",
        question: "How does VXLAN overcome the classic 4,094 VLAN scale limit in multi-tenant clouds and data centers?",
        options: [
          "It uses a 24-bit VXLAN Network Identifier (VNI) supporting ~16.7 million isolated virtual segments",
          "It assigns two MAC addresses per port",
          "It uses IPv4 Class A addresses",
          "It disables broadcast frames"
        ],
        correct: 0,
        explainCorrect: "2^24 = 16,777,216 VNIs, removing multi-tenant segmentation bottlenecks.",
        explainWrong: "802.1Q uses a 12-bit VLAN ID (max 4,094).",
        lessonRef: "Virtualizing Layer 2 Across an All-Layer-3 Data Center Fabric"
      },
      {
        level: "Advanced",
        question: "Why must Data Center Spine-Leaf underlay links be configured with Jumbo MTU (e.g., 9000-9216 bytes) before enabling VXLAN?",
        options: [
          "BGP requires 9000-byte packets",
          "VXLAN adds ~50 bytes of outer Ethernet+IP+UDP+VXLAN headers; a standard 1500B underlay MTU would fragment or drop 1500B tenant frames",
          "To double clock speed",
          "To enable ARP broadcasts"
        ],
        correct: 1,
        explainCorrect: "Encapsulating a 1500-byte frame inside VXLAN produces a ~1550-byte outer packet, requiring larger underlay MTU.",
        explainWrong: "BGP runs fine on 1500B MTU; VXLAN encapsulation specifically adds outer overhead.",
        lessonRef: "Virtualizing Layer 2 Across an All-Layer-3 Data Center Fabric"
      }
    ]
  },

  {
    id: "s3-m9",
    sectionId: "sec3",
    number: 9,
    title: "Cloud Networking (AWS, Azure & GCP)",
    level: "Advanced",
    duration: "50 min",
    summary: "Master Cloud VPCs/VNets across AWS, Microsoft Azure, and Google Cloud: Public vs Private Subnets, Route Tables, Internet/NAT Gateways, Security Groups vs NACLs, Peering, Transit Gateways, and Direct Connectivity.",
    labId: "enterprise_arch",
    keyTerms: [
      { term: "VPC / VNet", def: "Isolated virtual private cloud network space defined by CIDR blocks (e.g. 10.100.0.0/16) inside a cloud provider." },
      { term: "Public vs Private Subnet", def: "A Public Subnet's route table points 0.0.0.0/0 to an Internet Gateway; a Private Subnet points 0.0.0.0/0 to a NAT Gateway (or none)." },
      { term: "Security Group vs NACL", def: "Security Groups are Stateful (instance-level); Network ACLs are Stateless (subnet-level, require explicit return rules!)." },
      { term: "Direct Connect / ExpressRoute", def: "Dedicated private fiber circuits linking on-prem HQ/DC to AWS, Azure, or GCP bypassing the public Internet." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 165" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#60a5fa" font-size="13" font-weight="800">Multi-Tier Cloud VPC / VNet + Hybrid On-Prem Connectivity</text>
        <rect x="20" y="42" width="160" height="96" rx="8" fill="rgba(245,158,11,0.14)" stroke="#f59e0b"/><text x="100" y="68" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">On-Prem HQ</text><text x="100" y="90" text-anchor="middle" fill="currentColor" font-size="10">Direct Connect /</text><text x="100" y="106" text-anchor="middle" fill="#94a3b8" font-size="10">ExpressRoute + VPN</text>
        <rect x="215" y="42" width="165" height="96" rx="8" fill="rgba(168,85,247,0.14)" stroke="#a855f7"/><text x="297" y="68" text-anchor="middle" fill="#c084fc" font-size="11.5" font-weight="700">Transit GW / Hub</text><text x="297" y="90" text-anchor="middle" fill="currentColor" font-size="10">Connects 100s of VPCs</text><text x="297" y="106" text-anchor="middle" fill="#94a3b8" font-size="10">Non-Transitive Peering Fix</text>
        <rect x="415" y="42" width="185" height="96" rx="8" fill="rgba(6,182,212,0.14)" stroke="#06b6d4"/><text x="507" y="68" text-anchor="middle" fill="#22d3ee" font-size="11.5" font-weight="700">Public Subnet (IGW)</text><text x="507" y="90" text-anchor="middle" fill="currentColor" font-size="10">ALB + NAT Gateway</text><text x="507" y="106" text-anchor="middle" fill="#94a3b8" font-size="10">0.0.0.0/0 -&gt; IGW</text>
        <rect x="625" y="42" width="175" height="96" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981"/><text x="712" y="68" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Private App/DB</text><text x="712" y="90" text-anchor="middle" fill="currentColor" font-size="10">Stateful Security Grps</text><text x="712" y="106" text-anchor="middle" fill="#94a3b8" font-size="9.5">0.0.0.0/0 -&gt; NAT GW</text>
        <path d="M180 90h35M380 90h35M600 90h25" stroke="#22d3ee" stroke-width="2.2"/>
      </svg>
    `,
    concepts: [
      {
        title: "Cloud Networking Across AWS, Azure & Google Cloud",
        analogy: "A Cloud VPC/VNet is a software-defined apartment complex where you draw your own subnets, route tables, and security rules in code - without ever touching a physical fiber patch cable.",
        what: "Every hyperscaler provides identical core networking primitives under slightly different names (see comparison table below). Notice a critical architectural difference: AWS/Azure VPCs/VNets are **regional** (subnets live in 1 Availability Zone in AWS, or span a region in Azure), whereas a **GCP VPC is global** (spanning multiple regions automatically with regional subnets!).",
        why: "Cloud engineers must prevent overlapping CIDR blocks (`10.0.0.0/16` everywhere!) before peering VPCs or linking to on-premises HQ.",
        how: "VPC Peering is **non-transitive** (if A peers with B, and B peers with C, A CANNOT reach C!). To build hub-and-spoke across dozens of VPCs and hybrid offices, deploy **AWS Transit Gateway**, **Azure Virtual WAN / Hub VNet**, or **GCP NCC**.",
        realWorld: "Private app instances needing Windows Updates (`WSUS/Windows Update`) or third-party APIs without receiving unsolicited inbound Internet traffic sit in a Private Subnet routing `0.0.0.0/0 -> NAT Gateway` (which resides in a Public Subnet).",
        commonMistakes: "Putting a NAT Gateway inside a Private Subnet (it won't reach the Internet - NAT Gateways MUST live in a Public Subnet that routes to an IGW!), or blocking ephemeral ports `1024-65535` on a stateless NACL!",
        table: {
          headers: ["Concept", "AWS", "Microsoft Azure", "Google Cloud (GCP)"],
          rows: [
            ["Virtual Network", "VPC (Regional)", "VNet (Regional)", "VPC (Global, Regional Subnets)"],
            ["Stateful Firewall", "Security Group", "NSG (Network Sec Grp)", "VPC Firewall Rules"],
            ["Stateless Subnet Filter", "Network ACL (NACL)", "N/A (NSG handles subnet/NIC)", "Hierarchical Firewall Policies"],
            ["Multi-VPC Hub", "Transit Gateway (TGW)", "Virtual WAN / Hub VNet", "Network Connectivity Center"],
            ["Dedicated Fiber", "AWS Direct Connect", "Azure ExpressRoute", "Cloud Interconnect"]
          ]
        }
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "What specifically makes a subnet a 'Public Subnet' in an AWS VPC?",
        options: [
          "Its name starts with `public-`",
          "Its Route Table sends `0.0.0.0/0` to an Internet Gateway (IGW)",
          "It disables Security Groups",
          "It uses IPv4 192.168.0.0/16"
        ],
        correct: 1,
        explainCorrect: "Subnet routing determines public vs private: having a route `0.0.0.0/0 -> IGW` makes a subnet public.",
        explainWrong: "Names and CIDR ranges don't grant Internet routing.",
        lessonRef: "Cloud Networking Across AWS, Azure & Google Cloud"
      },
      {
        level: "Intermediate",
        question: "VPC-A is peered with VPC-B, and VPC-B is peered with VPC-C. Can an instance in VPC-A reach VPC-C over those peerings?",
        options: [
          "Yes, peering is automatically transitive",
          "No - VPC peering is non-transitive; use a Transit Gateway or direct peering between A and C",
          "Yes, if you enable ARP",
          "Only over UDP port 53"
        ],
        correct: 1,
        explainCorrect: "Cloud VPC peering is strictly non-transitive (`A<->B` and `B<->C` does not allow `A<->C`). Transit Gateways solve N-squared mesh peering sprawl.",
        explainWrong: "Transitivity requires a Transit Gateway or hub NVA.",
        lessonRef: "Cloud Networking Across AWS, Azure & Google Cloud"
      },
      {
        level: "Advanced",
        question: "An engineer edits an AWS Network ACL (NACL) to allow inbound TCP 443 and outbound TCP 443, and blocks everything else. Why do HTTPS requests suddenly hang?",
        options: [
          "Security Groups don't support port 443",
          "NACLs are stateless! Return traffic leaves toward the client's ephemeral port (1024-65535), which was blocked outbound",
          "IGWs reject TLS 1.3",
          "NAT Gateways block port 443"
        ],
        correct: 1,
        explainCorrect: "Unlike Stateful Security Groups, Stateless NACLs inspect inbound and outbound rules independently - responses go to client ephemeral ports `1024-65535`, not port `443`!",
        explainWrong: "Port 443 is the server destination port, not the client's ephemeral source port.",
        lessonRef: "Cloud Networking Across AWS, Azure & Google Cloud"
      }
    ]
  },

  {
    id: "s3-m10",
    sectionId: "sec3",
    number: 10,
    title: "Enterprise Network Monitoring & NOC Operations",
    level: "Intermediate",
    duration: "45 min",
    summary: "Run production networks like a seasoned NOC team: SNMPv3, Syslog, NetFlow/sFlow/IPFIX, gNMI streaming telemetry, config backups, change/incident management, capacity planning, and SLA telemetry.",
    labId: "noc_troubleshoot",
    keyTerms: [
      { term: "SNMPv3", def: "Polls OIDs (interface counters, CPU, temp) and receives Traps with AES encryption & SHA authentication." },
      { term: "NetFlow / IPFIX / sFlow", def: "Exports traffic flow metadata (who talked to whom, ports, bytes) to spot top talkers & DDoS." },
      { term: "Streaming Telemetry (gNMI)", def: "Modern push-based model streaming sub-second JSON/Protobuf metrics over gRPC instead of slow 5-minute SNMP polling." },
      { term: "Change Management (CAB)", def: "Peer-reviewed maintenance windows, pre/post checks, and tested rollback plans before touching production configs." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 155" class="sim-svg">
        <rect x="25" y="38" width="180" height="86" rx="8" fill="rgba(6,182,212,0.14)" stroke="#06b6d4"/><text x="115" y="65" text-anchor="middle" fill="#22d3ee" font-size="11.5" font-weight="700">Metrics &amp; Telemetry</text><text x="115" y="86" text-anchor="middle" fill="currentColor" font-size="10">SNMPv3 + gNMI / gRPC</text><text x="115" y="104" text-anchor="middle" fill="#94a3b8" font-size="9.5">CPU, Link Errors, Drops</text>
        <rect x="225" y="38" width="180" height="86" rx="8" fill="rgba(168,85,247,0.14)" stroke="#a855f7"/><text x="315" y="65" text-anchor="middle" fill="#c084fc" font-size="11.5" font-weight="700">Events &amp; Flow Logs</text><text x="315" y="86" text-anchor="middle" fill="currentColor" font-size="10">Syslog + NetFlow/IPFIX</text><text x="315" y="104" text-anchor="middle" fill="#94a3b8" font-size="9.5">Link Flaps, Top Talkers</text>
        <rect x="425" y="38" width="180" height="86" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981"/><text x="515" y="65" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Config &amp; NetOps</text><text x="515" y="86" text-anchor="middle" fill="currentColor" font-size="10">Oxidized / Git Backups</text><text x="515" y="104" text-anchor="middle" fill="#94a3b8" font-size="9.5">Config Diff + Rollback</text>
        <rect x="625" y="38" width="175" height="86" rx="8" fill="rgba(245,158,11,0.14)" stroke="#f59e0b"/><text x="712" y="65" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">NOC Incident Loop</text><text x="712" y="86" text-anchor="middle" fill="currentColor" font-size="10">Detect -&gt; Triage -&gt; Fix</text><text x="712" y="104" text-anchor="middle" fill="#94a3b8" font-size="9.5">Blameless Postmortem</text>
      </svg>
    `,
    concepts: [
      {
        title: "Observability, Config Backups & Disciplined Operations",
        analogy: "SNMP checks the car's speedometer, Syslog logs the 'Check Engine' warning codes, and NetFlow shows every passenger and destination on the highway.",
        what: "A mature NOC combines four visibility pillars: **Metrics** (SNMPv3 / gNMI interface utilization, CRC errors, optical dBm), **Logs** (centralized NTP-synced Syslog), **Flows** (NetFlow/IPFIX bandwidth & threat analytics), and **Synthetic Probes** (continuous active ping/DNS/HTTP checks from branches).",
        why: "You cannot manage what you don't measure - alerting when a link hits 75% utilization lets you upgrade circuits months BEFORE users experience packet loss.",
        how: "Automated tools (Oxidized, RANCID, Ansible/Git) pull device configurations nightly and commit diffs to Git so any unauthorized change or fried switch can be restored identically in minutes. Every production change uses a written Change Plan with validation commands and an explicit backout/rollback timer (e.g., `reload in 10` before editing remote WAN ACLs!).",
        realWorld: "Classic pro move before applying a risky remote firewall/router ACL: schedule `reload in 10` (auto-reboot to saved config) - if you lock yourself out, wait 10 minutes instead of driving 2 hours to the branch!",
        commonMistakes: "Running SNMPv2c with default community string `public` or `private` in production, or storing Syslog without NTP synchronization (impossible to correlate security incidents across devices!)."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Why is NTP (Network Time Protocol) critical for centralized Syslog and SIEM monitoring?",
        options: [
          "Syslog drops packets unless NTP runs on TCP 80",
          "Without synchronized timestamps, engineers cannot correlate when an interface flap, BGP drop, or security alert happened across multiple devices",
          "NTP encrypts SNMPv3",
          "NTP measures link bandwidth"
        ],
        correct: 1,
        explainCorrect: "Accurate millisecond-aligned UTC timestamps let NOC and SOC teams reconstruct exact incident timelines.",
        explainWrong: "NTP synchronizes clocks; it does not encrypt SNMP or measure bandwidth.",
        lessonRef: "Observability, Config Backups & Disciplined Operations"
      },
      {
        level: "Intermediate",
        question: "SNMP shows a 10G WAN link is suddenly pegged at 98% outbound, but doesn't tell you WHICH host or application is saturating it. Which protocol answers 'who is talking to whom and on which ports'?",
        options: ["STP", "NetFlow / sFlow / IPFIX", "ARP", "HSRP"],
        correct: 1,
        explainCorrect: "Flow telemetry (NetFlow/IPFIX/sFlow) summarizes 5-tuple conversation volumes so you can immediately pinpoint top talkers.",
        explainWrong: "SNMP only tracks aggregate interface byte/packet counters.",
        lessonRef: "Observability, Config Backups & Disciplined Operations"
      },
      {
        level: "Advanced",
        question: "What advantage does gNMI Streaming Telemetry have over legacy 5-minute SNMP polling?",
        options: [
          "It eliminates IP addresses",
          "Devices push real-time structured metrics over gRPC on-change or sub-second intervals, catching microbursts and reducing polling CPU overhead",
          "It works over Layer 1 hubs",
          "It uses Telnet"
        ],
        correct: 1,
        explainCorrect: "5-minute SNMP averages hide 2-second microburst buffer drops; streaming telemetry delivers continuous sub-second visibility.",
        explainWrong: "gNMI runs over modern HTTP/2 + gRPC + TLS.",
        lessonRef: "Observability, Config Backups & Disciplined Operations"
      }
    ]
  }
);
