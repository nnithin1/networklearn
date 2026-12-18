/* ==========================================================================
   Section 1 (Part 2): Modules 5 - 8 (Full Technical Theory Edition)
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
    duration: "65 min",
    summary: "Master IPv4 and IPv6 addressing from first principles: binary-decimal math, bitwise ANDing, CIDR block sizes, step-by-step subnetting, VLSM allocation, supernetting/summarization, IPv6 compression, EUI-64, SLAAC, and DHCPv6.",
    labId: "subnet_calc",
    keyTerms: [
      { term: "CIDR (/24, /26)", def: "Classless Inter-Domain Routing: prefix length counting leading Network bits (e.g., /26 = 26 ones, 6 host bits)." },
      { term: "Block Size Formula", def: "256 minus the interesting subnet mask octet gives the exact increment between consecutive subnets." },
      { term: "VLSM", def: "Variable Length Subnet Masking: allocating largest subnets first on power-of-2 boundaries to eliminate IP waste." },
      { term: "SLAAC & NDP", def: "IPv6 Stateless Autoconfiguration via ICMPv6 Router Advertisements and Neighbor Discovery (replacing ARP)." }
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
        <text x="625" y="116" text-anchor="middle" fill="#34d399" font-size="11.5" font-weight="700">Interface ID (64 bits - /64 Standard)</text>
        <text x="625" y="132" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">::1a2b:3c4d:5e6f:7081</text>
      </svg>
    `,
    concepts: [
      {
        title: "Binary-to-Decimal Math & IPv4 Special Ranges",
        analogy: "Each of the 8 bits in an octet is a weighted coin: 128, 64, 32, 16, 8, 4, 2, 1. Turning a bit ON (1) adds that coin to the total (0 to 255).",
        what: "An IPv4 address is a 32-bit unsigned integer split into four 8-bit octets. Every router and NIC operates purely in binary; dotted-decimal (`192.168.10.75`) exists solely for human readability.",
        why: "Understanding binary bit weights explains why subnet masks only use specific numbers (`128, 192, 224, 240, 248, 252, 254, 255`) and why subnets always double or halve in size.",
        how: "To convert decimal `200` to binary: subtract the largest fitting power of 2 from left to right (`128` fits -> `1`, remainder `72`; `64` fits -> `1`, remainder `8`; `32` no -> `0`; `16` no -> `0`; `8` fits -> `1`, remainder `0` -> `11001000`). Special ranges reserved by IETF: Private RFC 1918 (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`), Loopback (`127.0.0.0/8`), APIPA Link-Local (`169.254.0.0/16` when DHCP fails), and Carrier-Grade NAT (`100.64.0.0/10`).",
        realWorld: "Seeing `169.254.x.x` on a Windows NIC (`ipconfig`) immediately tells a technician that Layer 1/2 might be up, but DHCP DORA received no Offer.",
        commonMistakes: "Assuming `172.32.0.1` is private: RFC 1918 Class B private space stops at `172.31.255.255` (`/12` = 16 contiguous `/16`s from `172.16` to `172.31`).",
        techDeepDive: [
          { label: "Classful Addressing History (Why CIDR Replaced It)", detail: "Legacy IPv4 divided space into Class A (1-126, /8, 16M hosts), Class B (128-191, /16, 65k hosts), Class C (192-223, /24, 254 hosts), Class D (224-239 Multicast), and Class E (240-255 Experimental). Giving a 400-host company a Class B wasted 65,000 IPs; CIDR (RFC 4632) abolished fixed boundaries." }
        ],
        workedExample: {
          title: "Converting Subnet Mask 255.255.255.224 to Binary & CIDR",
          steps: [
            "First three octets = 255 = 11111111 (8 ones each -> 24 ones total).",
            "Fourth octet = 224: 128 + 64 + 32 = 224 -> 11100000 (3 ones + 5 zeros).",
            "Total leading 1s = 24 + 3 = /27 CIDR prefix.",
            "Remaining Host bits (h) = 32 - 27 = 5 bits -> 2^5 = 32 total addresses (30 usable hosts)."
          ]
        }
      },
      {
        title: "Subnet Masks, CIDR & Step-by-Step Subnetting Math",
        analogy: "A Subnet Mask is a stencil laid over a 32-bit IP address: holes (`1`s) reveal the Street/Network ID; covered bits (`0`s) hold the House/Host ID.",
        what: "A Subnet Mask separates the Network ID (leading `1` bits) from the Host ID (trailing `0` bits). Every IPv4 subnet reserves the all-`0` host address as the Network ID and the all-`1` host address as the Directed Broadcast Address.",
        why: "A host computes `(SrcIP & Mask) == (DstIP & Mask)` via bitwise AND before sending any packet: matching Network IDs trigger local ARP; mismatched Network IDs route to the Default Gateway.",
        how: "Fast Block-Size Method: (1) Find the 'interesting octet' where the mask is not 255 or 0. (2) Calculate `Block Size = 256 - MaskOctet` (or `2^(remaining bits in that octet)`). (3) List multiples of Block Size (`0, B, 2B, 3B...`) until you bracket the target IP. (4) Network = lower multiple; Broadcast = next multiple minus 1; Usable = `[Network+1 .. Broadcast-1]`. Note: `/31` point-to-point links (RFC 3021) allow both addresses to be usable with no broadcast!",
        realWorld: "ISPs and point-to-point enterprise router links commonly use `/30` (2 usable IPs) or `/31` (RFC 3021, 2 usable IPs with zero wasted broadcast/network IPs).",
        commonMistakes: "Forgetting that `/24` is NOT a hard wall: a `/22` supernet spans 4 consecutive `/24`s (`10.0.0.0` - `10.0.3.255`, 1022 usable hosts), so `.0.255` and `.1.0` are valid usable host IPs inside a `/22`!",
        workedExample: {
          title: "Subnetting Host 172.16.45.200/26 Without a Calculator",
          steps: [
            "1. /26 = 255.255.255.192 (26 ones = 8+8+8+2). Interesting octet is the 4th octet (192).",
            "2. Block Size = 256 - 192 = 64. Subnets step by 64: .0, .64, .128, .192.",
            "3. Target 200 falls in the .192 block (between 192 and 255).",
            "4. Network ID = 172.16.45.192 | First Usable = .193 | Last Usable = .254 | Broadcast = .255 (62 usable hosts)."
          ]
        },
        table: {
          headers: ["CIDR", "Subnet Mask", "Block Size", "Usable Hosts", "Typical Enterprise Use"],
          rows: [
            ["/22", "255.255.252.0", "4 (3rd oct)", "1,022", "Large campus building / Wi-Fi pool"],
            ["/24", "255.255.255.0", "256", "254", "Standard department VLAN"],
            ["/25", "255.255.255.128", "128", "126", "Medium office or server tier"],
            ["/26", "255.255.255.192", "64", "62", "Small branch / management VLAN"],
            ["/27", "255.255.255.224", "32", "30", "DMZ / infrastructure subnet"],
            ["/28", "255.255.255.240", "16", "14", "Firewall transit / cluster"],
            ["/30", "255.255.255.252", "4", "2", "Point-to-point router WAN link"],
            ["/31", "255.255.255.254", "2", "2 (RFC 3021)", "Modern P2P router link (no bcast)"]
          ]
        }
      },
      {
        title: "VLSM, Supernetting (Route Summarization) & Address Planning",
        analogy: "VLSM is cutting a loaf of bread to exact appetite sizes without wasting crumbs; Supernetting is summarizing streets 100-103 under one postal route.",
        what: "Variable Length Subnet Masking (VLSM) subdivides an address block into unequal subnet sizes matching exact host counts. Supernetting (CIDR aggregation) merges multiple contiguous subnets into one shorter-prefix summary route.",
        why: "Using `/24` for a 2-router WAN link wastes 252 IPs! VLSM maximizes address efficiency, while route summarization shrinks core/BGP routing tables and hides downstream link flaps.",
        how: "VLSM Golden Rule: **Always sort requirements from LARGEST host count to SMALLEST** so every block aligns cleanly on multiples of its block size. For Route Summarization, write the networks in binary and count how many leading bits are identical from left to right.",
        realWorld: "Corporate IP Plan: `10.<Site>.<VLAN>.0/24` (e.g., Site 10 VLAN 30 = `10.10.30.0/24`), summarized to `10.10.0.0/16` at the HQ WAN edge.",
        commonMistakes: "Allocating a `/30` at `.0-.3` first and then trying to put a `/26` at `.4` - invalid! A `/26` can ONLY start at `.0, .64, .128, or .192`.",
        subTopics: [
          {
            name: "Public vs Private & Static vs Dynamic",
            theory: [
              "Public IPs are globally unique addresses assigned by IANA/RIRs and routed across the Internet. Private IPs (RFC 1918: `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) are reused freely inside homes and companies and require NAT to reach the Internet.",
              "Static IP addressing is manually configured on infrastructure that must never change IP (routers, firewalls, servers, printers). Dynamic IP addressing uses DHCP (or SLAAC) to lease temporary IPs automatically to laptops, phones, and workstations."
            ],
            example: "Office servers in VLAN 60 get Static IPs (or DHCP Reservations); employee laptops in VLAN 10/40 get Dynamic DHCP leases."
          },
          {
            name: "Default Gateways & Local vs Remote",
            theory: [
              "Every host needs three core IPv4 settings: its IP address, Subnet Mask, and Default Gateway. When an app sends data to an IP, the OS performs a bitwise AND (`SrcIP & Mask` vs `DstIP & Mask`).",
              "If both produce the same Network ID, the target is on the local LAN (host ARPs directly for the target's MAC). If they differ, the target is remote, so the host ARPs for its Default Gateway's MAC and sends the packet there."
            ],
            example: "If your PC is `192.168.10.75/26` (`.64-.127`), `192.168.10.100` is LOCAL, while `192.168.10.130` is REMOTE and must go through the Default Gateway!"
          },
          {
            name: "VLSM Step-by-Step",
            theory: [
              "Variable Length Subnet Masking (VLSM) divides one parent network into subnets of different sizes tailored to each department or WAN link.",
              "Always allocate largest host counts first (e.g., `/25` -> `/26` -> `/28` -> `/30`). Starting with small `/30`s fragments the address space and breaks power-of-2 alignment."
            ],
            exercise: "Given `10.0.0.0/24`, allocate for 60 users, 25 users, and 2 WAN routers: `/26` (`.0-.63`), `/27` (`.64-.95`), `/30` (`.96-.99`)."
          },
          {
            name: "Supernetting (Summarization)",
            theory: [
              "Supernetting combines multiple contiguous smaller subnets into one shorter-prefix summary route (e.g., combining four `/24`s `172.16.4.0` through `172.16.7.0` into `172.16.4.0/22`).",
              "This shrinks core and Internet BGP routing tables and prevents remote routers from recalculating when a single `/24` flaps."
            ],
            troubleshoot: "Never summarize non-contiguous blocks or subnets split across two different routers, or traffic will blackhole."
          }
        ],
        techDeepDive: [
          { label: "Binary Route Summarization (Supernetting) Method", detail: "To summarize 172.16.4.0/24, 172.16.5.0/24, 172.16.6.0/24, and 172.16.7.0/24: write the 3rd octet in binary: 4=00000100, 5=00000101, 6=00000110, 7=00000111. The first 6 bits of the 3rd octet (000001) match -> 8 + 8 + 6 = /22 -> Summary Route: 172.16.4.0/22!" }
        ],
        workedExample: {
          title: "VLSM Design from 192.168.10.0/24 (100 Users, 45 Phones, 12 Servers, 2-IP WAN)",
          steps: [
            "1. Largest first - 100 Users: Need >= 102 IPs -> /25 (126 usable). Allocate 192.168.10.0/25 (.0 to .127).",
            "2. Next - 45 Phones: Need >= 47 IPs -> /26 (62 usable). Allocate 192.168.10.128/26 (.128 to .191).",
            "3. Next - 12 Servers: Need >= 14 IPs -> /28 (14 usable). Allocate 192.168.10.192/28 (.192 to .207).",
            "4. Smallest - 2-IP WAN Link: Need >= 4 IPs -> /30 (2 usable). Allocate 192.168.10.208/30 (.208 to .211). Remaining .212-.255 stays free for growth!"
          ]
        }
      },
      {
        title: "IPv6 Architecture, Compression, EUI-64, SLAAC & DHCPv6",
        analogy: "IPv6 replaces a 4-digit intercom with 128-bit hexadecimal addresses - enough to assign trillions of unique IPs to every square millimeter of Earth.",
        what: "IPv6 uses 128 bits written as eight 16-bit hex quartets (`2001:0db8:85a3:0000:0000:8a2e:0370:7334`). Key scopes: Global Unicast (`2000::/3`), Unique Local (`fc00::/7`, usually `fd00::/8`), Link-Local (`fe80::/10`), and Multicast (`ff00::/8`).",
        why: "Eliminates IPv4 exhaustion and NAT complexity, simplifies fixed 40-byte router headers (no header checksum at every hop!), and enables zero-server SLAAC autoconfiguration.",
        how: "Compression rules: (1) Omit leading zeros in each quartet (`0db8` -> `db8`, `0000` -> `0`). (2) Replace ONE contiguous run of all-zero quartets with `::` (never use `::` twice!). Every IPv6 interface auto-creates a `fe80::/10` Link-Local address. **SLAAC** listens to ICMPv6 Router Advertisements (RA) for a `/64` prefix and builds a 64-bit Interface ID via **EUI-64** (splitting 48-bit MAC in half, inserting `FFFE` in the middle, and flipping the 7th bit / U/L bit) or RFC 4941 random privacy IDs.",
        realWorld: "Verify IPv6 neighbor discovery on Windows with `Get-NetNeighbor -AddressFamily IPv6` (or `netsh interface ipv6 show neighbors`) and default router with `Get-NetRoute -AddressFamily IPv6`.",
        commonMistakes: "Using `::` twice in one IPv6 address (ambiguous!) or blocking ICMPv6 on firewalls (kills Neighbor Discovery and Path MTU Discovery completely).",
        techDeepDive: [
          { label: "IPv6 Address Types & Special Scopes", detail: "Global Unicast (2000::/3), Unique Local (fc00::/7), Link-Local (fe80::/10), Loopback (::1/128), Unspecified (::/128), All-Nodes Multicast (ff02::1), All-Routers Multicast (ff02::2), and Solicited-Node Multicast (ff02::1:ffxx:xxxx)." },
          { label: "SLAAC vs Stateless DHCPv6 vs Stateful DHCPv6 (M & O Flags)", detail: "Router Advertisements carry M (Managed) and O (Other) flags: M=0,O=0 -> Pure SLAAC + RDNSS; M=0,O=1 -> SLAAC for IP + Stateless DHCPv6 for DNS; M=1 -> Stateful DHCPv6 assigns IPv6 address + options (UDP 546/547)." }
        ],
        workedExample: {
          title: "IPv6 Compression & EUI-64 Derivation from MAC 00:1A:2B:3C:4D:5E",
          steps: [
            "Compression: 2001:0db8:0000:0000:0010:0000:0000:0001 -> drop leading 0s -> 2001:db8:0:0:10:0:0:1 -> compress longest run -> 2001:db8::10:0:0:1.",
            "EUI-64 Step 1 (Split MAC + insert FFFE): 001A:2BFF:FE3C:4D5E.",
            "EUI-64 Step 2 (Flip 7th bit of first byte 0x00 = 00000000 -> 00000010 = 0x02): 021A:2BFF:FE3C:4D5E.",
            "Resulting Link-Local IPv6: fe80::21a:2bff:fe3c:4d5e/64."
          ]
        }
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which of these IPv4 addresses is a valid RFC 1918 Private IP address?",
        options: ["172.32.10.5", "192.169.1.10", "172.18.45.12", "11.0.0.1"],
        correct: 2,
        explainCorrect: "172.18.45.12 falls inside RFC 1918's 172.16.0.0/12 range (172.16.0.0 - 172.31.255.255).",
        explainWrong: "172.32.x.x, 192.169.x.x, and 11.x.x.x are public routable IPv4 ranges.",
        lessonRef: "Binary-to-Decimal Math & IPv4 Special Ranges"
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
        explainCorrect: "/26 has block size 64 (0, 64, 128, 192). 139 falls in 128-191, making .128 Network ID and .191 Broadcast.",
        explainWrong: "Multiples of 64: 128 + 64 - 1 = 191.",
        lessonRef: "Subnet Masks, CIDR & Step-by-Step Subnetting Math"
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
        lessonRef: "IPv6 Architecture, Compression, EUI-64, SLAAC & DHCPv6"
      }
    ]
  },

  {
    id: "s1-m6",
    sectionId: "sec1",
    number: 6,
    title: "Routing Fundamentals",
    level: "Intermediate",
    duration: "50 min",
    summary: "Master Layer 3 routing internals: RIB vs FIB hardware tables, static/default/connected routes, Administrative Distance vs Metrics, Longest Prefix Match decision pipeline, Inter-VLAN routing, and hop-by-hop header rewrites.",
    labId: "routing_lpm",
    keyTerms: [
      { term: "RIB vs FIB", def: "RIB (Routing Information Base) holds control-plane routes; FIB (Forwarding Information Base) programs ASIC TCAM for wire-speed LPM." },
      { term: "Longest Prefix Match", def: "Router ALWAYS forwards via the matching route with the highest prefix length (/26 beats /24 beats /16 beats /0)." },
      { term: "Administrative Distance", def: "Trustworthiness rating (0-255) deciding which protocol installs a prefix into the RIB (Connected=0, Static=1, eBGP=20, OSPF=110)." },
      { term: "Floating Static Route", def: "Backup static route configured with a higher AD (e.g., 200) so it stays hidden until the primary dynamic route fails." }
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
        title: "Routing Tables (RIB/FIB), Next-Hop & Default Routing",
        analogy: "A router is an airport hub dispatcher: it does not memorize every house on Earth, only which next-hop flight (Exit Interface + Next-Hop IP) moves a packet closer to its destination network prefix.",
        what: "Routing is Layer 3 path selection across distinct IP subnets. Routes enter the RIB via Directly Connected interfaces (AD 0), Static Routes (AD 1), or Dynamic Routing Protocols (OSPF/BGP). A Default Route (`0.0.0.0/0` in IPv4, `::/0` in IPv6) matches every IP as the gateway of last resort.",
        why: "Switches cannot route across different subnets or scale globally because MAC addresses have no topological hierarchy. Routers isolate broadcast domains and route across IP prefixes.",
        how: "Every router builds a control-plane RIB and compiles active best paths into a hardware Forwarding Information Base (FIB / CEF) alongside an Adjacency Table (pre-built Layer 2 next-hop MAC headers). For Inter-VLAN routing, engineers use either a Router-on-a-Stick (`Gi0/0.10`, `Gi0/0.20` 802.1Q subinterfaces) or Layer 3 Switch SVIs (`interface Vlan10`) with `ip routing`.",
        realWorld: "Always verify both forward AND return routes! A packet reaching `10.20.4.88` will time out if `10.20.4.88`'s router has no route back to `192.168.10.0/24`.",
        commonMistakes: "Configuring a static route pointing to an Ethernet exit interface (`ip route 10.2.0.0 255.255.0.0 Gi0/1`) without a Next-Hop IP: the router ARPs for every remote destination IP and relies on Proxy ARP (huge ARP table bloat)!",
        theory: [
          "Why routers exist: Switches only forward frames inside a single broadcast domain using flat MAC addresses. As soon as a packet must cross from one subnet (or VLAN) to another, a Layer 3 Router (or Multilayer Switch) is required.",
          "Every router interface belongs to a distinct IP subnet and terminates Layer 2 broadcasts. When a packet arrives, the router strips the incoming L2 Ethernet header, inspects the L3 Destination IP against its Routing Table, decrements TTL by 1, and builds a brand-new L2 Ethernet frame for the outgoing interface."
        ],
        techDeepDive: [
          { label: "Static Route Types & Null0 Loop Prevention", detail: "Next-Hop Static (`ip route net mask next-hop`), Fully-Specified (`exit-if + next-hop`), Floating Static (`AD 200`), Host Route (`/32`), and Discard/Blackhole (`ip route 10.10.0.0 255.255.0.0 Null0` alongside summary ads so unused sub-ranges drop locally instead of looping toward a default route)." },
          { label: "ECMP Per-Flow vs Per-Packet Hashing", detail: "When multiple equal-cost routes exist, routers use Per-Flow 5-tuple hashing so all packets of a TCP stream follow the same link (preventing out-of-order arrivals)." }
        ]
      },
      {
        title: "Longest Prefix Match, Administrative Distance & Tie-Breaking",
        analogy: "If one sign says 'All New York mail -> Truck A' and another says '123 Main St, NY -> Truck B', a letter to 123 Main St ALWAYS takes Truck B because it is the most specific rule.",
        what: "Route installation (Control Plane) and packet forwarding (Data Plane) obey two distinct rules: Administrative Distance & Metric decide *which* routes enter the RIB; Longest Prefix Match (LPM) decides *which* installed route forwards a packet.",
        why: "Keeping LPM independent of AD lets an enterprise install both a broad `/16` summary route and specific `/24` or `/26` exception routes without conflict.",
        how: "Step 1 (RIB Installation): If two sources learn the *exact same prefix and mask* (e.g., `10.20.4.0/24` via Static AD 1 and OSPF AD 110), lower AD wins. Within the same protocol, lower Metric wins (equal metrics install multiple paths for ECMP). Step 2 (Forwarding): Compare packet Dst IP against all installed prefixes; the **longest matching prefix** wins regardless of AD or metric!",
        realWorld: "Floating Static Backup: `ip route 0.0.0.0 0.0.0.0 203.0.113.5 200` stays inactive while BGP (AD 20) or OSPF (AD 110) is healthy, and automatically activates if the primary dynamic route withdraws.",
        commonMistakes: "Assuming a Static Route (`10.20.0.0/16`, AD 1) overrides an OSPF route (`10.20.4.0/24`, AD 110). Because `/24 > /16`, LPM forwards `10.20.4.50` via OSPF!",
        workedExample: {
          title: "Evaluating Router Forwarding Decision for Destination 10.20.4.88",
          steps: [
            "RIB contains: 0.0.0.0/0 (Static), 10.20.0.0/16 (OSPF), 10.20.4.0/24 (OSPF), 10.20.4.64/26 (Static).",
            "10.20.4.88 matches all 4 prefixes in binary (first 0, 16, 24, and 26 bits match).",
            "Longest Prefix Match compares prefix lengths: /26 > /24 > /16 > /0.",
            "Winner: 10.20.4.64/26! Router decrements TTL (64->63), updates IPv4 checksum, and encapsulates into L2 frame for that next-hop."
          ]
        },
        cliTitle: "Inspecting RIB & CEF/FIB Tables (Cisco IOS)",
        cliExample: "R1# show ip route\nC    192.168.10.0/24 is directly connected, GigabitEthernet0/0\nO    10.20.0.0/16 [110/20] via 172.16.0.2, Gi0/1\nO    10.20.4.0/24 [110/10] via 172.16.0.6, Gi0/2\nS    10.20.4.64/26 [1/0] via 172.16.0.10\nS*   0.0.0.0/0 [1/0] via 203.0.113.1\n\nR1# show ip cef 10.20.4.88\n10.20.4.64/26\n  nexthop 172.16.0.10 GigabitEthernet0/3"
      },
      {
        title: "Multi-Hop Packet Mechanics & Recursive Lookup",
        analogy: "At every airport layover, your boarding pass (L2 MAC) is reprinted for the next plane, while your passport and final city (L3 IP) stay untouched.",
        what: "At each router hop, the L2 frame is stripped, L3 IPv4 TTL is decremented by 1 (or IPv6 Hop Limit), the IPv4 header checksum is recalculated, and a brand-new L2 frame is built using the outgoing interface's MAC and next-hop router's MAC.",
        why: "Decrementing TTL prevents infinite forwarding loops if two routers accidentally point at each other (`R1 -> R2 -> R1`): when TTL reaches 0, the router drops the packet and returns `ICMP Type 11 Code 0 (Time Exceeded)` - which is literally how `traceroute` works!",
        how: "If a routing entry points to a non-directly-connected Next-Hop IP (common in iBGP), the router performs a **recursive lookup** in its RIB to find the directly connected exit interface for that next-hop IP.",
        realWorld: "In IPv6, routers do NOT have a header checksum (relying on L2 FCS and L4 pseudo-header checksum), making L3 forwarding hardware simpler.",
        commonMistakes: "Filtering ICMP Time Exceeded on internal routers and wondering why `traceroute` only prints `* * *`."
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
        explainCorrect: "0.0.0.0/0 matches all IPv4 addresses with prefix length 0, acting as the gateway of last resort when no longer prefix matches.",
        explainWrong: "Firewalls block traffic; DHCP assigns IPs; STP prevents L2 loops.",
        lessonRef: "Routing Tables (RIB/FIB), Next-Hop & Default Routing"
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
        explainWrong: "AD does not compare /16 against /24 - they are two distinct prefixes installed simultaneously.",
        lessonRef: "Longest Prefix Match, Administrative Distance & Tie-Breaking"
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
        lessonRef: "Multi-Hop Packet Mechanics & Recursive Lookup"
      }
    ]
  },

  {
    id: "s1-m7",
    sectionId: "sec1",
    number: 7,
    title: "Dynamic Routing Protocols",
    level: "Advanced",
    duration: "60 min",
    summary: "Master dynamic routing theory and internals: Distance-Vector (RIP/EIGRP) vs Link-State (OSPF/IS-IS) vs Path-Vector (BGP), OSPF 7 neighbor states & LSAs, Dijkstra SPF math, EIGRP DUAL, and BGP best-path tie-breakers.",
    labId: "ospf_bgp",
    keyTerms: [
      { term: "IGP vs EGP", def: "Interior Gateway Protocols (OSPF, EIGRP, IS-IS) route inside one AS; BGP (EGP) routes between Autonomous Systems." },
      { term: "Link-State LSDB", def: "Every OSPF/IS-IS router in an area holds an identical topology database of LSAs and runs Dijkstra SPF." },
      { term: "Split Horizon", def: "Distance-vector loop rule: never advertise a route back out the same interface you learned it on." },
      { term: "BGP Path Attributes", def: "Policy knobs (Weight, Local_Pref, AS_PATH, MED) governing inter-AS route selection over TCP 179." }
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
        title: "Routing Protocol Families: Distance-Vector vs Link-State vs Path-Vector",
        analogy: "Distance-Vector is asking a neighbor 'How far is downtown?'; Link-State gives every driver the exact same city road map; Path-Vector is airlines negotiating business routes between countries.",
        what: "Dynamic protocols automate route discovery and failover. IGPs (RIPv2, EIGRP, OSPF, IS-IS) operate inside one Autonomous System; BGP-4 (EGP) operates between Autonomous Systems.",
        why: "Static routes do not adapt when a fiber link drops. Dynamic protocols recompute loop-free paths automatically.",
        how: "Distance-Vector protocols (RIP) send periodic full/partial routing tables to neighbors ('routing by rumor') and prevent loops using Split Horizon, Route Poisoning (metric 16 = unreachable), and Holddown timers. Link-State protocols (OSPF, IS-IS) flood raw link topology (LSAs/LSPs) so every router builds an identical map and computes its own loop-free tree.",
        realWorld: "RIPv2 (max 15 hops, slow 30s updates) is obsolete; modern enterprises use OSPF or EIGRP internally and BGP at WAN/ISP/Cloud edges.",
        commonMistakes: "Assuming EIGRP is proprietary: Cisco opened core EIGRP as informational RFC 7868, though multi-vendor shops still standardize on OSPF.",
        subTopics: [
          {
            name: "RIP (RIPv2)",
            theory: [
              "Purpose: Legacy Distance-Vector IGP (UDP port 520) designed for small networks.",
              "How it works: Routers broadcast/multicast (`224.0.0.9`) their full routing table every 30 seconds and pick paths strictly by Hop Count (maximum 15 hops; 16 = unreachable).",
              "Pros & Cons: Very simple to configure, but slow convergence, blind to link bandwidth (treats 10 Mbps and 100 Gbps equally as 1 hop), and limited to 15 hops."
            ],
            example: "Rarely used in modern production; replaced by OSPF/EIGRP."
          },
          {
            name: "OSPF",
            theory: [
              "Purpose: Open-standard Link-State IGP (IP Protocol 89) used across multi-vendor enterprise campuses and Data Center underlays.",
              "How it works: Routers form adjacencies via Hello packets, flood Link-State Advertisements (LSAs) into a shared Area Link-State Database (LSDB), and run Dijkstra's Shortest Path First (SPF) algorithm using Bandwidth Cost.",
              "Pros & Cons: Fast sub-second convergence, open standard (works across Cisco, Juniper, Arista, Palo Alto), scales via Areas anchored to Area 0; higher CPU/memory and design complexity than RIP."
            ],
            example: "Enterprise campus with 30 buildings partitioned into Area 0 (Core) + Area 10/20 (Building blocks)."
          },
          {
            name: "EIGRP",
            theory: [
              "Purpose: Advanced Distance-Vector ('Hybrid') IGP (IP Protocol 88) originally built by Cisco (RFC 7868).",
              "How it works: Exchanges incremental updates (`224.0.0.10`) using the DUAL algorithm, computing composite metrics from Bandwidth + Delay and keeping pre-verified Feasible Successor backup routes ready.",
              "Pros & Cons: Fastest instantaneous failover when a Feasible Successor exists, supports unequal-cost load balancing (`variance`), simple area-less setup; limited support on non-Cisco firewalls/vendors."
            ],
            example: "Cisco-standardized enterprise campus and branch WANs."
          },
          {
            name: "IS-IS",
            theory: [
              "Purpose: Carrier-grade Link-State IGP (RFC 1195) heavily favored by Tier-1 ISPs and hyperscale cloud backbones.",
              "How it works: Runs directly over Layer 2 frames (CLNS) without needing IP addresses to build adjacencies, flooding LSPs across Level 1 (area) and Level 2 (backbone) routers.",
              "Pros & Cons: Extremely scalable, natively carries IPv4 and IPv6 in one database, and isolated from IP-layer attacks; steeper learning curve (uses NSAP/NET addresses)."
            ],
            example: "Global telecom MPLS backbones and 5G carrier cores."
          },
          {
            name: "BGP (BGP-4)",
            theory: [
              "Purpose: Path-Vector Exterior Gateway Protocol (TCP port 179) connecting Autonomous Systems across the global Internet, IXPs, MPLS VPNs, and Cloud Direct Connect.",
              "How it works: Peers exchange prefix reachability (NLRI) and Path Attributes (`AS_PATH`, `Local_Pref`, `MED`). Loops are stopped when a router sees its own ASN in `AS_PATH`.",
              "Pros & Cons: Scales to 950,000+ prefixes with granular business policy control; slower default convergence unless paired with BFD and tuned timers."
            ],
            example: "Dual-homed enterprise edge running eBGP to two ISPs using Local Preference for outbound steering."
          }
        ],
        techDeepDive: [
          { label: "RIP Count-to-Infinity & Loop Prevention", detail: "Distance-vector routers can bounce a failed route between each other up to metric 16 ('Count-to-Infinity'). Mitigated by Split Horizon, Route Poisoning (metric 16), Poison Reverse, Holddown timers, and Triggered Updates." }
        ],
        table: {
          headers: ["Protocol", "Algorithm / Transport", "Metric", "AD", "Primary Real-World Usage"],
          rows: [
            ["RIPv2", "Bellman-Ford (UDP 520)", "Hop count (max 15)", "120", "Legacy/lab only"],
            ["EIGRP", "DUAL (IP Proto 88)", "Bandwidth + Delay", "90 / 170", "Cisco-centric enterprise campus/WAN"],
            ["OSPF", "Dijkstra SPF (IP 89)", "Cost (RefBW / LinkBW)", "110", "Multi-vendor Enterprise, DC underlay"],
            ["IS-IS", "Dijkstra SPF (L2 CLNS)", "Wide Metric (Cost)", "115", "ISP backbones & hyperscale telcos"],
            ["BGP-4", "Path-Vector (TCP 179)", "Policy Attributes", "20 (e) / 200 (i)", "Global Internet, IXPs, MPLS, Cloud"]
          ]
        }
      },
      {
        title: "OSPF Internals: Adjacency States, Areas, DR/BDR & SPF Cost",
        analogy: "OSPF Area 0 is the central highway loop that every regional neighborhood area must connect to, ensuring traffic never loops between neighborhoods.",
        what: "OSPF (Open Shortest Path First, RFC 2328 for OSPFv2 / RFC 5340 for OSPFv3 IPv6) is a hierarchical Link-State IGP using multicast `224.0.0.5` (AllSPFRouters) and `224.0.0.6` (AllDRouters).",
        why: "On a shared Ethernet segment with 10 routers, N*(N-1)/2 = 45 full mesh adjacencies would flood duplicate LSAs; electing a Designated Router (DR) and Backup DR (BDR) cuts adjacencies to N-1.",
        how: "Adjacency State Machine: **Down -> Init** (Hello seen) -> **2-Way** (Router ID seen in peer's Hello; DR/BDR elected here) -> **ExStart** (Master/Slave DBD sync) -> **Exchange** (Database Descriptions exchanged) -> **Loading** (LSR/LSU missing LSAs requested) -> **Full** (identical LSDB). Key LSAs: Type 1 (Router), Type 2 (Network from DR), Type 3 (Summary from ABR), Type 5 (External from ASBR).",
        realWorld: "For OSPF neighbors to reach `FULL`, 5 parameters MUST match: Area ID, Hello/Dead timers (default 10s/40s on broadcast), Subnet Mask, Authentication, and Stub flag.",
        commonMistakes: "Leaving OSPF Reference Bandwidth at 100 Mbps! `Cost = 100 / 1000 = 0.1 -> rounds to 1`, making 1G, 10G, and 100G links tie at Cost 1. Always set `auto-cost reference-bandwidth 100000` (100 Gbps)!",
        techDeepDive: [
          { label: "OSPF 5 Packet Types & DR/BDR Election", detail: "Packets: (1) Hello (discovery/keepalive), (2) DBD (LSDB summary), (3) LSR (request missing LSA), (4) LSU (send full LSAs), (5) LSAck (reliable confirm). DR/BDR election uses highest Priority (default 1, 0=never) then highest Router ID; non-preemptive." }
        ],
        workedExample: {
          title: "OSPF Cost Calculation with Reference Bandwidth = 100,000 Mbps",
          steps: [
            "Formula: Cost = Reference Bandwidth / Interface Bandwidth (minimum 1).",
            "Path A (two 10 Gbps links): Each 10G link = 100,000 / 10,000 = Cost 10. Total Path A = 10 + 10 = 20.",
            "Path B (two 1 Gbps links): Each 1G link = 100,000 / 1,000 = Cost 100. Total Path B = 100 + 100 = 200.",
            "Dijkstra SPF selects Path A (Cost 20 < Cost 200). If link A fails, SPF recomputes Path B."
          ]
        }
      },
      {
        title: "EIGRP DUAL & IS-IS Architecture",
        analogy: "EIGRP's Feasible Successor is keeping a pre-verified detour map in your glovebox so you turn immediately without recalculating GPS if a road closes.",
        what: "EIGRP uses the Diffusing Update Algorithm (DUAL) to guarantee loop-free paths and pre-compute backup routes (Feasible Successors) that satisfy the **Feasibility Condition**: `Reported Distance (RD) < Feasible Distance (FD)`.",
        why: "If a primary link fails and a Feasible Successor exists, EIGRP switches over in milliseconds without querying neighbors.",
        how: "IS-IS (Intermediate System to Intermediate System) is a Link-State protocol like OSPF, but encapsulates directly inside Layer 2 frames (CLNS) rather than IP! That makes IS-IS inherently protocol-agnostic (carrying IPv4 and IPv6 in one multi-topology database) and immune to IP-layer attacks, which is why Tier-1 ISPs favor it.",
        realWorld: "IS-IS uses Level 1 (intra-area) and Level 2 (backbone) routers; unlike OSPF's Area 0 hub, IS-IS L2 routers form a continuous backbone chain.",
        commonMistakes: "Triggering EIGRP 'Stuck in Active (SIA)' faults when missing query boundaries (use stub/summarization on branch routers)."
      },
      {
        title: "BGP-4 Path-Vector Mechanics & Best-Path Selection",
        analogy: "BGP is international airline diplomacy: you don't just pick the shortest runway - you obey business contracts, preferred partners (Local Pref), and avoid loops by checking every country stamped on the ticket (AS_PATH).",
        what: "BGP-4 runs over **TCP port 179** between explicit peers (`neighbor <IP> remote-as <ASN>`). **eBGP** peers between different ASNs (default TTL=1, prepends ASN to `AS_PATH`, changes Next-Hop); **iBGP** peers inside the same ASN (requires full mesh or Route Reflectors because iBGP never re-advertises iBGP-learned routes to other iBGP peers!).",
        why: "The global Internet has 950,000+ IPv4 prefixes; policy-driven path attributes let networks control outbound/inbound traffic economics cleanly.",
        how: "BGP Best-Path Tie-Break Pipeline (stops at first difference): (1) Highest **Weight** (local router only), (2) Highest **Local Preference** (AS-wide outbound preference, default 100), (3) Locally originated, (4) Shortest **AS_PATH**, (5) Lowest Origin (IGP < EGP < Incomplete), (6) Lowest **MED** (hint to neighbor AS for inbound), (7) eBGP over iBGP, (8) Lowest IGP cost to Next-Hop, (9) Lowest BGP Router ID.",
        realWorld: "Loop prevention: eBGP drops any prefix whose `AS_PATH` already contains its own ASN. iBGP prevents loops via its split-horizon rule (never forward iBGP->iBGP).",
        commonMistakes: "Forgetting `next-hop-self` on iBGP edge routers: internal routers receive eBGP routes whose Next-Hop is still the external ISP IP (unreachable in IGP), leaving routes stuck unused in the BGP table!",
        techDeepDive: [
          { label: "BGP 4 Message Types", detail: "OPEN (negotiates ASN, Hold Time, BGP Identifier, capabilities), UPDATE (advertises NLRI prefixes + Path Attributes or withdraws unreachable routes), KEEPALIVE (60s heartbeat / 180s hold default), NOTIFICATION (error code + closes TCP 179 session)." }
        ],
        cliTitle: "Inspecting OSPF Neighbors & BGP Best-Path Selection",
        cliExample: "R1# show ip ospf neighbor\nNeighbor ID     Pri   State           Dead Time   Address         Interface\n2.2.2.2           1   FULL/DR         00:00:34    172.16.0.2      Gi0/1\n\nEDGE-R1# show ip bgp 198.51.100.0/24\n  Path #1: AS_PATH [3356 15169], LocalPref 100 (Transit ISP)\n  Path #2: AS_PATH [15169], LocalPref 150, best (Direct IXP Peering)"
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which routing protocol powers routing between Autonomous Systems on the global Internet?",
        options: ["RIP", "OSPF", "BGP", "EIGRP"],
        correct: 2,
        explainCorrect: "BGP-4 (Border Gateway Protocol) is the Exterior Gateway Protocol interconnecting Autonomous Systems across the Internet.",
        explainWrong: "RIP, OSPF, and EIGRP are Interior Gateway Protocols (IGPs) used inside an organization.",
        lessonRef: "Routing Protocol Families: Distance-Vector vs Link-State vs Path-Vector"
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
        explainCorrect: "Because Cost = Reference_BW / Interface_BW (min 1), 100/1000 rounds to 1, making 1G and 40G tie unless reference bandwidth is raised.",
        explainWrong: "Adjacencies still form, but path selection becomes suboptimal.",
        lessonRef: "OSPF Internals: Adjacency States, Areas, DR/BDR & SPF Cost"
      },
      {
        level: "Advanced",
        question: "Why does iBGP require either a full mesh of iBGP peers or Route Reflectors inside an Autonomous System?",
        options: [
          "iBGP uses UDP instead of TCP",
          "iBGP loop prevention forbids a router from re-advertising routes learned from one iBGP peer to another iBGP peer",
          "iBGP ignores AS_PATH",
          "iBGP cannot carry IPv4 prefixes"
        ],
        correct: 1,
        explainCorrect: "Because AS_PATH does not change inside the same AS, iBGP enforces a split-horizon rule forbidding iBGP->iBGP advertisement unless configured as a Route Reflector or Confederation.",
        explainWrong: "Both eBGP and iBGP use TCP port 179.",
        lessonRef: "BGP-4 Path-Vector Mechanics & Best-Path Selection"
      }
    ]
  },

  {
    id: "s1-m8",
    sectionId: "sec1",
    number: 8,
    title: "TCP, UDP & Transport Layer",
    level: "Intermediate",
    duration: "55 min",
    summary: "Master Layer 4 transport internals: socket multiplexing, clickable 20-byte TCP header, 3-way handshake & 4-way teardown math, sliding window flow control, Congestion Control (Slow Start/AIMD/Fast Retransmit), UDP, and QUIC.",
    labId: "tcp_handshake",
    keyTerms: [
      { term: "Port Ranges", def: "Well-Known (0-1023), Registered (1024-49151), Dynamic/Ephemeral (49152-65535)." },
      { term: "Cumulative ACK", def: "TCP Ack=N confirms all bytes up to N-1 arrived in order and requests byte N next." },
      { term: "RWND vs CWND", def: "Sender in-flight limit = min(RWND, CWND): Flow Control protects receiver RAM; Congestion Control protects network links." },
      { term: "QUIC (HTTP/3)", def: "Encrypted UDP-based transport (port 443) eliminating TCP head-of-line blocking across multiplexed streams." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 185" class="sim-svg">
        <text x="200" y="24" text-anchor="middle" fill="#22d3ee" font-size="13" font-weight="800">TCP (Reliable, Connection-Oriented)</text>
        <rect x="25" y="40" width="350" height="125" rx="8" fill="rgba(6,182,212,0.1)" stroke="#06b6d4"/>
        <text x="45" y="64" fill="currentColor" font-size="11.5" font-weight="700">Header: 20 Bytes (min) | Stateful</text>
        <text x="45" y="86" fill="#94a3b8" font-size="11">- 3-Way Handshake (SYN / SYN-ACK / ACK)</text>
        <text x="45" y="106" fill="#94a3b8" font-size="11">- Sequence + ACK numbers guarantee order</text>
        <text x="45" y="126" fill="#94a3b8" font-size="11">- Retransmits lost segments + Flow/Congestion Ctrl</text>
        <text x="45" y="148" fill="#22d3ee" font-size="11" font-weight="700">Apps: HTTPS, SSH, SMTP, Database, File Transfer</text>

        <text x="615" y="24" text-anchor="middle" fill="#c084fc" font-size="13" font-weight="800">UDP (Fast, Connectionless Datagram)</text>
        <rect x="440" y="40" width="355" height="125" rx="8" fill="rgba(168,85,247,0.1)" stroke="#a855f7"/>
        <text x="460" y="64" fill="currentColor" font-size="11.5" font-weight="700">Header: 8 Bytes ONLY | Stateless</text>
        <text x="460" y="86" fill="#94a3b8" font-size="11">- Zero handshake delay (0-RTT send immediately)</text>
        <text x="460" y="106" fill="#94a3b8" font-size="11">- No retransmissions or head-of-line blocking</text>
        <text x="460" y="126" fill="#94a3b8" font-size="11">- Supports Broadcast &amp; Multicast</text>
        <text x="460" y="148" fill="#c084fc" font-size="11" font-weight="700">Apps: DNS, DHCP, VoIP, Gaming, NTP, QUIC/HTTP3</text>
      </svg>
    `,
    concepts: [
      {
        title: "Ports, Sockets & Transport Multiplexing",
        analogy: "IP is the apartment building street address; Ports are individual apartment doors (Suite 443 = Web, Suite 22 = SSH). A Socket is the exact Building+Door endpoint.",
        what: "IANA divides 16-bit ports (0-65535) into Well-Known (0-1023), Registered (1024-49151), and Dynamic/Ephemeral (49152-65535). Sockets bind `(Protocol, LocalIP, LocalPort)` to an OS process.",
        why: "Enables a single server IP to host multiple services simultaneously and lets one client open hundreds of concurrent browser tabs.",
        how: "A server calls `bind()` + `listen()` on a fixed well-known port (`:443`). A client asks the OS kernel for an unused ephemeral source port (e.g. `54321`) and sends to `:443`. Stateless firewalls/ACLs must permit return traffic back to the client's ephemeral port range!",
        realWorld: "Inspect listening daemons and active 5-tuples on Windows using `netstat -ano` or PowerShell `Get-NetTCPConnection`.",
        commonMistakes: "Allowing outbound TCP 443 on a stateless NACL while forgetting to allow inbound ephemeral ports `1024-65535` for the server's return packets!"
      },
      {
        title: "TCP Header Anatomy, 3-Way Handshake & 4-Way Teardown",
        analogy: "A 3-way handshake is a two-way radio check: 'Can you hear me? (SYN)' -> 'Yes I hear you, can you hear me? (SYN-ACK)' -> 'Loud and clear! (ACK)'.",
        what: "TCP (RFC 9293) is a reliable, byte-oriented, full-duplex transport protocol. Every segment carries a 20-byte minimum header tracking byte-level Sequence and Acknowledgment numbers.",
        why: "IP delivers packets best-effort (packets can drop, duplicate, or arrive out of order). TCP establishes synchronized Initial Sequence Numbers (ISNs) and tears down both halves cleanly.",
        how: "Setup: Client sends `SYN (Seq=X)` -> Server allocates state and replies `SYN+ACK (Seq=Y, Ack=X+1)` -> Client replies `ACK (Seq=X+1, Ack=Y+1)` (SYN consumes 1 virtual sequence number). Teardown: Since TCP is full-duplex, each direction closes independently (`FIN->ACK`, `FIN->ACK`). Active closer waits in `TIME_WAIT` (2x MSL ~60-120s) so stray delayed packets from the old socket don't corrupt a new connection.",
        realWorld: "SYN Flood DDoS attacks exhaust server half-open `SYN_RCVD` queues; OS kernels defend with **SYN Cookies**, encoding connection state cryptographically into the ISN without allocating RAM until the final ACK arrives!",
        commonMistakes: "Confusing TCP `FIN` (graceful close) with `RST` (abrupt abort, e.g., connecting to a closed port or a firewall killing a session).",
        techDeepDive: [
          { label: "Full TCP Connection State Machine", detail: "Setup: CLOSED -> LISTEN -> SYN_SENT / SYN_RCVD -> ESTABLISHED. Active Close: FIN_WAIT_1 -> FIN_WAIT_2 -> TIME_WAIT (2x MSL) -> CLOSED. Passive Close: CLOSE_WAIT -> LAST_ACK -> CLOSED." },
          { label: "Nagle's Algorithm, Delayed ACK & Keepalives", detail: "Nagle buffers tiny writes until an ACK returns; combined with Delayed ACK (40-200ms) it can add artificial lag unless apps set `TCP_NODELAY`. TCP Keepalives probe idle sockets to detect dead peers." }
        ],
        headerFields: [
          { name: "Src / Dst Port", size: "16b + 16b", detail: "Identifies sending and receiving application sockets (e.g., 51842 -> 443)." },
          { name: "Sequence Number", size: "32 bits", detail: "Byte offset of the first payload byte in this segment (or random ISN when SYN=1)." },
          { name: "Ack Number", size: "32 bits", detail: "Next sequence byte expected by the receiver (cumulative confirmation of all prior bytes)." },
          { name: "Flags (SYN/ACK/FIN/RST/PSH)", size: "6-9 bits", detail: "Control bits: SYN (sync), ACK (ack valid), FIN (graceful close), RST (abort), PSH (flush to app)." },
          { name: "Window Size", size: "16 bits", detail: "Advertised Receive Window (RWND) in bytes, scaled by Window Scale option (up to 1 GB)." },
          { name: "Options (MSS/WScale/SACK)", size: "0-40 Bytes", detail: "Negotiated in SYN: MSS (1460B), Window Scale shift factor, and Selective ACK (SACK)." }
        ],
        workedExample: {
          title: "Byte-Level TCP Sequence & Acknowledgment Math",
          steps: [
            "1. Handshake: Client ISN=1000 (SYN) -> Server ISN=5000, Ack=1001 (SYN-ACK) -> Client Ack=5001 (ACK).",
            "2. Client sends 500-byte HTTP GET: Seq=1001, Len=500 (covers bytes 1001..1500).",
            "3. Server acknowledges receipt: Ack = 1001 + 500 = 1501 (next byte expected).",
            "4. Server sends 1,460-byte HTTP response: Seq=5001, Len=1460 -> Client replies Ack = 5001 + 1460 = 6461."
          ]
        }
      },
      {
        title: "Flow Control (RWND), Congestion Control (CWND) & Retransmissions",
        analogy: "Flow Control is a reader saying 'slow down, my notebook is full' (RWND); Congestion Control is slowing down because the highway itself is jammed (CWND).",
        what: "TCP limits unacknowledged bytes in flight to `min(RWND, CWND)`. RWND protects the receiver's socket buffer; CWND probes network path capacity dynamically.",
        why: "Without Flow Control, fast servers overwhelm slow clients; without Congestion Control, competing flows trigger congestion collapse across shared ISP routers.",
        how: "**Slow Start** starts CWND small (e.g. 10 MSS) and doubles it every RTT until hitting `ssthresh` or packet loss, then **Congestion Avoidance** (CUBIC/AIMD) probes gently. If 1 segment drops while later segments arrive, the receiver sends **3 Duplicate ACKs**, triggering **Fast Retransmit** immediately without waiting for a slow Retransmission Timeout (RTO)! **SACK (Selective ACK)** tells the sender exact gaps so only missing segments retransmit.",
        realWorld: "High-speed WANs (10G, 100ms RTT) MUST enable **TCP Window Scaling (RFC 7323)**; without it, 16-bit RWND caps at 65,535 bytes (~5.2 Mbps max!).",
        commonMistakes: "Blaming 'slow server' when `tcpdump` shows `Win=0` (Zero Window) from the client - the receiver app is frozen and unable to drain its OS socket buffer!",
        theory: [
          "How Windowing Works: Instead of sending 1 segment and waiting 50 ms for 1 ACK (Stop-and-Wait), TCP lets the sender stream an entire 'window' of bytes continuously while ACKs return in a pipeline.",
          "Whenever packet loss occurs, TCP treats it as a network congestion signal: Fast Retransmit resends the missing segment immediately after 3 Duplicate ACKs, and Congestion Avoidance halves `cwnd` so routers can drain their queues."
        ],
        cliTitle: "Inspecting Live TCP Connections & Window Auto-Tuning on Windows",
        cliExample: "PS C:\\> Get-NetTCPConnection -State Established | Select-Object LocalAddress,LocalPort,RemoteAddress,RemotePort,OwningProcess\nLocalAddress  LocalPort  RemoteAddress   RemotePort  OwningProcess\n------------  ---------  -------------   ----------  -------------\n10.0.1.20     51842      93.184.216.34   443         8412\n\nC:\\> netsh interface tcp show global\nReceive Window Auto-Tuning Level : normal"
      },
      {
        title: "UDP Datagrams & Modern QUIC (HTTP/3)",
        analogy: "UDP is tossing numbered postcards into the mailbox with zero phone call setup - ultra-fast and light, leaving reliability up to the app if needed.",
        what: "UDP (RFC 768) wraps payloads in a tiny 8-byte header (Src Port, Dst Port, Length, Checksum) with zero connection state, zero handshake, and zero retransmissions.",
        why: "DNS queries, DHCP, NTP, and real-time VoIP/gaming cannot afford 1-3 RTT handshakes or stalling fresh audio while waiting for an old lost packet to retransmit.",
        how: "**QUIC (RFC 9000)** runs atop UDP port 443 and builds TLS 1.3 + multiplexed independent streams into user space. If Packet #2 drops in HTTP/3, only Stream A waits while Streams B and C deliver immediately (solving TCP's Head-of-Line blocking!).",
        realWorld: "Modern browsers automatically upgrade eligible HTTPS sites to HTTP/3 (QUIC) via the `Alt-Svc: h3=\":443\"` header.",
        commonMistakes: "Blocking ALL UDP/443 on corporate firewalls and forcing browsers to fall back or stall before switching to TCP/443."
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Why do VoIP calls and fast-paced online games typically prefer UDP over TCP?",
        options: [
          "UDP encrypts audio automatically",
          "UDP avoids handshake latency and head-of-line retransmission stalls, where stale late audio packets are worse than dropping a frame",
          "UDP guarantees 0% packet loss",
          "TCP cannot carry audio data"
        ],
        correct: 1,
        explainCorrect: "In real-time media, waiting to retransmit a lost 20ms voice packet delays all subsequent audio; UDP delivers fresh packets immediately.",
        explainWrong: "UDP does not encrypt or guarantee delivery.",
        lessonRef: "UDP Datagrams & Modern QUIC (HTTP/3)"
      },
      {
        level: "Intermediate",
        question: "During a TCP 3-way handshake, the client sends `SYN` with `Seq = 2000`. What `Ack` number does the server return in its `SYN-ACK`?",
        options: ["2000", "2001", "1999", "0"],
        correct: 1,
        explainCorrect: "The SYN flag consumes 1 virtual sequence number, so the server replies with Ack = 2000 + 1 = 2001.",
        explainWrong: "SYN increments the expected next sequence number by 1.",
        lessonRef: "TCP Header Anatomy, 3-Way Handshake & 4-Way Teardown"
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
        explainCorrect: "Max throughput ~ Window / RTT = 65,535 bytes * 8 / 0.1s ~ 5.24 Mbps! High-BDP links require TCP Window Scaling (RFC 7323) to allow megabyte-scale windows in flight.",
        explainWrong: "0% loss rules out congestion drops; DNS/ARP only affect connection start.",
        lessonRef: "Flow Control (RWND), Congestion Control (CWND) & Retransmissions"
      }
    ]
  }
);
