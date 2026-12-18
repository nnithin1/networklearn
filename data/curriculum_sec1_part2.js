/* ==========================================================================
   Section 1 (Part 2): Modules 5 - 8
   ========================================================================== */
window.NetPortal = window.NetPortal || {};
window.NetPortal.Modules = window.NetPortal.Modules || [];

window.NetPortal.Modules.push(
  {
    id: "s1-m5",
    sectionId: "sec1",
    number: 5,
    title: "IP Addressing & Subnetting",
    level: "Intermediate",
    duration: "55 min",
    summary: "Master IPv4 and IPv6 addressing, binary-decimal conversion, CIDR subnet masks, RFC 1918 private space, VLSM, route summarization (supernetting), SLAAC, and DHCPv6.",
    labId: "subnet_calc",
    keyTerms: [
      { term: "CIDR (/24, /26)", def: "Classless Inter-Domain Routing: prefix length telling how many leading bits form the Network ID." },
      { term: "VLSM", def: "Variable Length Subnet Masking — sizing each subnet tightly (e.g., /26 for 50 users, /30 for point-to-point links) to conserve IPs." },
      { term: "RFC 1918 Private IPs", def: "10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16 — non-routable on the public Internet without NAT." },
      { term: "SLAAC (IPv6)", def: "Stateless Address Autoconfiguration using ICMPv6 Router Advertisements + EUI-64 or privacy interface ID." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 155" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#60a5fa" font-size="13" font-weight="800">IPv4 (32-bit) vs IPv6 (128-bit) Address Architecture</text>
        <rect x="25" y="40" width="480" height="44" rx="6" fill="rgba(59,130,246,0.18)" stroke="#3b82f6"/>
        <text x="265" y="59" text-anchor="middle" fill="#93c5fd" font-size="12" font-weight="700">IPv4: 192.168.10.75 /26 (Network = 26 bits)</text>
        <text x="265" y="76" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">11000000.10101000.00001010.01 | 001011</text>

        <rect x="520" y="40" width="275" height="44" rx="6" fill="rgba(16,185,129,0.18)" stroke="#10b981"/>
        <text x="657" y="59" text-anchor="middle" fill="#6ee7b7" font-size="12" font-weight="700">Host ID = 6 bits (62 usable)</text>
        <text x="657" y="76" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">.64 Net | .65-.126 | .127 Bcast</text>

        <rect x="25" y="98" width="250" height="42" rx="6" fill="rgba(168,85,247,0.2)" stroke="#a855f7"/>
        <text x="150" y="116" text-anchor="middle" fill="#c084fc" font-size="11.5" font-weight="700">IPv6 Global Prefix (48 bits)</text>
        <text x="150" y="132" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">2001:0db8:85a3::/48</text>

        <rect x="285" y="98" width="160" height="42" rx="6" fill="rgba(6,182,212,0.2)" stroke="#06b6d4"/>
        <text x="365" y="116" text-anchor="middle" fill="#22d3ee" font-size="11.5" font-weight="700">Subnet ID (16 bits)</text>
        <text x="365" y="132" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">0001 (65,536 LANs)</text>

        <rect x="455" y="98" width="340" height="42" rx="6" fill="rgba(16,185,129,0.2)" stroke="#10b981"/>
        <text x="625" y="116" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Interface ID (64 bits — /64 Standard)</text>
        <text x="625" y="132" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">::1a2b:3c4d:5e6f:7081</text>
      </svg>
    `,
    concepts: [
      {
        title: "IPv4 Structure, Binary Math & Subnet Masks",
        analogy: "Think of an IP address like a telephone number with an Area Code (Network ID) and a Subscriber Line (Host ID); the Subnet Mask is the divider line showing where the Area Code stops.",
        what: "An IPv4 address is 32 bits written as four 8-bit octets (0–255). A Subnet Mask uses consecutive binary `1`s for the Network portion and `0`s for the Host portion. CIDR notation (e.g., `/24`) simply counts the `1` bits.",
        why: "A host compares its own IP & mask against the destination IP & mask via bitwise AND: if the Network IDs match, the target is local (ARP directly); if different, it sends the packet to its Default Gateway.",
        how: "Every IPv4 subnet reserves 2 special addresses: the all-zeros host ID (Network Address) and all-ones host ID (Broadcast Address). Usable hosts = 2^(32 - prefix) - 2 (except `/31` point-to-point RFC 3021 and `/32` host routes).",
        realWorld: "Private RFC 1918 ranges (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) power internal corporate LANs and cloud VPCs, while public IPs are globally unique via RIRs (ARIN, RIPE, APNIC). Loopback `127.0.0.0/8` tests local stack.",
        commonMistakes: "Assigning `.0` or `.255` to a server on a `/24`, or misconfiguring `/25` vs `/24` on one server — causing one-way ARP/connectivity failures!",
        table: {
          headers: ["CIDR", "Subnet Mask", "Block Size", "Usable Hosts", "Typical Enterprise Use"],
          rows: [
            ["/24", "255.255.255.0", "256", "254", "Standard floor/department VLAN"],
            ["/25", "255.255.255.128", "128", "126", "Medium office or server tier"],
            ["/26", "255.255.255.192", "64", "62", "Small branch / management VLAN"],
            ["/28", "255.255.255.240", "16", "14", "DMZ appliance / firewall cluster"],
            ["/30", "255.255.255.252", "4", "2", "Point-to-point router WAN link"],
            ["/32", "255.255.255.255", "1", "1 (Host)", "Loopback ID / static host route"]
          ]
        }
      },
      {
        title: "VLSM, Supernetting (Route Summarization) & Address Planning",
        analogy: "VLSM is slicing a pizza into custom-sized slices so hungry tables get big slices and a solo diner gets a tiny slice without wasting dough. Supernetting is bundling streets 100–103 into one ZIP code.",
        what: "VLSM allocates different subnet sizes from one address block (largest subnets first!). Supernetting combines contiguous subnets (e.g., four `/24`s: `10.1.0.0`–`10.1.3.0`) into one summary route (`10.1.0.0/22`).",
        why: "VLSM prevents IP exhaustion on `/30` WAN links, while Supernetting keeps core router and Internet BGP tables compact and stable.",
        how: "Always allocate VLSM blocks in descending order of host count (e.g., 100 hosts -> `/25`, then 25 hosts -> `/27`, then 2 WAN links -> `/30`) so every subnet aligns cleanly on power-of-2 boundaries.",
        realWorld: "Corporate IP Plan: `10.<SiteID>.<VLAN>.0/24` (Site 10 Building A, VLAN 30 Finance = `10.10.30.0/24`), summarized to `10.10.0.0/16` across the WAN.",
        commonMistakes: "Allocating small `/30`s at `.0` and then trying to start a `/25` at `.4` — subnets MUST align to multiples of their block size!"
      },
      {
        title: "IPv6 Architecture, Address Types, SLAAC & DHCPv6",
        analogy: "IPv6 upgrades a 4-digit extension system into 128-bit hexadecimal addresses — enough for trillions of addresses per square meter of Earth.",
        what: "IPv6 uses 128-bit addresses written as eight 16-bit hex groups (`2001:db8:1::1`, where `::` compresses consecutive zero groups once). Key types: Global Unicast (`2000::/3`), Unique Local (`fc00::/7`), Link-Local (`fe80::/10`), and Multicast (`ff00::/8`).",
        why: "IPv4's 4.3 billion addresses are exhausted; IPv6 restores end-to-end reachability without ugly carrier-grade NAT and simplifies header processing.",
        how: "Every IPv6 interface auto-generates a Link-Local `fe80::/10` address for local Neighbor Discovery (NDP, replacing ARP!). SLAAC lets routers advertise a `/64` prefix via ICMPv6 RA so hosts self-assign a globally routable IP without a DHCP server; Stateful DHCPv6 hands out managed IPs/options like DNS.",
        realWorld: "Modern mobile carriers (4G/5G) run IPv6-only internally using SLAAC + NAT64/DNS64 to reach legacy IPv4 servers.",
        commonMistakes: "Blocking ALL ICMPv6 on a firewall! Unlike IPv4, blocking ICMPv6 breaks Neighbor Discovery (NDP) and Path MTU Discovery, completely killing IPv6 connectivity."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which of these IPv4 addresses is a valid RFC 1918 Private IP address?",
        options: ["172.32.10.5", "192.169.1.10", "172.18.45.12", "11.0.0.1"],
        correct: 2,
        explainCorrect: "172.18.45.12 falls inside RFC 1918's 172.16.0.0/12 range (172.16.0.0 – 172.31.255.255).",
        explainWrong: "172.32.x.x, 192.169.x.x, and 11.x.x.x are public routable IPv4 ranges.",
        lessonRef: "IPv4 Structure, Binary Math & Subnet Masks"
      },
      {
        level: "Intermediate",
        question: "What are the Network Address and Broadcast Address for host 192.168.40.139/26?",
        options: [
          "Network: 192.168.40.0, Broadcast: 192.168.40.255",
          "Network: 192.168.40.128, Broadcast: 192.168.40.191",
          "Network: 192.168.40.128, Broadcast: 192.168.40.255",
          "Network: 192.168.40.64, Broadcast: 192.168.40.127"
        ],
        correct: 1,
        explainCorrect: "/26 has block size 64 in the 4th octet (0, 64, 128, 192). 139 falls in 128–191, making 128 the Network ID and 191 the Broadcast.",
        explainWrong: "Check multiples of 64: .128 + 64 - 1 = .191.",
        lessonRef: "IPv4 Structure, Binary Math & Subnet Masks"
      },
      {
        level: "Advanced",
        question: "What happens if a host firewall blocks all ICMPv6 Neighbor Solicitation and Advertisement messages on an IPv6 LAN?",
        options: [
          "Only ping stops working; HTTPS continues normally",
          "IPv6 communication fails completely because NDP replaces ARP for L2 MAC resolution and Duplicate Address Detection",
          "IPv6 falls back to Broadcast ARP",
          "SLAAC switches automatically to DHCPv4"
        ],
        correct: 1,
        explainCorrect: "IPv6 has no Broadcast and no ARP; ICMPv6 Neighbor Discovery Protocol (NDP) handles MAC resolution, router discovery, and DAD.",
        explainWrong: "IPv6 never uses ARP or broadcast.",
        lessonRef: "IPv6 Architecture, Address Types, SLAAC & DHCPv6"
      }
    ]
  },

  {
    id: "s1-m6",
    sectionId: "sec1",
    number: 6,
    title: "Routing Fundamentals",
    level: "Intermediate",
    duration: "45 min",
    summary: "Understand how routers interconnect networks, build routing tables, evaluate Administrative Distance & Metrics, apply Longest Prefix Match, and forward packets hop-by-hop.",
    labId: "routing_lpm",
    keyTerms: [
      { term: "Routing Table (RIB)", def: "Router's database of known destination prefixes, Administrative Distance, Metric, and Next-Hop interface/IP." },
      { term: "Longest Prefix Match", def: "When multiple routes match a destination IP, the router ALWAYS picks the most specific (longest `/prefix`)." },
      { term: "Administrative Distance", def: "Trustworthiness rating (0–255) comparing different routing sources (Connected=0, Static=1, OSPF=110, eBGP=20)." },
      { term: "Default Route (0.0.0.0/0)", def: "Gateway of last resort matching any IP when no more specific route exists." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 170" class="sim-svg">
        <rect x="20" y="30" width="210" height="110" rx="10" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/>
        <text x="125" y="54" text-anchor="middle" fill="#60a5fa" font-size="12" font-weight="700">1. Administrative Distance</text>
        <text x="125" y="76" text-anchor="middle" fill="currentColor" font-size="11">Pick MOST TRUSTED source</text>
        <text x="125" y="96" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">Connected(0) &lt; Static(1)</text>
        <text x="125" y="114" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">eBGP(20) &lt; OSPF(110) &lt; RIP(120)</text>

        <rect x="295" y="30" width="220" height="110" rx="10" fill="rgba(6,182,212,0.12)" stroke="#06b6d4"/>
        <text x="405" y="54" text-anchor="middle" fill="#22d3ee" font-size="12" font-weight="700">2. Protocol Metric (Tiebreak)</text>
        <text x="405" y="76" text-anchor="middle" fill="currentColor" font-size="11">Inside SAME protocol, pick lowest cost</text>
        <text x="405" y="96" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">OSPF: Cumulative Bandwidth Cost</text>
        <text x="405" y="114" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">Equal metric = ECMP Load Share</text>

        <rect x="580" y="30" width="220" height="110" rx="10" fill="rgba(16,185,129,0.12)" stroke="#10b981"/>
        <text x="690" y="54" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">3. Forwarding (LPM)</text>
        <text x="690" y="76" text-anchor="middle" fill="currentColor" font-size="11">Longest Prefix ALWAYS wins</text>
        <text x="690" y="96" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">/26 beats /24 beats /16 beats /0</text>
        <text x="690" y="114" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">Decrement TTL -&gt; Rewrite L2 MAC</text>

        <path d="M230 85h65M515 85h65" stroke="#22d3ee" stroke-width="2.5"/>
      </svg>
    `,
    concepts: [
      {
        title: "What Routing Does & How Routing Tables Work",
        analogy: "A router is an airport hub dispatcher: it doesn't know every street in the destination city, only which next-hop flight (Next-Hop IP / Exit Interface) gets the traveler closer to their destination ZIP code.",
        what: "Routing is Layer 3 path selection and packet forwarding between distinct IP networks. Each router maintains a Routing Information Base (RIB) mapping prefixes to next-hop routers.",
        why: "Switches cannot scale globally because MAC addresses have no geographic/network hierarchy. IP prefixes let routers summarize millions of hosts into compact routing entries.",
        how: "Routes enter the table three ways: Directly Connected interfaces, Static Routes configured manually (`ip route 10.2.0.0 255.255.0.0 172.16.0.2`), or Dynamic Routing Protocols (OSPF, BGP). A Default Route (`0.0.0.0/0` or `::/0`) catches unknown destinations like the Internet.",
        realWorld: "Inter-VLAN routing uses either a Router-on-a-Stick (`Gi0/0.10` + `Gi0/0.20` 802.1Q subinterfaces) or Layer 3 Switch SVIs (`interface Vlan10`, `interface Vlan20`) with `ip routing` enabled.",
        commonMistakes: "Forgetting return routes! A packet reaching a server is useless if the server's router doesn't also have a route back to the client's subnet (asymmetric or blackholed return path)."
      },
      {
        title: "Longest Prefix Match, Administrative Distance & Metrics",
        analogy: "If you have mail for '123 Main St, New York, NY', the rule 'All NY mail goes to Truck A' AND 'All 123 Main St mail goes to Truck B' both match — you ALWAYS obey the most specific rule (Truck B).",
        what: "Administrative Distance (AD) decides WHICH routing protocol gets installed into the routing table when two protocols learn the exact same prefix. Longest Prefix Match (LPM) decides WHICH installed route forwards a packet.",
        why: "Separating route installation (AD + Metric) from packet forwarding (LPM) guarantees predictable, loop-free forwarding even with overlapping summary and specific routes.",
        how: "Rule #1 during forwarding: LPM wins regardless of AD or metric! Even if `10.0.0.0/8` is Static (AD 1) and `10.20.4.0/24` is OSPF (AD 110), a packet to `10.20.4.5` uses `/24` because 24 > 8.",
        realWorld: "Floating Static Route backup: configure primary OSPF route (AD 110) and a backup static route with AD 200 (`ip route ... 200`). If OSPF drops, the backup automatically floats into the routing table!",
        commonMistakes: "Thinking a Static Route (AD 1) overrides an OSPF `/24` route when the static route is a `/16` summary. AD only compares identical prefix lengths; different prefix lengths are decided by LPM at forwarding time."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "What is the purpose of a Default Route (`0.0.0.0/0`) in a router's routing table?",
        options: [
          "To block all unauthorized traffic",
          "To forward packets whose destination IP does not match any more specific route",
          "To assign IP addresses to LAN hosts",
          "To prevent Ethernet switching loops"
        ],
        correct: 1,
        explainCorrect: "0.0.0.0/0 matches all IPv4 addresses with prefix length 0, acting as the 'gateway of last resort' when no longer prefix matches.",
        explainWrong: "Firewalls block traffic; DHCP assigns IPs; STP prevents L2 loops.",
        lessonRef: "What Routing Does & How Routing Tables Work"
      },
      {
        level: "Intermediate",
        question: "A router learns `10.50.0.0/16` via Static Route (AD 1) AND `10.50.12.0/24` via OSPF (AD 110). Which route forwards a packet to `10.50.12.99`?",
        options: [
          "The Static Route 10.50.0.0/16 because AD 1 < AD 110",
          "The OSPF Route 10.50.12.0/24 because /24 is a Longer Prefix Match than /16",
          "Both routes equally via ECMP",
          "The packet is dropped due to AD conflict"
        ],
        correct: 1,
        explainCorrect: "Longest Prefix Match ALWAYS takes precedence during packet forwarding; AD only breaks ties between identical prefixes.",
        explainWrong: "AD does not compare /16 against /24 — they are two distinct prefixes installed simultaneously.",
        lessonRef: "Longest Prefix Match, Administrative Distance & Metrics"
      },
      {
        level: "Advanced",
        question: "During multi-hop routing across 3 routers, what happens to the IPv4 TTL field and the IP checksum at each router?",
        options: [
          "TTL increases by 1 and L3 IP stays untouched",
          "TTL decrements by 1 (packet dropped with ICMP Time Exceeded if it hits 0), and the IPv4 header checksum is recalculated",
          "Only the destination MAC changes; TTL is checked only at the destination server",
          "Both source and destination IP addresses are rewritten by every router"
        ],
        correct: 1,
        explainCorrect: "Every Layer 3 router decrements TTL by 1 (stopping infinite routing loops), updates the IPv4 header checksum, and re-encapsulates into a new Layer 2 frame.",
        explainWrong: "Only NAT routers rewrite IP addresses; normal routing preserves Src/Dst IP.",
        lessonRef: "What Routing Does & How Routing Tables Work"
      }
    ]
  },

  {
    id: "s1-m7",
    sectionId: "sec1",
    number: 7,
    title: "Dynamic Routing Protocols",
    level: "Advanced",
    duration: "50 min",
    summary: "Compare RIP, OSPF, EIGRP, IS-IS, and BGP in depth: Distance-Vector vs Link-State vs Path-Vector, convergence, areas, AS numbers, and real enterprise/ISP usage.",
    labId: "ospf_bgp",
    keyTerms: [
      { term: "IGP vs EGP", def: "Interior Gateway Protocols (OSPF, EIGRP, IS-IS) route inside one organization; BGP (EGP) routes between Autonomous Systems." },
      { term: "Link-State (OSPF / IS-IS)", def: "Every router builds a full topological map (LSDB) via LSAs and runs Dijkstra's SPF algorithm." },
      { term: "BGP (Path-Vector)", def: "Internet's routing protocol exchanging prefixes + AS_PATH attributes over TCP port 179." },
      { term: "Split Horizon / Poison Reverse", def: "Distance-vector loop prevention rules stopping a router from advertising a route back out the interface it learned it from." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 175" class="sim-svg">
        <rect x="20" y="20" width="245" height="135" rx="10" fill="rgba(249,115,22,0.12)" stroke="#f97316"/>
        <text x="142" y="42" text-anchor="middle" fill="#fb923c" font-size="12.5" font-weight="800">Distance-Vector / Hybrid</text>
        <text x="142" y="64" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">RIP (Hop Count) &amp; EIGRP (DUAL)</text>
        <text x="142" y="88" text-anchor="middle" fill="#94a3b8" font-size="10.5">Learns 'routing by rumor' from neighbors</text>
        <text x="142" y="108" text-anchor="middle" fill="#94a3b8" font-size="10.5">RIP max 15 hops (legacy); EIGRP uses</text>
        <text x="142" y="124" text-anchor="middle" fill="#94a3b8" font-size="10.5">Bandwidth+Delay &amp; Feasible Successor</text>

        <rect x="287" y="20" width="245" height="135" rx="10" fill="rgba(6,182,212,0.12)" stroke="#06b6d4"/>
        <text x="410" y="42" text-anchor="middle" fill="#22d3ee" font-size="12.5" font-weight="800">Link-State (IGP)</text>
        <text x="410" y="64" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">OSPF (IP 89) &amp; IS-IS (CLNS)</text>
        <text x="410" y="88" text-anchor="middle" fill="#94a3b8" font-size="10.5">Floods LSAs/LSPs into shared LSDB</text>
        <text x="410" y="108" text-anchor="middle" fill="#94a3b8" font-size="10.5">Dijkstra SPF finds loop-free shortest tree</text>
        <text x="410" y="124" text-anchor="middle" fill="#94a3b8" font-size="10.5">Enterprise Campus (OSPF) &amp; ISP Core (IS-IS)</text>

        <rect x="554" y="20" width="245" height="135" rx="10" fill="rgba(168,85,247,0.12)" stroke="#a855f7"/>
        <text x="676" y="42" text-anchor="middle" fill="#c084fc" font-size="12.5" font-weight="800">Path-Vector (EGP)</text>
        <text x="676" y="64" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">BGP-4 (TCP Port 179)</text>
        <text x="676" y="88" text-anchor="middle" fill="#94a3b8" font-size="10.5">Policy-driven routing across AS boundaries</text>
        <text x="676" y="108" text-anchor="middle" fill="#94a3b8" font-size="10.5">Attributes: Weight, LocalPref, AS_PATH, MED</text>
        <text x="676" y="124" text-anchor="middle" fill="#94a3b8" font-size="10.5">Powers the Global Internet &amp; Cloud/SD-WAN</text>
      </svg>
    `,
    concepts: [
      {
        title: "Comparison of RIP, OSPF, EIGRP, IS-IS, and BGP",
        analogy: "Distance-Vector (RIP) is asking neighbors 'How many blocks to downtown?'; Link-State (OSPF/IS-IS) gives every driver the exact same GPS road map; Path-Vector (BGP) is airlines negotiating business routes between countries.",
        what: "Dynamic protocols automatically discover topologies, adapt around link failures, and eliminate manual static route updates across growing networks.",
        why: "Managing static routes across 50 routers is error-prone and breaks during link outages; dynamic protocols converge automatically in seconds or milliseconds.",
        how: "Every protocol uses a distinct transport, metric, and loop-avoidance design summarized below.",
        realWorld: "Typical modern enterprise stack: OSPF inside HQ/Campus/DC underlay + iBGP/MP-BGP for EVPN or WAN overlays + eBGP to ISPs and Cloud Direct Connect.",
        commonMistakes: "Leaving OSPF default reference bandwidth at 100 Mbps! On modern networks, 1G, 10G, and 100G links ALL calculate Cost=1 unless you configure `auto-cost reference-bandwidth 100000`!",
        table: {
          headers: ["Protocol", "Type", "Metric", "AD", "Primary Real-World Usage"],
          rows: [
            ["RIPv2", "Distance-Vector (UDP 520)", "Hop count (max 15)", "120", "Legacy/lab only; too slow & small for modern nets"],
            ["EIGRP", "Advanced DV (IP 88)", "Bandwidth + Delay (DUAL)", "90 / 170", "Cisco-heavy enterprise WAN/campus (RFC 7868)"],
            ["OSPF", "Link-State (IP 89)", "Cost (Ref BW / Link BW)", "110", "Multi-vendor Enterprise Campus, DC underlay"],
            ["IS-IS", "Link-State (L2 CLNS)", "Wide Metric (Cost)", "115", "ISP backbones & large telco/cloud fabrics"],
            ["BGP-4", "Path-Vector (TCP 179)", "Policy Attributes (AS_PATH)", "20 (e) / 200 (i)", "Global Internet, IXPs, MPLS, Cloud Hybrid WAN"]
          ]
        }
      },
      {
        title: "Inside OSPF & BGP Mechanics",
        analogy: "OSPF Area 0 is the central spine highway all neighborhood areas (Area 1, Area 2) must connect through so traffic never loops between neighborhoods.",
        what: "OSPF groups routers into Areas connected to Backbone Area 0, elects DR/BDR on broadcast Ethernet segments to cut LSA chatter, and runs Dijkstra SPF. BGP uses explicit TCP/179 peering sessions (eBGP between different ASNs, iBGP inside the same ASN) and rejects routes containing its own ASN in `AS_PATH` to prevent loops.",
        why: "OSPF scales internally via Area summarization, while BGP scales globally to 950,000+ IPv4 Internet prefixes using policy attributes instead of raw speed metrics.",
        how: "BGP path selection checks: Highest Weight (Cisco) -> Highest Local Preference -> Locally Originated -> Shortest AS_PATH -> Lowest Origin -> Lowest MED -> eBGP over iBGP -> Lowest IGP metric.",
        realWorld: "Companies multi-homed to two ISPs use BGP `Local Preference` to prefer the faster fiber link outbound, and `AS_PATH Prepending` to steer inbound return traffic.",
        commonMistakes: "Forgetting `next-hop-self` on iBGP edge routers or missing Area 0 connectivity in OSPF multi-area designs."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which routing protocol powers routing between Autonomous Systems on the global Internet?",
        options: ["RIP", "OSPF", "BGP", "EIGRP"],
        correct: 2,
        explainCorrect: "BGP-4 (Border Gateway Protocol) is the sole Exterior Gateway Protocol interconnecting Autonomous Systems across the Internet.",
        explainWrong: "RIP, OSPF, and EIGRP are Interior Gateway Protocols (IGPs) used inside an organization.",
        lessonRef: "Comparison of RIP, OSPF, EIGRP, IS-IS, and BGP"
      },
      {
        level: "Intermediate",
        question: "What happens in OSPF if the reference bandwidth is left at the default 100 Mbps in a modern network with 1G, 10G, and 40G links?",
        options: [
          "OSPF refuses to form neighbor adjacencies",
          "1G, 10G, and 40G links all calculate an identical cost of 1, preventing OSPF from preferring faster links",
          "40G links are automatically shut down",
          "OSPF switches to hop count"
        ],
        correct: 1,
        explainCorrect: "Because Cost = Reference_BW / Interface_BW (minimum 1), 100/1000 = 0.1 -> rounds to 1, making 1G and 40G look equally fast unless reference bandwidth is raised!",
        explainWrong: "Adjacencies still form, but path selection becomes suboptimal.",
        lessonRef: "Comparison of RIP, OSPF, EIGRP, IS-IS, and BGP"
      },
      {
        level: "Advanced",
        question: "How does eBGP prevent routing loops between Autonomous Systems on the Internet?",
        options: [
          "By running Spanning Tree across ISP routers",
          "By dropping any BGP UPDATE whose AS_PATH already contains the receiving router's own ASN",
          "By limiting paths to 15 hops",
          "By using OSPF LSA sequence numbers"
        ],
        correct: 1,
        explainCorrect: "If AS 64512 sees `64512` inside an incoming `AS_PATH` attribute, it knows the advertisement looped back and discards it.",
        explainWrong: "STP is L2; 15-hop limit is RIP; LSAs belong to OSPF.",
        lessonRef: "Inside OSPF & BGP Mechanics"
      }
    ]
  },

  {
    id: "s1-m8",
    sectionId: "sec1",
    number: 8,
    title: "TCP, UDP & Transport Layer",
    level: "Intermediate",
    duration: "45 min",
    summary: "Master Layer 4 sockets, well-known vs ephemeral ports, TCP 3-way handshake, sequence/ACK numbers, sliding windows, flow & congestion control, retransmissions, and UDP datagrams.",
    labId: "tcp_handshake",
    keyTerms: [
      { term: "Socket", def: "Combination of IP Address + Transport Protocol + Port Number (e.g., 10.0.1.5:51842)." },
      { term: "TCP 3-Way Handshake", def: "SYN -> SYN-ACK -> ACK establishing bidirectional sequence numbers and connection state." },
      { term: "Flow Control (RWND)", def: "Receiver advertises Receive Window size so sender never overflows the receiver's memory buffer." },
      { term: "Congestion Control (CWND)", def: "Sender dynamically scales rate (Slow Start, AIMD, CUBIC/BBR) based on network loss/RTT signals." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 185" class="sim-svg">
        <text x="200" y="24" text-anchor="middle" fill="#22d3ee" font-size="13" font-weight="800">TCP (Reliable, Connection-Oriented)</text>
        <rect x="25" y="40" width="350" height="125" rx="8" fill="rgba(6,182,212,0.1)" stroke="#06b6d4"/>
        <text x="45" y="64" fill="currentColor" font-size="11.5" font-weight="700">Header: 20 Bytes (min) | Stateful</text>
        <text x="45" y="86" fill="#94a3b8" font-size="11">✓ 3-Way Handshake (SYN / SYN-ACK / ACK)</text>
        <text x="45" y="106" fill="#94a3b8" font-size="11">✓ Sequence + ACK numbers guarantee order</text>
        <text x="45" y="126" fill="#94a3b8" font-size="11">✓ Retransmits lost segments + Flow/Congestion Ctrl</text>
        <text x="45" y="148" fill="#22d3ee" font-size="11" font-weight="700">Apps: HTTPS, SSH, SMTP, Database, File Transfer</text>

        <text x="615" y="24" text-anchor="middle" fill="#c084fc" font-size="13" font-weight="800">UDP (Fast, Connectionless Datagram)</text>
        <rect x="440" y="40" width="355" height="125" rx="8" fill="rgba(168,85,247,0.1)" stroke="#a855f7"/>
        <text x="460" y="64" fill="currentColor" font-size="11.5" font-weight="700">Header: 8 Bytes ONLY | Stateless</text>
        <text x="460" y="86" fill="#94a3b8" font-size="11">✓ Zero handshake delay (0-RTT send immediately)</text>
        <text x="460" y="106" fill="#94a3b8" font-size="11">✓ No retransmissions or head-of-line blocking</text>
        <text x="460" y="126" fill="#94a3b8" font-size="11">✓ Supports Broadcast &amp; Multicast</text>
        <text x="460" y="148" fill="#c084fc" font-size="11" font-weight="700">Apps: DNS, DHCP, VoIP, Gaming, NTP, QUIC/HTTP3</text>
      </svg>
    `,
    concepts: [
      {
        title: "Ports, Sockets & Multiplexing",
        analogy: "An IP address is an office building's street address; Port numbers are individual suite numbers (Suite 443 = Web, Suite 22 = SSH). A Socket is the complete 'Building + Suite' endpoint.",
        what: "IANA divides 16-bit ports (0–65535) into Well-Known (0–1023), Registered (1024–49151), and Dynamic/Ephemeral (49152–65535). A unique 5-tuple `(Proto, SrcIP, SrcPort, DstIP, DstPort)` identifies each connection.",
        why: "Without ports, a server with one IP couldn't simultaneously run SSH, HTTPS, and DNS, nor could your laptop open 20 browser tabs at once.",
        how: "Servers bind passively to well-known ports (e.g., `0.0.0.0:443 LISTEN`), while clients request an unused ephemeral port from the OS kernel (e.g., `53192`) for each outgoing socket.",
        realWorld: "Check live sockets on Linux with `ss -tulnp` or Windows with `netstat -ano`.",
        commonMistakes: "Allowing only destination port 443 outbound on a stateless ACL and forgetting to permit the high ephemeral return ports (1024–65535)!"
      },
      {
        title: "TCP Internals: Handshake, Windowing, Flow & Congestion Control",
        analogy: "Flow Control is telling a speaker 'slow down, my notebook is full' (Receiver Window); Congestion Control is slowing down because the highway itself has a traffic jam (Congestion Window).",
        what: "TCP provides reliable byte-stream delivery using Sequence numbers (byte offset), ACKs (next expected byte), Sliding Windows, Retransmission Timers (RTO), and 3-way SYN/SYN-ACK/ACK setup + 4-way FIN/ACK teardown.",
        why: "IP delivers packets 'best effort' — packets can drop, duplicate, or arrive out of order. TCP hides that messiness from web browsers and databases.",
        how: "Sender's effective flight limit is `min(RWND, CWND)`. Duplicate ACKs (3 DupACKs) trigger Fast Retransmit without waiting for a slow RTO timeout. Window Scaling (RFC 7323) allows windows > 64 KB (crucial for high-speed long-distance WANs — high Bandwidth-Delay Product!).",
        realWorld: "QUIC (HTTP/3) runs over UDP port 443 and implements modern stream multiplexing + TLS 1.3 in user space to avoid TCP's head-of-line blocking across multiple web assets.",
        commonMistakes: "Ignoring TCP Window Scaling on high-latency 10G WANs: a capped 64 KB window over a 100ms link caps throughput at just ~5.2 Mbps regardless of link speed!"
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Why do VoIP calls and online fast-paced games typically prefer UDP over TCP?",
        options: [
          "UDP encrypts audio automatically",
          "UDP avoids handshake latency and head-of-line retransmission stalls, where stale late audio packets are worse than dropping a frame",
          "UDP guarantees 0% packet loss",
          "TCP cannot carry audio data"
        ],
        correct: 1,
        explainCorrect: "In real-time media, waiting to retransmit a lost 20ms voice packet delays all subsequent audio; UDP delivers fresh packets immediately.",
        explainWrong: "UDP does not encrypt or guarantee delivery.",
        lessonRef: "Ports, Sockets & Multiplexing"
      },
      {
        level: "Intermediate",
        question: "During a TCP 3-way handshake, the client sends `SYN` with `Seq = 2000`. What `Ack` number does the server return in its `SYN-ACK`?",
        options: ["2000", "2001", "1999", "0"],
        correct: 1,
        explainCorrect: "The SYN flag consumes 1 virtual sequence number, so the server replies with Ack = 2000 + 1 = 2001.",
        explainWrong: "SYN increments the expected next sequence number by 1.",
        lessonRef: "TCP Internals: Handshake, Windowing, Flow & Congestion Control"
      },
      {
        level: "Advanced",
        question: "A 10 Gbps transatlantic link (100 ms RTT) only achieves ~5.2 Mbps on a single TCP stream despite 0% packet loss. What is the most likely culprit?",
        options: [
          "DNS TTL expired",
          "TCP Receive Window (RWND) is capped at 64 KB without Window Scaling (Bandwidth-Delay Product bottleneck)",
          "ARP cache overflow",
          "Too many ephemeral ports"
        ],
        correct: 1,
        explainCorrect: "Max throughput ≈ Window / RTT = 65,535 bytes * 8 / 0.1s ≈ 5.24 Mbps! High-BDP links require TCP Window Scaling (RFC 7323) to allow megabyte-scale windows in flight.",
        explainWrong: "0% loss rules out congestion drops; DNS/ARP only affect connection start.",
        lessonRef: "TCP Internals: Handshake, Windowing, Flow & Congestion Control"
      }
    ]
  }
);
