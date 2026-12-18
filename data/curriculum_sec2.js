/* ==========================================================================
   Section 2: HOW THE INTERNET WORKS - FROM YOUR DEVICE TO THE WORLD (6 Modules)
   ========================================================================== */
window.NetPortal = window.NetPortal || {};
window.NetPortal.Modules = window.NetPortal.Modules || [];

window.NetPortal.Modules.push(
  {
    id: "s2-m1",
    sectionId: "sec2",
    number: 1,
    title: "What is the Internet? Infrastructure, ISPs, IXPs & Subsea Cables",
    level: "Beginner",
    duration: "40 min",
    summary: "Explore the physical reality of the Internet: a decentralized federation of 75,000+ Autonomous Systems linked by Tier-1/2/3 ISPs, IXPs, hyperscale data centers, and 1.4 million km of undersea fiber cables.",
    labId: "fiber_internet",
    keyTerms: [
      { term: "Autonomous System (AS)", def: "A network or group of networks under one administrative routing policy, identified by a unique ASN (e.g., AS15169)." },
      { term: "Internet Exchange Point (IXP)", def: "Physical colocation switch fabric where ISPs, CDNs, and cloud providers interconnect directly to exchange traffic locally." },
      { term: "Tier-1 ISP", def: "Global backbone carrier that reaches the entire Internet strictly via settlement-free peering without buying transit from anyone." },
      { term: "Submarine Fiber Cable", def: "Armored glass-fiber cables laid across ocean floors carrying >98% of intercontinental Internet traffic." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 205" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#22d3ee" font-size="13" font-weight="800">Global Internet Hierarchy: Access ISPs -> IXPs -> Tier-1 Backbones -> Subsea Cables</text>
        <rect x="20" y="42" width="160" height="140" rx="10" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/>
        <text x="100" y="66" text-anchor="middle" fill="#60a5fa" font-size="12" font-weight="700">Tier-3 / Access ISP</text>
        <text x="100" y="88" text-anchor="middle" fill="currentColor" font-size="10.5">Homes &amp; Businesses</text>
        <text x="100" y="108" text-anchor="middle" fill="#94a3b8" font-size="10">FTTH / DOCSIS / 5G</text>
        <text x="100" y="138" text-anchor="middle" fill="#fbbf24" font-size="10">Buys IP Transit ^</text>

        <rect x="220" y="42" width="175" height="140" rx="10" fill="rgba(6,182,212,0.12)" stroke="#06b6d4"/>
        <text x="307" y="66" text-anchor="middle" fill="#22d3ee" font-size="12" font-weight="700">Tier-2 Regional ISP &amp; IXP</text>
        <text x="307" y="88" text-anchor="middle" fill="currentColor" font-size="10.5">DE-CIX / LINX / Equinix</text>
        <text x="307" y="108" text-anchor="middle" fill="#94a3b8" font-size="10">Local Peering (Free/Cheap)</text>
        <text x="307" y="138" text-anchor="middle" fill="#34d399" font-size="10">Direct CDN &amp; Cloud Links</text>

        <rect x="435" y="42" width="175" height="140" rx="10" fill="rgba(168,85,247,0.12)" stroke="#a855f7"/>
        <text x="522" y="66" text-anchor="middle" fill="#c084fc" font-size="12" font-weight="700">Tier-1 Backbone</text>
        <text x="522" y="88" text-anchor="middle" fill="currentColor" font-size="10.5">Settlement-Free Mesh</text>
        <text x="522" y="108" text-anchor="middle" fill="#94a3b8" font-size="10">100G / 400G / 800G DWDM</text>
        <text x="522" y="138" text-anchor="middle" fill="#c084fc" font-size="10">Subsea Ocean Crossings</text>

        <rect x="645" y="42" width="155" height="140" rx="10" fill="rgba(16,185,129,0.12)" stroke="#10b981"/>
        <text x="722" y="66" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Hyperscale DC / CDN</text>
        <text x="722" y="88" text-anchor="middle" fill="currentColor" font-size="10.5">Cloud + Edge POPs</text>
        <text x="722" y="108" text-anchor="middle" fill="#94a3b8" font-size="10">Anycast Edge Caching</text>
        <text x="722" y="138" text-anchor="middle" fill="#34d399" font-size="10">Origin Compute Clusters</text>

        <path d="M180 112h40M395 112h40M610 112h35" stroke="#22d3ee" stroke-width="2.5"/>
      </svg>
    `,
    concepts: [
      {
        title: "A Decentralized Network of Networks (No Central Off Switch)",
        analogy: "The Internet isn't one company's cloud - it's like the global postal and highway system where thousands of independent cities and carriers agree on addressing (IP) and handoff rules (BGP).",
        what: "The Internet is a global federation of ~75,000+ independent networks called Autonomous Systems (ASes) operated by ISPs, universities, enterprises, CDNs, and cloud hyperscalers.",
        why: "Born from 1969 ARPANET's goal of surviving partial infrastructure failures, decentralization lets any region route around severed cables without needing central permission.",
        how: "Tier-3 ISPs connect consumers (FTTH fiber, coax, 5G) and buy global reach ('Transit') from Tier-2/Tier-1 carriers. At Internet Exchange Points (IXPs like DE-CIX Frankfurt or LINX London), networks plug into massive Ethernet switch fabrics to exchange regional traffic directly ('Peering'), bypassing expensive long-haul transit.",
        realWorld: "Over 98% of international Internet traffic crosses undersea fiber-optic cables (not satellites!). Satellites handle remote maritime/rural links, while subsea fiber provides terabits per second at ~60-150 ms latency.",
        commonMistakes: "Thinking 'the cloud' lives in wireless radio waves - the cloud runs in massive power-hungry data centers connected by buried terrestrial and ocean-floor glass cables."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "What carries over 98% of intercontinental Internet traffic between continents?",
        options: ["Geostationary satellites", "Undersea fiber-optic cables", "Shortwave radio towers", "Cellular 5G repeaters"],
        correct: 1,
        explainCorrect: "Armored submarine fiber-optic cables carry >98% of international Internet traffic with massive terabit capacity and lower latency than satellites.",
        explainWrong: "Satellites have limited bandwidth and higher latency (for GEO) or smaller capacity compared to DWDM subsea fibers.",
        lessonRef: "A Decentralized Network of Networks (No Central Off Switch)"
      },
      {
        level: "Intermediate",
        question: "What defines a Tier-1 ISP compared to a Tier-2 or Tier-3 ISP?",
        options: [
          "It owns all undersea cables",
          "It reaches the entire Internet via settlement-free peering without paying any upstream ISP for transit",
          "It only sells residential Wi-Fi routers",
          "It uses RIP instead of BGP"
        ],
        correct: 1,
        explainCorrect: "Tier-1 carriers peer settlement-free with other Tier-1 carriers to form the transit-free core of the global BGP table.",
        explainWrong: "Tier-2/3 ISPs buy transit for parts of the Internet they don't peer with directly.",
        lessonRef: "A Decentralized Network of Networks (No Central Off Switch)"
      },
      {
        level: "Advanced",
        question: "Why do streaming platforms and cloud providers connect directly to regional IXPs instead of sending all traffic through Tier-1 transit?",
        options: [
          "IXPs assign public IPv4 addresses automatically",
          "Direct peering at an IXP reduces transit cost, shortens AS_PATH, and lowers latency to local eyeball ISPs",
          "IXPs bypass TLS encryption",
          "IXPs eliminate the need for DNS"
        ],
        correct: 1,
        explainCorrect: "Peering at an IXP keeps local traffic local (e.g., ISP user -> IXP -> CDN edge in the same city), cutting latency and transit bills.",
        explainWrong: "IPs are allocated by RIRs; TLS and DNS still apply.",
        lessonRef: "A Decentralized Network of Networks (No Central Off Switch)"
      }
    ]
  },

  {
    id: "s2-m2",
    sectionId: "sec2",
    number: 2,
    title: "What Happens When You Open a Website?",
    level: "Beginner",
    duration: "50 min",
    summary: "Trace the exact, technically accurate end-to-end journey of typing https://www.example.com - from URL parsing, caches, DNS, ARP/NDP, NAT, BGP, TCP, and TLS 1.3 to HTTP/2 and browser DOM rendering.",
    labId: "website_journey",
    keyTerms: [
      { term: "HSTS Preload", def: "Browser policy forcing HTTPS immediately before sending a single cleartext HTTP packet." },
      { term: "Accurate Dependency Order", def: "URL Parse -> Cache Check -> DNS (if miss) -> Local/Remote Check -> ARP/NDP (if miss) -> TCP -> TLS -> HTTP." },
      { term: "TLS Before HTTP", def: "In HTTPS, TCP 3-way handshake + TLS key/cert negotiation complete BEFORE encrypted HTTP GET leaves the browser." },
      { term: "Critical Rendering Path", def: "HTML -> DOM tree + CSS -> CSSOM tree -> Render Tree -> Layout -> Paint." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 155" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#ec4899" font-size="13" font-weight="800">Accurate Sequencing: Opening https://www.example.com</text>
        <rect x="18" y="42" width="142" height="92" rx="8" fill="rgba(59,130,246,0.14)" stroke="#3b82f6"/>
        <text x="89" y="66" text-anchor="middle" fill="#60a5fa" font-size="11.5" font-weight="700">1. Parse &amp; Cache</text>
        <text x="89" y="88" text-anchor="middle" fill="currentColor" font-size="10">URL, HSTS, Browser</text>
        <text x="89" y="104" text-anchor="middle" fill="#94a3b8" font-size="10">&amp; OS DNS Caches</text>

        <rect x="178" y="42" width="142" height="92" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981"/>
        <text x="249" y="66" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">2. DNS (If Miss)</text>
        <text x="249" y="88" text-anchor="middle" fill="currentColor" font-size="10">Resolver -&gt; Root -&gt;</text>
        <text x="249" y="104" text-anchor="middle" fill="#94a3b8" font-size="10">TLD -&gt; Auth NS (A/AAAA)</text>

        <rect x="338" y="42" width="142" height="92" rx="8" fill="rgba(234,179,8,0.14)" stroke="#eab308"/>
        <text x="409" y="66" text-anchor="middle" fill="#facc15" font-size="11.5" font-weight="700">3. L2/L3 Prep</text>
        <text x="409" y="88" text-anchor="middle" fill="currentColor" font-size="10">Remote Subnet? -&gt;</text>
        <text x="409" y="104" text-anchor="middle" fill="#94a3b8" font-size="10">ARP/NDP for Gateway</text>

        <rect x="498" y="42" width="142" height="92" rx="8" fill="rgba(6,182,212,0.14)" stroke="#06b6d4"/>
        <text x="569" y="66" text-anchor="middle" fill="#22d3ee" font-size="11.5" font-weight="700">4. TCP + TLS 1.3</text>
        <text x="569" y="88" text-anchor="middle" fill="currentColor" font-size="10">SYN/SYN-ACK/ACK +</text>
        <text x="569" y="104" text-anchor="middle" fill="#94a3b8" font-size="10">Cert Verify &amp; ECDHE</text>

        <rect x="658" y="42" width="144" height="92" rx="8" fill="rgba(236,72,153,0.14)" stroke="#ec4899"/>
        <text x="730" y="66" text-anchor="middle" fill="#f472b6" font-size="11.5" font-weight="700">5. HTTP &amp; Render</text>
        <text x="730" y="88" text-anchor="middle" fill="currentColor" font-size="10">Encrypted GET / -&gt;</text>
        <text x="730" y="104" text-anchor="middle" fill="#94a3b8" font-size="10">200 OK -&gt; DOM Paint</text>

        <path d="M160 88h18M320 88h18M480 88h18M640 88h18" stroke="#22d3ee" stroke-width="2"/>
      </svg>
    `,
    concepts: [
      {
        title: "Step-by-Step Dependencies & Ordering (With Real Nuances)",
        analogy: "Think of calling a business: First check your speed-dial (caches); if missing, look up the number (DNS); walk out your front door using your hallway key (ARP for Gateway); establish a secure line (TCP + TLS); THEN ask for the document (HTTP GET).",
        what: "Opening `https://www.example.com` triggers a precise chain across Browser, OS Kernel, Local LAN, Home/Enterprise Router, ISP, Internet Backbone, and Destination Data Center.",
        why: "Understanding exact ordering prevents classic mistakes - like assuming HTTP happens before TLS, or forgetting that cached DNS/ARP skips steps on repeat visits!",
        how: "Key accuracy notes: (1) If the browser or OS already cached DNS and ARP, steps 2 & 3 are skipped! (2) With HTTP/3 (QUIC), TLS 1.3 is integrated directly into the QUIC UDP handshake (1-RTT or 0-RTT). (3) Modern browsers open Happy Eyeballs (RFC 8305) racing IPv6 (AAAA) and IPv4 (A) concurrently to pick whichever connects fastest.",
        realWorld: "Press `F12 -> Network -> Timing` in any browser to see these exact phases measured in milliseconds: `DNS Lookup`, `Initial Connection (TCP)`, `SSL (TLS)`, `TTFB (Waiting)`, `Content Download`.",
        commonMistakes: "Thinking the browser sends `GET /` inside the TCP `SYN` packet, or that ARP resolves `www.example.com`'s remote MAC address (ARP ONLY resolves the local Default Gateway's MAC!)."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "When your laptop sends a packet to `93.184.216.34` (www.example.com), what MAC address does it place in the Ethernet frame's Destination MAC field?",
        options: [
          "The web server's MAC address in the remote data center",
          "Your local Default Gateway router's MAC address (resolved via ARP/NDP)",
          "FF:FF:FF:FF:FF:FF",
          "127.0.0.1"
        ],
        correct: 1,
        explainCorrect: "Because 93.184.216.34 is on a remote subnet, the laptop resolves and addresses the Layer 2 frame to its Default Gateway.",
        explainWrong: "Layer 2 MAC addresses never cross routers.",
        lessonRef: "Step-by-Step Dependencies & Ordering (With Real Nuances)"
      },
      {
        level: "Intermediate",
        question: "For a standard HTTPS (HTTP/1.1 or HTTP/2 over TCP) connection, what MUST finish before the encrypted `GET /` HTTP request is sent?",
        options: [
          "HTML DOM rendering",
          "TCP 3-Way Handshake followed by the TLS Handshake (key exchange & certificate check)",
          "FTP file upload",
          "ICMP Echo Reply"
        ],
        correct: 1,
        explainCorrect: "HTTP application data travels inside the encrypted TLS record layer, which runs atop an established TCP connection.",
        explainWrong: "HTML rendering happens after receiving the HTTP 200 OK response.",
        lessonRef: "Step-by-Step Dependencies & Ordering (With Real Nuances)"
      },
      {
        level: "Advanced",
        question: "In Chrome/Firefox DevTools Timing breakdown, what does a long `SSL` phase combined with a fast `DNS` and `Initial Connection` indicate?",
        options: [
          "Broken Ethernet cable",
          "Latency or computational overhead during the TLS cryptographic handshake / OCSP certificate check",
          "Local ARP cache miss",
          "Browser CSS layout bottleneck"
        ],
        correct: 1,
        explainCorrect: "`Initial Connection` measures TCP SYN->SYN-ACK RTT, while `SSL` measures TLS negotiation overhead (certificate chain, ECDHE, OCSP stapling).",
        explainWrong: "DNS and ARP happen prior to TLS.",
        lessonRef: "Step-by-Step Dependencies & Ordering (With Real Nuances)"
      }
    ]
  },

  {
    id: "s2-m3",
    sectionId: "sec2",
    number: 3,
    title: "DNS Deep Dive",
    level: "Intermediate",
    duration: "45 min",
    summary: "Master the Domain Name System hierarchy (Root, TLD, Authoritative), recursive vs iterative queries, TTL caching, all major DNS record types (A, AAAA, CNAME, MX, NS, TXT, PTR), and encrypted DNS (DoH/DoT).",
    labId: "dns_hierarchy",
    keyTerms: [
      { term: "Recursive Resolver", def: "Resolver (e.g. ISP, 1.1.1.1, 8.8.8.8) that traverses Root -> TLD -> Authoritative iteratively on the client's behalf." },
      { term: "TTL (Time to Live)", def: "Seconds a resolver/client may cache a DNS record before re-querying authoritative servers." },
      { term: "CNAME vs A/AAAA", def: "A maps name->IPv4, AAAA maps name->IPv6, CNAME aliases one domain name to another canonical hostname." },
      { term: "DoH / DoT", def: "DNS over HTTPS (TCP 443) and DNS over TLS (TCP 853) encrypt DNS queries against eavesdropping & spoofing." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 165" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#34d399" font-size="13" font-weight="800">Inverted Tree of the Global DNS Namespace</text>
        <rect x="345" y="36" width="130" height="30" rx="6" fill="rgba(16,185,129,0.22)" stroke="#10b981"/>
        <text x="410" y="55" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="800">Root Zone (.)</text>

        <line x1="370" y1="66" x2="170" y2="92" stroke="#475569" stroke-width="2"/>
        <line x1="410" y1="66" x2="410" y2="92" stroke="#475569" stroke-width="2"/>
        <line x1="450" y1="66" x2="650" y2="92" stroke="#475569" stroke-width="2"/>

        <rect x="105" y="92" width="130" height="28" rx="6" fill="rgba(6,182,212,0.18)" stroke="#06b6d4"/><text x="170" y="110" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">.com TLD</text>
        <rect x="345" y="92" width="130" height="28" rx="6" fill="rgba(6,182,212,0.18)" stroke="#06b6d4"/><text x="410" y="110" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">.org TLD</text>
        <rect x="585" y="92" width="130" height="28" rx="6" fill="rgba(6,182,212,0.18)" stroke="#06b6d4"/><text x="650" y="110" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">.uk / .in ccTLD</text>

        <line x1="170" y1="120" x2="170" y2="136" stroke="#475569" stroke-width="2"/>
        <rect x="75" y="136" width="190" height="24" rx="5" fill="rgba(168,85,247,0.2)" stroke="#a855f7"/><text x="170" y="152" text-anchor="middle" fill="#c084fc" font-size="10.5" font-weight="700">Authoritative: example.com</text>
      </svg>
    `,
    concepts: [
      {
        title: "DNS Hierarchy, Caching, Record Types & Encrypted DNS",
        analogy: "A recursive resolver is a personal assistant: if it doesn't have `example.com`'s number written on a sticky note (cache with TTL countdown), it asks the global reception desk (Root `.`), gets sent to the `.com` directory (TLD), and gets the final number from `example.com`'s own HR office (Authoritative).",
        what: "DNS is a distributed, hierarchical database converting human hostnames into IP addresses, mail servers, and verification metadata.",
        why: "A single central `hosts.txt` file could never keep up with billions of websites changing IPs every minute across CDNs and clouds.",
        how: "Every record carries a TTL (e.g., 300s = 5 min). Lowering TTL before a server migration ensures users switch quickly without waiting 24 hours for stale caches to expire. Traditional DNS uses unencrypted UDP/53 (plus TCP/53 for large DNSSEC responses/zone transfers); **DoT** (TCP/853) and **DoH** (TCP/443) wrap queries in TLS privacy.",
        realWorld: "Use `Resolve-DnsName www.example.com` in Windows PowerShell (or `nslookup -debug www.example.com` in CMD) to inspect live DNS records, TTL countdowns, and authoritative responses!",
        commonMistakes: "Forgetting to lower DNS TTL from 86400s (24h) to 60s BEFORE migrating a production website IP - half your customers stay stuck hitting the old server for a full day!",
        table: {
          headers: ["Record", "Purpose", "Real-World Example"],
          rows: [
            ["A", "Maps hostname -> IPv4 address", "www.example.com -> 93.184.216.34"],
            ["AAAA", "Maps hostname -> IPv6 address", "www.example.com -> 2606:2800:220:1:..."],
            ["CNAME", "Alias pointing to another canonical hostname", "blog.example.com -> cdn-edge.provider.net"],
            ["MX", "Specifies mail servers & priority for domain", "10 mail1.example.com, 20 mail2.example.com"],
            ["NS", "Delegates zone to authoritative nameservers", "ns1.example.com, ns2.example.com"],
            ["TXT", "Arbitrary text: SPF, DKIM, domain verification", "\"v=spf1 include:_spf.google.com ~all\""],
            ["PTR", "Reverse lookup: IP -> Hostname (`in-addr.arpa`)", "34.216.184.93.in-addr.arpa -> web01.example.com"]
          ]
        }
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which DNS record type maps a domain name to an IPv6 address?",
        options: ["A", "AAAA", "CNAME", "PTR"],
        correct: 1,
        explainCorrect: "AAAA ('quad-A') stores a 128-bit IPv6 address (4x the size of a 32-bit A record).",
        explainWrong: "A is IPv4, CNAME is hostname alias, PTR is reverse IP->hostname.",
        lessonRef: "DNS Hierarchy, Caching, Record Types & Encrypted DNS"
      },
      {
        level: "Intermediate",
        question: "Which server holds the official, definitive DNS zone records for `example.com`?",
        options: ["Root Server", ".com TLD Server", "Authoritative Nameserver for example.com", "Client Stub Resolver"],
        correct: 2,
        explainCorrect: "Only the domain's Authoritative Nameservers hold the zone file with the official A/AAAA/MX/TXT records.",
        explainWrong: "Root and TLD servers only provide NS referrals down the tree.",
        lessonRef: "DNS Hierarchy, Caching, Record Types & Encrypted DNS"
      },
      {
        level: "Advanced",
        question: "Why does DNS sometimes fall back from UDP port 53 to TCP port 53?",
        options: [
          "UDP 53 is deprecated",
          "For large responses exceeding UDP payload/EDNS limits (e.g., DNSSEC signatures) and Zone Transfers (AXFR/IXFR)",
          "Because Root servers only speak TCP",
          "When TTL is 0"
        ],
        correct: 1,
        explainCorrect: "When the DNS Truncated (TC=1) bit is set on an oversized UDP reply, or for AXFR zone transfers, DNS retries cleanly over TCP/53.",
        explainWrong: "Normal short queries still prefer fast 1-RTT UDP/53 (or DoH/DoT).",
        lessonRef: "DNS Hierarchy, Caching, Record Types & Encrypted DNS"
      }
    ]
  },

  {
    id: "s2-m4",
    sectionId: "sec2",
    number: 4,
    title: "IP Routing Across the Internet (BGP & Peering)",
    level: "Advanced",
    duration: "45 min",
    summary: "Understand how 75,000+ Autonomous Systems advertise IP prefixes using BGP, how Peering vs Transit economics shape paths, Anycast routing, and Internet redundancy.",
    labId: "ospf_bgp",
    keyTerms: [
      { term: "Peering vs Transit", def: "Transit = paying an upstream ISP for global reach; Peering = mutually exchanging customer traffic directly." },
      { term: "Prefix Advertisement", def: "An AS announcing ownership of an IP block (e.g. 198.51.100.0/24) to BGP neighbors." },
      { term: "Anycast BGP", def: "Advertising the SAME IP prefix from dozens of global cities so BGP naturally routes users to the nearest site." },
      { term: "RPKI", def: "Resource Public Key Infrastructure cryptographically signing Route Origin Authorizations (ROAs) to stop BGP hijacks." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 155" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#f97316" font-size="13" font-weight="800">BGP Policy &amp; Anycast Routing Across the Internet</text>
        <rect x="30" y="45" width="220" height="86" rx="8" fill="rgba(59,130,246,0.12)" stroke="#3b82f6"/>
        <text x="140" y="70" text-anchor="middle" fill="#60a5fa" font-size="12" font-weight="700">Customer AS 65001</text>
        <text x="140" y="92" text-anchor="middle" fill="currentColor" font-size="10.5">Dual-Homed to 2 ISPs</text>
        <text x="140" y="110" text-anchor="middle" fill="#94a3b8" font-size="10">Announces /24 (Max Internet Mask)</text>

        <rect x="305" y="45" width="210" height="86" rx="8" fill="rgba(249,115,22,0.12)" stroke="#f97316"/>
        <text x="410" y="70" text-anchor="middle" fill="#fb923c" font-size="12" font-weight="700">BGP Path Selection</text>
        <text x="410" y="92" text-anchor="middle" fill="currentColor" font-size="10.5">1. Local Pref (Business Policy)</text>
        <text x="410" y="110" text-anchor="middle" fill="#94a3b8" font-size="10">2. Shortest AS_PATH | 3. MED</text>

        <rect x="570" y="45" width="220" height="86" rx="8" fill="rgba(16,185,129,0.12)" stroke="#10b981"/>
        <text x="680" y="70" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Global Anycast Edge</text>
        <text x="680" y="92" text-anchor="middle" fill="currentColor" font-size="10.5">1.1.1.1 in 300+ Cities</text>
        <text x="680" y="110" text-anchor="middle" fill="#94a3b8" font-size="10">DDoS Absorbed Locally</text>

        <path d="M250 88h55M515 88h55" stroke="#fb923c" stroke-width="2.5"/>
      </svg>
    `,
    concepts: [
      {
        title: "How BGP Ties the Global Internet Together",
        analogy: "Think of BGP as international airline alliances: airlines don't pick routes solely by straight-line miles - they obey bilateral agreements (Peering), paid tickets (Transit), and avoid banned airspace (Routing Policies).",
        what: "Internet routers maintain the Default-Free Zone (DFZ) of ~950,000+ IPv4 and ~200,000+ IPv6 prefixes exchanged over BGP-4.",
        why: "No single ISP owns the whole Internet, and traffic flows follow business contracts (`customer -> peer -> provider` Gao-Rexford rules) rather than raw OSPF link speeds.",
        how: "On the public DFZ, ISPs filter IPv4 prefixes more specific than `/24` (and IPv6 more specific than `/48`) to prevent table explosion. **Anycast** lets DNS roots and CDNs (like `1.1.1.1` or `8.8.8.8`) announce the same prefix from 300+ cities so BGP sends each user to the topologically closest POP.",
        realWorld: "Without RPKI route validation, a typo in one ISP's BGP config can accidentally leak `AS_PATH` routes and hijack global traffic (BGP Route Leak/Hijack).",
        commonMistakes: "Trying to announce a `/25` or `/28` to the public Internet - Tier-1 ISPs drop anything smaller than `/24` for IPv4!"
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "What is the smallest (most specific) IPv4 prefix length generally accepted in the global public Internet BGP routing table?",
        options: ["/16", "/24", "/28", "/32"],
        correct: 1,
        explainCorrect: "Global DFZ filters generally drop IPv4 advertisements longer than `/24` (256 addresses) to prevent routing table exhaustion.",
        explainWrong: "/28 and /32 are filtered out by transit ISPs.",
        lessonRef: "How BGP Ties the Global Internet Together"
      },
      {
        level: "Intermediate",
        question: "How does DNS resolver `1.1.1.1` answer users in Tokyo, London, and Sao Paulo in <10 ms using the exact same IP address?",
        options: [
          "One giant server in New York uses faster light",
          "Anycast BGP announces 1.1.1.0/24 simultaneously from 300+ global cities, routing users to the nearest POP",
          "DNS uses broadcast packets globally",
          "NAT translates 1.1.1.1 locally on every browser"
        ],
        correct: 1,
        explainCorrect: "Anycast leverages BGP shortest AS-path routing so every user hits the closest edge data center.",
        explainWrong: "Anycast routes to the topologically nearest instance of the same IP.",
        lessonRef: "How BGP Ties the Global Internet Together"
      },
      {
        level: "Advanced",
        question: "Which security framework cryptographically binds an IP prefix to its authorized origin ASN to prevent accidental or malicious BGP route hijacks?",
        options: ["STP BPDU Guard", "RPKI (Resource Public Key Infrastructure) with ROAs", "DHCP Snooping", "802.1X EAP-TLS"],
        correct: 1,
        explainCorrect: "RPKI Route Origin Authorizations (ROAs) allow BGP routers to verify whether an announcing ASN is authorized by the RIR prefix holder.",
        explainWrong: "The other options operate at Layer 2 inside local LANs.",
        lessonRef: "How BGP Ties the Global Internet Together"
      }
    ]
  },

  {
    id: "s2-m5",
    sectionId: "sec2",
    number: 5,
    title: "How Data Travels Through Fiber Optics",
    level: "Intermediate",
    duration: "35 min",
    summary: "Learn how glass strands transmit terabits via light pulses: Total Internal Reflection, Single-Mode vs Multimode, SFP/QSFP transceivers, DWDM multiplexing, submarine repeaters, and speed-of-light latency limits.",
    labId: "fiber_internet",
    keyTerms: [
      { term: "Single-Mode Fiber (SMF)", def: "9 um glass core carrying 1 laser mode for up to 80-120+ km (yellow jacket, 1310nm/1550nm)." },
      { term: "Multimode Fiber (MMF)", def: "50/62.5 um core for short data-center/building runs <300-550m (aqua/orange jacket, 850nm)." },
      { term: "DWDM", def: "Dense Wavelength Division Multiplexing - sending 96+ distinct infrared laser colors simultaneously down one fiber." },
      { term: "Speed in Glass", def: "Light slows down by silica's refractive index (~1.47): ~204,000 km/s (~4.9 us per km)." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 150" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#22d3ee" font-size="13" font-weight="800">Total Internal Reflection Inside Single-Mode vs Multimode Fiber</text>
        <rect x="30" y="42" width="365" height="86" rx="8" fill="rgba(234,179,8,0.1)" stroke="#eab308"/>
        <text x="212" y="64" text-anchor="middle" fill="#facc15" font-size="12" font-weight="700">Single-Mode (SMF 9um Core) - Long Haul</text>
        <line x1="55" y1="90" x2="370" y2="90" stroke="#f43f5e" stroke-width="3"/>
        <text x="212" y="114" text-anchor="middle" fill="#94a3b8" font-size="10.5">1310/1550nm Laser | Low Dispersion | 10-100+ km</text>

        <rect x="425" y="42" width="365" height="86" rx="8" fill="rgba(6,182,212,0.1)" stroke="#06b6d4"/>
        <text x="607" y="64" text-anchor="middle" fill="#22d3ee" font-size="12" font-weight="700">Multimode (MMF OM3/OM4 50um) - Short Reach</text>
        <polyline points="450,100 500,78 550,100 600,78 650,100 700,78 750,100" fill="none" stroke="#22d3ee" stroke-width="2.2"/>
        <text x="607" y="114" text-anchor="middle" fill="#94a3b8" font-size="10.5">850nm VCSEL | Modal Dispersion | Data Center (&lt;400m)</text>
      </svg>
    `,
    concepts: [
      {
        title: "Light Physics, Fiber Types, DWDM & Physical Latency",
        analogy: "Fiber optics is like shining a laser down a curved mirrored hallway - the glass cladding bounces light cleanly inside the core via Total Internal Reflection without leaking out.",
        what: "Optical transceivers (SFP+, SFP28, QSFP28, QSFP-DD) convert switch electrical signals into modulated infrared light pulses over either Single-Mode (SMF) or Multimode (MMF) fiber.",
        why: "Copper Cat6a maxes out around 100 meters at 10 Gbps and suffers electromagnetic interference (EMI); glass fiber carries 400G/800G+ immune to lightning/EMI for kilometers.",
        how: "SMF's tiny 9um core prevents light rays from bouncing at different angles (modal dispersion), enabling 80+ km spans and DWDM multiplexing of 96+ laser wavelengths on one strand. On submarine cables, EDFA repeaters boost light every ~60 km using rare-earth Erbium amplification pumped by lasers.",
        realWorld: "Latency floor calculation: New York to London (~5,570 km great-circle, ~6,300 km real cable path) at 204,000 km/s = `6300 / 204000 ~ 31 ms` one-way (~62-68 ms RTT minimum physically possible over glass!).",
        commonMistakes: "Plugging an 850nm Multimode (`SR`) optic into a Single-Mode fiber cable (or forgetting to swap TX/RX polarity on duplex LC patch cords) - zero link light!"
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which fiber type uses a tiny 9-micron core and is standard for campus-to-campus, ISP metro, and submarine long-distance links?",
        options: ["Multimode OM1", "Single-Mode Fiber (SMF)", "Cat5e UTP", "Coaxial RG-6"],
        correct: 1,
        explainCorrect: "Single-Mode Fiber (9um core) eliminates modal dispersion, supporting tens of kilometers and DWDM.",
        explainWrong: "Multimode (50/62.5um) is limited to a few hundred meters inside buildings/data centers.",
        lessonRef: "Light Physics, Fiber Types, DWDM & Physical Latency"
      },
      {
        level: "Intermediate",
        question: "What technology allows carriers to multiply a single fiber strand's capacity to 30+ Tbps by sending 96+ separate laser colors simultaneously?",
        options: ["CSMA/CD", "DWDM (Dense Wavelength Division Multiplexing)", "Spanning Tree", "ARP"],
        correct: 1,
        explainCorrect: "DWDM assigns independent data streams to slightly different infrared wavelengths (C-band ~1530-1565 nm) inside one glass strand.",
        explainWrong: "The other options are Layer 2 Ethernet/LAN protocols.",
        lessonRef: "Light Physics, Fiber Types, DWDM & Physical Latency"
      },
      {
        level: "Advanced",
        question: "Why is ~60-65 ms roughly the hard physical lower bound for round-trip ping between New York and London over transatlantic fiber?",
        options: [
          "BGP adds 50 ms per router",
          "Light travels at ~204,000 km/s in silica glass (refractive index ~1.47), imposing ~30+ ms one-way propagation delay",
          "TCP requires 10 handshakes",
          "Copper repeaters slow down fiber"
        ],
        correct: 1,
        explainCorrect: "Propagation delay = Distance / (c / 1.47). Even a straight optical path of ~6,000+ km round-trip twice (~12,000+ km) takes ~60 ms purely from physics!",
        explainWrong: "Subsea repeaters amplify optically in nanoseconds without slowing light propagation significantly.",
        lessonRef: "Light Physics, Fiber Types, DWDM & Physical Latency"
      }
    ]
  },

  {
    id: "s2-m6",
    sectionId: "sec2",
    number: 6,
    title: "How Modern Web Applications Work",
    level: "Intermediate",
    duration: "45 min",
    summary: "Understand full-stack request delivery behind modern websites: CDNs, reverse proxies, L4/L7 load balancers, TLS termination, web/app servers, REST/GraphQL APIs, caches, databases, cookies/JWTs, and WebSockets.",
    labId: "website_journey",
    keyTerms: [
      { term: "CDN (Content Delivery Network)", def: "Geographically distributed edge servers caching images, JS, video, and TLS close to users." },
      { term: "Reverse Proxy & Load Balancer", def: "Edge tier (Nginx, Envoy, ALB) terminating TLS and distributing requests across healthy backend app servers." },
      { term: "HTTP Methods & Codes", def: "GET/POST/PUT/DELETE verbs; 2xx Success, 3xx Redirect, 4xx Client Error, 5xx Server Error." },
      { term: "WebSockets (RFC 6455)", def: "Upgrades an HTTP/1.1 connection into persistent full-duplex bidirectional messaging (chat, live dashboards)." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 165" class="sim-svg">
        <rect x="18" y="38" width="120" height="90" rx="8" fill="rgba(59,130,246,0.14)" stroke="#3b82f6"/>
        <text x="78" y="75" text-anchor="middle" fill="#60a5fa" font-size="11.5" font-weight="700">Browser</text>
        <text x="78" y="95" text-anchor="middle" fill="#94a3b8" font-size="10">DOM + Cookies</text>

        <rect x="165" y="38" width="135" height="90" rx="8" fill="rgba(16,185,129,0.14)" stroke="#10b981"/>
        <text x="232" y="75" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">CDN / WAF Edge</text>
        <text x="232" y="95" text-anchor="middle" fill="#94a3b8" font-size="10">Static Cache + DDoS</text>

        <rect x="328" y="38" width="145" height="90" rx="8" fill="rgba(168,85,247,0.14)" stroke="#a855f7"/>
        <text x="400" y="75" text-anchor="middle" fill="#c084fc" font-size="11.5" font-weight="700">L7 Load Balancer</text>
        <text x="400" y="95" text-anchor="middle" fill="#94a3b8" font-size="10">TLS Offload + Proxy</text>

        <rect x="500" y="38" width="140" height="90" rx="8" fill="rgba(6,182,212,0.14)" stroke="#06b6d4"/>
        <text x="570" y="75" text-anchor="middle" fill="#22d3ee" font-size="11.5" font-weight="700">API / App Tier</text>
        <text x="570" y="95" text-anchor="middle" fill="#94a3b8" font-size="10">Auth, Business Logic</text>

        <rect x="668" y="38" width="134" height="90" rx="8" fill="rgba(245,158,11,0.14)" stroke="#f59e0b"/>
        <text x="735" y="75" text-anchor="middle" fill="#fbbf24" font-size="11.5" font-weight="700">Redis + Database</text>
        <text x="735" y="95" text-anchor="middle" fill="#94a3b8" font-size="10">In-Mem Cache + SQL</text>

        <path d="M138 83h27M300 83h28M473 83h27M640 83h28" stroke="#22d3ee" stroke-width="2.2"/>
      </svg>
    `,
    concepts: [
      {
        title: "Behind the Scenes of Modern Web Application Delivery",
        analogy: "A CDN is a chain of neighborhood convenience stores stocking popular snacks locally; the Load Balancer is a restaurant host seating guests at open tables; Redis is the chef's prep counter; the SQL Database is the deep pantry.",
        what: "Modern web apps decouple static asset delivery (CDN), security & TLS termination (WAF/Reverse Proxy/Load Balancer), stateless compute (API/App servers), fast caching (Redis/Memcached), and persistent storage (Databases).",
        why: "If 100,000 concurrent users hit one web server directly without caching or load balancing, CPU, TLS handshakes, and database locks collapse instantly.",
        how: "HTTP is stateless, so apps use `HttpOnly; Secure; SameSite` cookies or signed JWT tokens to track sessions. When `GET /api/orders` hits an L7 Reverse Proxy, it inspects URL paths/headers, checks health of backend nodes, forwards over persistent keep-alive connections, and returns `200 OK` JSON (or `502 Bad Gateway` if backend is crashed!). For live push updates (stock tickers, chat), `HTTP 101 Switching Protocols` upgrades to **WebSockets**.",
        realWorld: "HTTP status triage: `401/403` = auth/permission issue; `404` = wrong path; `502/504` = Load Balancer couldn't reach or timed out waiting on backend App Server!",
        commonMistakes: "Enabling sticky sessions unnecessarily or forgetting `X-Forwarded-For` headers behind a Reverse Proxy/LB - causing backend logs and rate-limiters to see the Load Balancer's internal IP instead of the real user IP!"
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "What is the primary benefit of placing a CDN (Content Delivery Network) in front of a web application?",
        options: [
          "It replaces the database",
          "It caches static content and terminates TLS at edge locations physically closer to users, reducing latency and origin load",
          "It assigns private MAC addresses to browsers",
          "It turns TCP into ARP"
        ],
        correct: 1,
        explainCorrect: "CDNs serve cached assets from local Anycast edge POPs near users, slashing RTT and offloading origin bandwidth.",
        explainWrong: "Databases still store dynamic transactional state at the origin/region.",
        lessonRef: "Behind the Scenes of Modern Web Application Delivery"
      },
      {
        level: "Intermediate",
        question: "A user gets an HTTP `502 Bad Gateway` error from your Nginx reverse proxy / Cloud Load Balancer. What does this typically mean?",
        options: [
          "The user's browser typed the wrong URL",
          "The reverse proxy reached the network but received an invalid/dropped response from the upstream backend application server",
          "DNS failed to resolve",
          "The TLS certificate is valid"
        ],
        correct: 1,
        explainCorrect: "502 Bad Gateway specifically indicates a proxy/gateway received an invalid or failed connection from an upstream app server (often crashed process or crashed port).",
        explainWrong: "404 is wrong URL; DNS failures happen before HTTP status codes exist.",
        lessonRef: "Behind the Scenes of Modern Web Application Delivery"
      },
      {
        level: "Advanced",
        question: "Why must backend web servers read the `X-Forwarded-For` (or `Forwarded`) header when sitting behind a Layer 7 Reverse Proxy / Load Balancer?",
        options: [
          "Because L7 proxies terminate the client TCP socket and open a new backend TCP socket using the proxy's own IP as Source IP",
          "To encrypt cookies",
          "To upgrade HTTP to WebSockets",
          "To bypass DNS TTL"
        ],
        correct: 0,
        explainCorrect: "An L7 proxy terminates the client connection and initiates a fresh backend TCP connection, masking the client's original IP unless preserved in `X-Forwarded-For` or PROXY protocol.",
        explainWrong: "L7 proxies act as full TCP termination endpoints.",
        lessonRef: "Behind the Scenes of Modern Web Application Delivery"
      }
    ]
  }
);
