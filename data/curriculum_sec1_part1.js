/* ==========================================================================
   Section 1 (Part 1): Modules 1 - 4 (Full Technical Theory Edition)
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
    duration: "40 min",
    summary: "Master the foundations of computer networking: packet switching vs circuit switching, network scopes (PAN, LAN, WLAN, MAN, WAN), client-server vs peer-to-peer architectures, physical/logical topologies, and core forwarding devices.",
    labId: "enterprise_arch",
    keyTerms: [
      { term: "Packet Switching", def: "Breaking data into discrete packets that share links dynamically via statistical multiplexing (used by IP/Ethernet)." },
      { term: "LAN vs WAN", def: "LAN is a high-speed private local network (100 Mbps - 100 Gbps); WAN spans cities/continents over carrier circuits." },
      { term: "Full Mesh Formula", def: "N*(N-1)/2 dedicated links needed to directly connect N nodes in a full mesh." },
      { term: "Control vs Data Plane", def: "Control Plane computes paths (OSPF/BGP/STP); Data Plane forwards packets at line rate in hardware." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 220" class="sim-svg">
        <rect x="14" y="16" width="180" height="188" rx="12" fill="rgba(59,130,246,0.1)" stroke="#3b82f6"/>
        <text x="104" y="38" text-anchor="middle" fill="#60a5fa" font-size="12" font-weight="700">PAN / Home LAN</text>
        <text x="104" y="65" text-anchor="middle" fill="currentColor" font-size="11">Laptop + Phone (Wi-Fi)</text>
        <text x="104" y="95" text-anchor="middle" fill="#94a3b8" font-size="11">v 802.11ax / Cat6</text>
        <text x="104" y="125" text-anchor="middle" fill="currentColor" font-size="11">Home Router / AP</text>
        <text x="104" y="155" text-anchor="middle" fill="#94a3b8" font-size="10.5">192.168.1.0/24</text>

        <rect x="218" y="16" width="185" height="188" rx="12" fill="rgba(6,182,212,0.1)" stroke="#06b6d4"/>
        <text x="310" y="38" text-anchor="middle" fill="#22d3ee" font-size="12" font-weight="700">Office Campus LAN</text>
        <text x="310" y="65" text-anchor="middle" fill="currentColor" font-size="11">Star Topology Switches</text>
        <text x="310" y="95" text-anchor="middle" fill="#94a3b8" font-size="11">v 1G/10G Fiber Uplinks</text>
        <text x="310" y="125" text-anchor="middle" fill="currentColor" font-size="11">Core Router + Firewall</text>
        <text x="310" y="155" text-anchor="middle" fill="#94a3b8" font-size="10.5">VLANs 10, 20, 30</text>

        <rect x="426" y="16" width="180" height="188" rx="12" fill="rgba(168,85,247,0.1)" stroke="#a855f7"/>
        <text x="516" y="38" text-anchor="middle" fill="#c084fc" font-size="12" font-weight="700">MAN / WAN Backbone</text>
        <text x="516" y="65" text-anchor="middle" fill="currentColor" font-size="11">Metro Fiber &amp; MPLS</text>
        <text x="516" y="95" text-anchor="middle" fill="#94a3b8" font-size="11">v BGP Peering / Subsea</text>
        <text x="516" y="125" text-anchor="middle" fill="currentColor" font-size="11">Tier-1 ISP Circuits</text>
        <text x="516" y="155" text-anchor="middle" fill="#94a3b8" font-size="10.5">City-to-Continent Span</text>

        <rect x="628" y="16" width="178" height="188" rx="12" fill="rgba(16,185,129,0.1)" stroke="#10b981"/>
        <text x="717" y="38" text-anchor="middle" fill="#34d399" font-size="12" font-weight="700">Data Center Fabric</text>
        <text x="717" y="65" text-anchor="middle" fill="currentColor" font-size="11">Spine-Leaf (Full Mesh)</text>
        <text x="717" y="95" text-anchor="middle" fill="#94a3b8" font-size="11">v 100G/400G East-West</text>
        <text x="717" y="125" text-anchor="middle" fill="currentColor" font-size="11">App + DB Clusters</text>
        <text x="717" y="155" text-anchor="middle" fill="#94a3b8" font-size="10.5">99.999% Redundancy</text>

        <path d="M194 110h24M403 110h23M606 110h22" stroke="#22d3ee" stroke-width="2.5"/>
      </svg>
    `,
    concepts: [
      {
        title: "Packet Switching, Evolution & Why Networks Exist",
        analogy: "Circuit switching is reserving an entire private highway lane from New York to Chicago even when no car is driving on it. Packet switching is normal public highways where thousands of cars (packets) share the road simultaneously.",
        what: "A computer network is an interconnected system of nodes exchanging structured digital messages over copper, optical fiber, or radio-frequency (RF) links. Modern data networks operate on packet switching rather than legacy telephone circuit switching.",
        why: "Early ARPANET (1969) proved that slicing data into small, self-addressed packets allows multiple conversations to share expensive links efficiently (statistical multiplexing) and survive individual router or cable failures by rerouting dynamically.",
        how: "A file or stream is divided into bounded chunks (e.g., 1500-byte packets), each carrying source/destination headers. Routers buffer packets briefly in memory queues and forward them hop-by-hop based on current routing tables. If a link saturates, queues absorb microbursts until buffers fill (causing tail drops).",
        realWorld: "Home network: Laptop + Smartphone -> Wi-Fi Access Point -> Router -> ISP Fiber. Enterprise: 500 workstations -> PoE Access Switches -> Core Switches -> Perimeter Firewall -> Dual ISPs.",
        commonMistakes: "Assuming 'no Internet' means 'the network is down'. Your local office LAN still routes internal printing, NAS backups, and local servers even when the ISP WAN link is cut.",
        techDeepDive: [
          { label: "Statistical Multiplexing Gain", detail: "Because computer traffic is bursty (idle between clicks/loads), sharing a 1 Gbps link among 100 users delivers near-1G burst speeds to each user instead of locking each to a 10 Mbps static slice." },
          { label: "ARPANET to TCP/IP (1983)", detail: "Flag Day on Jan 1, 1983 replaced NCP with TCP/IP (RFC 791/793), creating a universal network-layer protocol that runs identically over Ethernet, Wi-Fi, DSL, and 5G." },
          { label: "Store-and-Forward Queuing", detail: "Every packet hop incurs four delays: Processing (header lookup), Queuing (waiting behind other packets), Transmission/Serialization (bits onto wire), and Propagation (speed of signal)." }
        ]
      },
      {
        title: "Network Scopes, Client-Server vs P2P & Topologies",
        analogy: "PAN is your desk, LAN is your office building, MAN is a city subway system, and WAN is an international airline network.",
        what: "Networks are categorized by physical span (PAN, LAN, WLAN, MAN, WAN), authority model (Client-Server vs Peer-to-Peer), and physical/logical layout (Star, Extended Star, Mesh, Ring, Spine-Leaf).",
        why: "Topology directly dictates fault tolerance, cable cost, and East-West vs North-South bottlenecks. A Bus or single-link Ring breaks the whole segment if one cable snaps; Star and Mesh isolate faults.",
        how: "In Client-Server, centralized servers run always-on listening daemons (HTTP 443, SQL 5432, AD/LDAP 389) while clients initiate requests. In Peer-to-Peer (BitTorrent, WebRTC, blockchain), every node acts as both client and server. Enterprise LANs use Extended Star (Access switches -> Distribution/Core), while Data Centers use Clos/Spine-Leaf bipartite meshes.",
        realWorld: "Campus Extended Star: 10 floor switches connect via redundant dual 10G fiber uplinks to 2 Core switches. If Floor 3's switch loses power, Floors 1, 2, and 4 keep working untouched.",
        commonMistakes: "Using Full Mesh everywhere without checking link math: 20 routers in Full Mesh require 20*19/2 = 190 physical links! Partial Mesh or Hub-and-Spoke/Spine-Leaf solves N-squared cabling explosion.",
        techDeepDive: [
          { label: "Wired vs Wireless Engineering", detail: "Wired Ethernet (Cat6a/Fiber) offers dedicated full-duplex bandwidth, PoE power delivery, immunity to EMI (fiber), and physical port security. Wireless (802.11) offers mobility and lower cabling cost, but shares a half-duplex RF medium subject to wall attenuation, noise, and eavesdropping." },
          { label: "Legacy Bus & Ring vs Star & Mesh", detail: "Bus (coax with 50-ohm terminators) suffered CSMA/CD collisions and total outage on any cut. Ring (Token Ring/FDDI) passed a deterministic token; dual-ring survived single cuts. Star isolates each host to one switch port. Partial/Full Mesh and Spine-Leaf provide multi-path redundancy." }
        ],
        workedExample: {
          title: "Calculating Topology Link Count (Full Mesh vs Star)",
          steps: [
            "Suppose you need to interconnect N = 8 core routers.",
            "Star Topology (1 central hub): N - 1 = 7 links (cheap, but hub is a Single Point of Failure).",
            "Full Mesh Topology: N * (N - 1) / 2 = 8 * 7 / 2 = 28 point-to-point links (maximum redundancy, high port/fiber cost).",
            "Dual-Homed Spine-Leaf (2 Spines, 6 Leafs): 2 * 6 = 12 links (survives any single Spine or link loss with predictable 2-hop latency)."
          ]
        },
        table: {
          headers: ["Scope", "Span", "Typical Media / Standards", "Typical Latency & Speed"],
          rows: [
            ["PAN", "1-10 m", "Bluetooth 5.x, USB, NFC, Zigbee", "<5 ms | 1-50 Mbps"],
            ["LAN / WLAN", "Building / Campus", "Cat6/6a (802.3), Wi-Fi 6/6E (802.11ax)", "0.2-3 ms | 1G-100G wired"],
            ["MAN", "Metro (5-50 km)", "Metro Ethernet, Dark Fiber Rings", "1-5 ms | 10G-400G"],
            ["WAN", "Global", "MPLS, DIA, SD-WAN, Subsea DWDM", "15-180 ms | 100M-100G+"]
          ]
        }
      },
      {
        title: "Core Network Devices & Hardware Forwarding Architecture",
        analogy: "A Switch is an office mailroom sorting envelopes by internal cubicle number (MAC); a Router is a regional postal hub routing between ZIP codes (IP); a Firewall is security screening checking badges and contraband.",
        what: "Every network relies on specialized devices operating at distinct layers: NICs (L1/L2), Repeaters/Hubs (L1 obsolete), Switches (L2 / L3 Multilayer), Wireless APs (L1/L2), Routers (L3), and Stateful Firewalls (L3-L7).",
        why: "Separating Control Plane intelligence (CPU running OSPF/BGP/UI) from Data Plane ASICs (Application-Specific Integrated Circuits) lets a switch forward tens of billions of bits per second with microsecond latency.",
        how: "A Switch ASIC looks up Destination MAC + VLAN in hardware CAM (Content Addressable Memory) in 1 clock cycle. A Router uses TCAM (Ternary CAM) to perform Longest Prefix Match across 100,000+ IP prefixes in nanoseconds. A Stateful Firewall maintains a fast-path session hash table in RAM so established flows bypass slow policy scans.",
        realWorld: "A consumer home router combines 4 logical roles into one box: 4-port Ethernet Switch (LAN), Wi-Fi Access Point, NAT Router, and basic Stateful Firewall.",
        commonMistakes: "Plugging a legacy Hub or unmanaged desktop switch into an enterprise drop port: unmanaged switches ignore VLANs/STP and can cause broadcast storms or MAC flapping.",
        cliTitle: "Inspecting Device Hardware & Neighbor Discovery (Windows & Cisco IOS)",
        cliExample: "PS C:\\> Get-NetAdapter | Select-Object Name, Status, MacAddress, LinkSpeed\nName       Status  MacAddress         LinkSpeed\n----       ------  ----------         ---------\nEthernet   Up      3C-22-FB-91-04-A2  1 Gbps\nWi-Fi      Up      A4-83-E7-22-19-01  866.7 Mbps\n\nSW1# show cdp neighbors\nDevice ID        Local Intrfce     Holdtme    Capability  Platform\nCORE-R1          Gig 1/0/24        145        R S I       ISR4451\nAP-FLOOR2        Gig 1/0/12        160        T B I       C9120AXI"
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Why does the Internet use packet switching instead of telephone-style circuit switching?",
        options: [
          "Packet switching requires zero headers",
          "Packets dynamically share links via statistical multiplexing and can reroute around failed nodes",
          "Circuit switching only works over Wi-Fi",
          "Packet switching guarantees zero latency"
        ],
        correct: 1,
        explainCorrect: "Packet switching lets bursty data flows share links efficiently and route dynamically around link cuts.",
        explainWrong: "Packets require L2/L3 headers and still experience queuing/propagation latency.",
        lessonRef: "Packet Switching, Evolution & Why Networks Exist"
      },
      {
        level: "Intermediate",
        question: "How many point-to-point links are required to connect 6 core routers in a Full Mesh topology?",
        options: ["6", "12", "15", "30"],
        correct: 2,
        explainCorrect: "Using N*(N-1)/2: 6 * 5 / 2 = 15 links.",
        explainWrong: "Check N*(N-1)/2 rather than 2*N or N*(N-1).",
        lessonRef: "Network Scopes, Client-Server vs P2P & Topologies"
      },
      {
        level: "Advanced",
        question: "What enables enterprise switches and core routers to forward packets at multi-Gbps line rate without saturating their management CPU?",
        options: [
          "Disabling MAC and IP lookups",
          "Separating the Control Plane (CPU) from dedicated hardware ASIC/TCAM Data Plane forwarding tables",
          "Using half-duplex hubs",
          "Running DNS on every port"
        ],
        correct: 1,
        explainCorrect: "Hardware ASICs and TCAM execute CAM/FIB lookups in nanoseconds per packet while the CPU handles control protocols like OSPF/BGP/SSH.",
        explainWrong: "CPU-only forwarding (process switching) cannot sustain modern 10G/100G line rates.",
        lessonRef: "Core Network Devices & Hardware Forwarding Architecture"
      }
    ]
  },

  {
    id: "s1-m2",
    sectionId: "sec1",
    number: 2,
    title: "Networking Fundamentals",
    level: "Beginner",
    duration: "50 min",
    summary: "Build rock-solid technical fundamentals: nodes, hosts, NICs, 48-bit MAC structure, IP vs MAC vs Ports, PDUs (frame/packet/segment/datagram), Bandwidth-Delay Product, latency, jitter, duplex, and casting modes.",
    labId: "arp_dhcp",
    keyTerms: [
      { term: "48-bit MAC Address", def: "6 bytes (12 hex digits): 24-bit OUI vendor prefix + 24-bit NIC ID, with I/G and U/L control bits." },
      { term: "5-Tuple Socket", def: "(Protocol, Src IP, Src Port, Dst IP, Dst Port) uniquely identifying one active transport flow." },
      { term: "BDP (Bandwidth-Delay)", def: "Bandwidth (bps) x RTT (s) = bits in flight needed to fully utilize a high-speed WAN pipe." },
      { term: "Full vs Half Duplex", def: "Full Duplex transmits & receives simultaneously (0 collisions); Half Duplex shares one medium (CSMA/CD or CSMA/CA)." }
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
        title: "Nodes, Hosts, NICs & 48-Bit MAC Address Mechanics",
        analogy: "A building's power outlets and doors are Nodes; apartments with street numbers are Hosts; the Network Interface Card (NIC) is the physical mailbox slot bridging the OS to the cable.",
        what: "A Node is any addressable or forwarding device on a network (switch, router, AP, printer, server). A Host is an endpoint with an IP stack running applications. Every Ethernet/Wi-Fi NIC carries a 48-bit (6-byte) MAC address burned into firmware (BIA - Burned-In Address).",
        why: "Before a host even receives an IP address via DHCP, its NIC must be uniquely identifiable on the local wire so switches and DHCP servers can reply to it.",
        how: "The 48-bit MAC (e.g., `3C:22:FB:91:04:A2`) splits into a 24-bit Organizationally Unique Identifier (OUI assigned by IEEE to Apple/Intel/Cisco) and a 24-bit vendor-assigned serial. Two special bits sit inside the very first byte: the **I/G bit** (LSB of byte 0: `0` = Unicast, `1` = Multicast/Broadcast) and the **U/L bit** (2nd LSB: `0` = Globally Unique Burned-In, `1` = Locally Administered / randomized MAC).",
        realWorld: "Modern iOS/Android/Windows randomize Wi-Fi MACs per SSID for privacy by setting the U/L bit to `1` (making the 2nd hex digit `2, 6, A, or E`, such as `02:xx:xx...` or `DA:xx:xx...`).",
        commonMistakes: "Assuming MAC addresses are always permanent or unspoofable. OS tools (`ip link set dev eth0 address ...`) can override a NIC's MAC in software, which is why enterprises enforce 802.1X instead of relying solely on MAC filtering.",
        headerFields: [
          { name: "Byte 0 (OUI + Bits)", size: "8 bits", detail: "Top 6 bits of OUI + U/L bit (0=Universal, 1=Locally Administered) + I/G bit (0=Unicast, 1=Multicast/Broadcast)." },
          { name: "Bytes 1-2 (OUI)", size: "16 bits", detail: "Completes the 24-bit IEEE vendor identifier (e.g., 00:1A:2B or 3C:22:FB)." },
          { name: "Bytes 3-5 (NIC ID)", size: "24 bits", detail: "16.7 million unique interface serial numbers per OUI." }
        ]
      },
      {
        title: "MAC vs IP vs Ports & Protocol Data Units (PDUs)",
        analogy: "Sending an office parcel: Port = internal desk/department (Suite 443 = Web), IP = building street address (never changes across cities), MAC = courier truck license plate (changes at every transfer hub).",
        what: "Networking separates identity across three layers: Layer 2 MAC (local link delivery), Layer 3 IP (end-to-end global routing), and Layer 4 Port (16-bit process multiplexing, 0-65535). Each layer wraps data into its own PDU: Bits (L1), Frame (L2), Packet (L3), Segment (TCP L4) / Datagram (UDP L4).",
        why: "A flat MAC-only Internet is impossible because routers cannot store 10 billion flat hardware IDs; hierarchical IP prefixes aggregate millions of hosts, while ports let one IP serve thousands of simultaneous apps.",
        how: "The OS kernel tracks active connections by a **5-Tuple**: `(Transport Protocol, Src IP, Src Port, Dst IP, Dst Port)`. When you open 5 browser tabs to `https://93.184.216.34:443`, each tab gets a distinct ephemeral Source Port (e.g. `54101`-`54105`) so returning packets route to the exact right tab.",
        realWorld: "Check all active sockets and their owning Windows processes with `netstat -ano` (CMD) or `Get-NetTCPConnection` (PowerShell).",
        commonMistakes: "Using 'packet' loosely when diagnosing a Layer 2 CRC error. CRC/FCS drops happen to Layer 2 Frames on a switch port before the Layer 3 IP Packet is ever inspected."
      },
      {
        title: "Performance Physics: Bandwidth, Throughput, Latency, Jitter & Duplex",
        analogy: "Bandwidth is the width of a 4-lane highway; Throughput is actual cars delivered per minute; Latency is trip time; Jitter is erratic spacing between arrivals.",
        what: "Bandwidth is raw physical bit rate (bps). Throughput (and application Goodput) is actual payload delivered per second after L2-L4 headers, retransmissions, and window limits. Latency (one-way or RTT) is total delay; Jitter is inter-packet delay variation; Packet Loss is % of dropped frames/packets.",
        why: "High bandwidth does not cure high latency or jitter: a 1 Gbps geostationary satellite link (600 ms RTT) still feels sluggish for SSH or gaming, and 40 ms jitter breaks VoIP audio.",
        how: "Total one-way delay = `Serialization (Size / Bandwidth) + Propagation (Distance / SignalSpeed) + Queuing + Processing`. In silica fiber, light travels at `~204,000 km/s` (`~4.9 us/km`). Full Duplex uses separate TX/RX channels for simultaneous bidirectional flow (0 collisions), whereas Half Duplex (legacy hubs, Wi-Fi RF) allows only one transmitter at a time.",
        realWorld: "VoIP SLA targets: One-way latency < 150 ms, Jitter < 30 ms, Loss < 1%. A duplex mismatch (one side Full, one side Half) triggers late collisions and collapses a 1G/100M link to ~1-3 Mbps.",
        commonMistakes: "Ignoring the Bandwidth-Delay Product (BDP). Even with 0% loss, a 64 KB TCP window over a 100 ms link caps throughput at ~5.24 Mbps regardless of whether the link is 100M or 10G!",
        workedExample: {
          title: "Calculating Serialization Delay & Bandwidth-Delay Product (BDP)",
          steps: [
            "1. Serialization delay for a 1500-byte (12,000-bit) packet on a 10 Mbps link: 12,000 bits / 10,000,000 bps = 1.2 ms.",
            "2. On a 10 Gbps link: 12,000 bits / 10,000,000,000 bps = 0.0012 ms (1.2 microseconds).",
            "3. BDP for a 1 Gbps WAN link with 80 ms (0.08 s) RTT: 1,000,000,000 bps x 0.08 s = 80,000,000 bits = 10 MB!",
            "4. Meaning: Sender must keep 10 MB of unacknowledged data in flight (via TCP Window Scaling) to saturate that 1 Gbps pipe."
          ]
        },
        table: {
          headers: ["Metric", "Unit", "Healthy Enterprise Target", "Root Cause When Degraded"],
          rows: [
            ["Bandwidth", "Mbps / Gbps", "1G Access / 10G-100G Core", "Wrong SFP optic or Cat5e cable"],
            ["Throughput", "Mbps / Gbps", "88-94% of line rate (TCP)", "Loss, small RWND, duplex mismatch"],
            ["Latency (RTT)", "ms", "<5ms LAN, <50ms regional WAN", "Distance, bufferbloat queuing"],
            ["Jitter", "ms", "<15ms VoIP / Video", "Congested WAN without QoS"],
            ["Packet Loss", "%", "0% LAN, <0.1% WAN", "Bad fiber/patch, FCS CRC errors"]
          ]
        }
      },
      {
        title: "Unicast, Multicast & Broadcast Mechanics",
        analogy: "Unicast is a 1-on-1 phone call; Multicast is a radio station tuned only by subscribers; Broadcast is a fire-alarm loudspeaker heard by everyone in the building.",
        what: "Unicast delivers 1-to-1. Multicast delivers 1-to-a-subscribed-group (`224.0.0.0/4` in IPv4, `ff00::/8` in IPv6). Broadcast delivers 1-to-all hosts inside a single L2/L3 subnet (`255.255.255.255` / `FF:FF:FF:FF:FF:FF`).",
        why: "ARP and DHCP need Broadcast because the client does not yet know the target's unicast address; video streaming and routing protocols (OSPF `224.0.0.5`) use Multicast so uninterested hosts drop traffic at the NIC.",
        how: "Ethernet maps IPv4 Multicast (`224.0.0.0/4`) to MAC `01:00:5E:xx:xx:xx` (inserting low 23 bits of the IP). Managed switches run **IGMP Snooping** so multicast streams only forward to ports that sent an IGMP Join, instead of flooding the whole VLAN. Routers block L2/L3 broadcasts at subnet boundaries.",
        realWorld: "IPv6 completely abolishes Broadcast! Every function ARP/DHCPv4 broadcasts did is replaced in IPv6 by targeted Multicast (e.g., Solicited-Node Multicast `ff02::1:ffxx:xxxx`) so sleeping devices aren't woken up by unrelated LAN chatter.",
        commonMistakes: "Allowing flat `/16` or `/18` subnets with 5,000+ hosts: constant ARP, mDNS, and NetBIOS broadcasts burn mobile battery and Wi-Fi airtime.",
        techDeepDive: [
          { label: "Anycast (1-to-Nearest)", detail: "Assigns the exact same IP prefix (e.g. 1.1.1.1 or 8.8.8.8) to dozens of global sites; BGP routes each user to the topologically closest server." },
          { label: "Legacy CSMA/CD vs Full Duplex", detail: "On half-duplex coax/hubs, CSMA/CD listened for carrier, detected voltage collisions, sent a 32-bit Jam Signal, and ran Binary Exponential Backoff. Modern switched Full-Duplex Ethernet disables CSMA/CD completely." },
          { label: "Throughput vs Application Goodput", detail: "On a 1 Gbps link, 14B Eth + 4B FCS + 12B Inter-Frame Gap + 8B Preamble + 20B IP + 20B TCP leaves ~941 Mbps maximum TCP Goodput (94.1% efficiency)." }
        ]
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which 48-bit MAC address bit indicates whether a frame is Unicast (0) or Multicast/Broadcast (1)?",
        options: ["The last bit of Byte 5", "The I/G (Individual/Group) bit - LSB of Byte 0", "The EtherType field", "The FCS trailer"],
        correct: 1,
        explainCorrect: "The least-significant bit of the first byte (Byte 0) is the I/G bit: 0 for Unicast, 1 for Multicast/Broadcast.",
        explainWrong: "Byte 5 is part of the vendor NIC serial; EtherType is a separate 16-bit field.",
        lessonRef: "Nodes, Hosts, NICs & 48-Bit MAC Address Mechanics"
      },
      {
        level: "Intermediate",
        question: "Calculate the Bandwidth-Delay Product (how much data must be in flight) to saturate a 100 Mbps WAN link with 40 ms (0.04 s) RTT.",
        options: ["40 KB", "500 KB", "4 MB", "10 MB"],
        correct: 1,
        explainCorrect: "100,000,000 bps x 0.04 s = 4,000,000 bits / 8 = 500,000 bytes (500 KB).",
        explainWrong: "Remember to divide bits by 8 to convert to bytes.",
        lessonRef: "Performance Physics: Bandwidth, Throughput, Latency, Jitter & Duplex"
      },
      {
        level: "Advanced",
        question: "How do managed Layer 2 switches prevent IPv4 Multicast video streams from flooding every access port in a VLAN?",
        options: [
          "By converting multicast to broadcast",
          "By running IGMP Snooping to forward multicast frames only to ports with active IGMP group members",
          "By dropping all UDP traffic",
          "By disabling MAC learning"
        ],
        correct: 1,
        explainCorrect: "IGMP Snooping inspects host IGMP Membership Reports and prunes multicast forwarding strictly to interested ports.",
        explainWrong: "Without IGMP Snooping, switches flood unknown multicast just like broadcast.",
        lessonRef: "Unicast, Multicast & Broadcast Mechanics"
      }
    ]
  },

  {
    id: "s1-m3",
    sectionId: "sec1",
    number: 3,
    title: "OSI Model & TCP/IP Model",
    level: "Beginner",
    duration: "55 min",
    summary: "Master every layer of the OSI 7-layer model and its exact mapping to TCP/IP (RFC 1122): layer responsibilities, clickable IPv4/TCP/Ethernet headers, encapsulation/decapsulation, and byte-level MTU math.",
    labId: "osi_explorer",
    keyTerms: [
      { term: "Encapsulation", def: "Each layer prepending its own header (and L2 appending FCS) as data moves down the sender stack." },
      { term: "Protocol Multiplexing", def: "EtherType (L2->L3), IP Protocol (L3->L4), and Port Number (L4->L7) route payloads to the right parser." },
      { term: "PDU Names", def: "L1 Bits, L2 Frame, L3 Packet, L4 Segment (TCP) / Datagram (UDP), L5-L7 Data." },
      { term: "MTU vs MSS", def: "MTU (1500B) = max L3 IP packet; MSS (1460B) = max TCP payload (MTU minus 20B IP and 20B TCP headers)." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 230" class="sim-svg">
        <text x="195" y="24" text-anchor="middle" fill="#22d3ee" font-size="13" font-weight="800">OSI 7-Layer Reference Model</text>
        <text x="615" y="24" text-anchor="middle" fill="#c084fc" font-size="13" font-weight="800">TCP/IP 4-Layer Practical Model</text>
        <rect x="40" y="36" width="310" height="24" rx="4" fill="rgba(236,72,153,0.22)" stroke="#ec4899"/><text x="195" y="52" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L7 Application (HTTP, DNS, SSH) - Data</text>
        <rect x="40" y="63" width="310" height="24" rx="4" fill="rgba(217,70,239,0.2)" stroke="#d946ef"/><text x="195" y="79" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L6 Presentation (TLS, JSON, UTF-8) - Data</text>
        <rect x="40" y="90" width="310" height="24" rx="4" fill="rgba(168,85,247,0.2)" stroke="#a855f7"/><text x="195" y="106" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L5 Session (SMB, RPC, Dialogs) - Data</text>
        <rect x="40" y="117" width="310" height="24" rx="4" fill="rgba(6,182,212,0.22)" stroke="#06b6d4"/><text x="195" y="133" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L4 Transport (TCP, UDP, Ports) - Segment</text>
        <rect x="40" y="144" width="310" height="24" rx="4" fill="rgba(59,130,246,0.22)" stroke="#3b82f6"/><text x="195" y="160" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L3 Network (IPv4/IPv6, ICMP, OSPF) - Packet</text>
        <rect x="40" y="171" width="310" height="24" rx="4" fill="rgba(245,158,11,0.22)" stroke="#f59e0b"/><text x="195" y="187" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L2 Data Link (Ethernet, MAC, 802.1Q) - Frame</text>
        <rect x="40" y="198" width="310" height="24" rx="4" fill="rgba(16,185,129,0.22)" stroke="#10b981"/><text x="195" y="214" text-anchor="middle" fill="currentColor" font-size="11.5" font-weight="700">L1 Physical (Cat6a, Fiber, Wi-Fi RF) - Bits</text>

        <rect x="450" y="36" width="330" height="78" rx="6" fill="rgba(217,70,239,0.16)" stroke="#c084fc"/><text x="615" y="79" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">Application Layer (Maps to OSI L5-L7)</text>
        <rect x="450" y="117" width="330" height="24" rx="4" fill="rgba(6,182,212,0.22)" stroke="#06b6d4"/><text x="615" y="133" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Transport Layer (Maps to OSI L4)</text>
        <rect x="450" y="144" width="330" height="24" rx="4" fill="rgba(59,130,246,0.22)" stroke="#3b82f6"/><text x="615" y="160" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Internet Layer (Maps to OSI L3)</text>
        <rect x="450" y="171" width="330" height="51" rx="6" fill="rgba(16,185,129,0.16)" stroke="#10b981"/><text x="615" y="201" text-anchor="middle" fill="currentColor" font-size="12.5" font-weight="800">Network Access / Link Layer (OSI L1-L2)</text>

        <path d="M355 75h90M355 129h90M355 156h90M355 196h90" stroke="#94a3b8" stroke-dasharray="4 3"/>
      </svg>
    `,
    concepts: [
      {
        title: "Why Layered Models Exist & OSI vs TCP/IP Mapping",
        analogy: "Shipping a fragile mug: put it in a padded box (L4), attach a city shipping label (L3), load it onto a local delivery van (L2), driving on asphalt (L1). Swapping vans for cargo planes never requires repacking the mug.",
        what: "The OSI (Open Systems Interconnection) 7-layer model defines clean boundaries between physical signaling, local framing, global routing, process transport, sessions, encoding/encryption, and user applications. Real operating systems implement the 4-layer TCP/IP (DoD / RFC 1122) suite.",
        why: "Abstraction allows browsers to work identically over Cat6 Ethernet, 802.11ax Wi-Fi, or 5G cellular without changing HTTP, and lets engineers isolate faults ('L2 VLAN issue' vs 'L3 routing issue' vs 'L7 DNS failure').",
        how: "Each layer communicates logically with its peer layer on the remote machine by encapsulating data downward via Service Access Points (SAPs). On the receiver, demultiplexing fields (`EtherType`, `IP Protocol`, `Port`) tell each layer which upper protocol receives the payload.",
        realWorld: "In the Windows network stack: L1/L2 live in the NIC hardware + NDIS driver; L3/L4 live in the `tcpip.sys` kernel driver; L5/L6/L7 live in user-space libraries (Schannel TLS + Browser/App).",
        commonMistakes: "Treating OSI L5/L6/L7 as 3 separate packets or headers on the wire. In TCP/IP, HTTP + TLS + Session cookies all sit inside the L4 TCP payload.",
        table: {
          headers: ["Layer", "PDU", "Core Function & Internal Action", "Protocols & Devices", "Troubleshooting Focus"],
          rows: [
            ["7. Application", "Data", "Network APIs for user apps; parses URLs, headers, queries", "HTTP, DNS, DHCP, SSH, SMTP | L7 FW, Proxy", "App 4xx/5xx, DNS lookup failure"],
            ["6. Presentation", "Data", "Syntax translation, UTF-8, Gzip compression, TLS encryption", "TLS/SSL, JSON, JPEG, ASN.1 | TLS Offload LB", "Expired/untrusted cert, cipher mismatch"],
            ["5. Session", "Data", "Opens, checkpoints, and tears down logical app dialogues", "SMB, RPC, SIP, NetBIOS | Session Gateways", "Session timeout, stale auth token"],
            ["4. Transport", "Segment / Datagram", "Port multiplexing (0-65535), reliability, flow/congestion ctrl", "TCP, UDP, QUIC | Stateful FW, LB", "Blocked port, TCP RST, small window"],
            ["3. Network", "Packet", "Logical IP addressing, LPM routing, TTL decrement", "IPv4, IPv6, ICMP, OSPF, BGP | Routers, L3 SW", "Wrong mask/GW, missing route, TTL=0"],
            ["2. Data Link", "Frame", "Local MAC framing, 802.1Q VLANs, FCS CRC-32 error check", "Ethernet 802.3, Wi-Fi 802.11, ARP | Switches, APs", "Duplex mismatch, wrong VLAN, CRC drops"],
            ["1. Physical", "Bits", "Encodes 1s/0s into electrical voltage, laser light, or RF", "Cat6a, SMF/MMF Fiber, SFP | Cables, Repeaters", "No link light, dirty optic, weak RSSI"]
          ]
        }
      },
      {
        title: "Lower Layers (L1 Physical, L2 Data Link, L3 Network)",
        analogy: "L1 is the copper wire or glass fiber itself; L2 is the local courier handing the frame to the next switch/router; L3 is the global GPS address that stays constant across the entire journey.",
        what: "L1 transmits raw bits using line codes (1000BASE-T uses PAM-5 encoding; fiber uses NRZ/PAM-4 light pulses). L2 (Ethernet/Wi-Fi) frames bits with Src/Dst MAC and a 32-bit CRC Frame Check Sequence (FCS). L3 (IPv4/IPv6) adds logical addresses, TTL hop limits, and routing.",
        why: "L1 cannot detect corrupted frames or target a device on a shared medium; L2 cannot scale across millions of global networks; L3 provides global reachability and loop protection (TTL).",
        how: "Click any IPv4 header field below to inspect its exact bit width and behavior. Every Layer 3 router strips L2, decrements TTL by 1 (dropping with ICMP Time Exceeded if TTL hits 0), recalculates the IPv4 Header Checksum, and builds a fresh L2 frame for the next hop.",
        realWorld: "When a switch interface counter shows `CRC errors` or `Input errors`, that is L1/L2 physical cable/optic damage caught by L2 FCS.",
        commonMistakes: "Thinking routers forward Ethernet frames unchanged. Routers ALWAYS rewrite L2 Src/Dst MACs on every hop while preserving L3 Src/Dst IP (unless NAT is active).",
        headerFields: [
          { name: "Ver + IHL", size: "4b + 4b", detail: "Version=4 (IPv4). Internet Header Length counts 32-bit words (min=5 -> 20 bytes; up to 60 bytes with IP options)." },
          { name: "DSCP + ECN", size: "6b + 2b", detail: "QoS priority marking (e.g., DSCP EF 46 for VoIP) and Explicit Congestion Notification." },
          { name: "Total Length", size: "16 bits", detail: "Total IP packet length (header + payload) in bytes, max 65,535 bytes." },
          { name: "ID + Flags + Frag", size: "32 bits", detail: "Fragmentation control: DF (Don't Fragment) bit=1 triggers ICMP Frag Needed if packet exceeds MTU." },
          { name: "TTL + Protocol", size: "8b + 8b", detail: "Time To Live (hop limit, decremented by 1 per router) + Upper-layer Protocol (6=TCP, 17=UDP, 1=ICMP, 89=OSPF)." },
          { name: "Header Checksum", size: "16 bits", detail: "Error check over the IPv4 header only; recalculated at every router hop because TTL changes." },
          { name: "Src & Dst IP", size: "32b + 32b", detail: "End-to-end 32-bit IPv4 addresses preserved across routers (unless translated by NAT)." }
        ]
      },
      {
        title: "Upper Layers (L4 Transport, L5 Session, L6 Presentation, L7 Application)",
        analogy: "L4 is numbered suite doors (port 443); L5 tracks whether your conversation is still logged in; L6 translates languages and locks the envelope (TLS); L7 is the actual document you read.",
        what: "L4 (TCP/UDP/QUIC) provides process-to-process multiplexing via 16-bit ports, reliability, and flow/congestion control. L5 manages logical dialogues/checkpoints (SMB, RPC, SIP). L6 handles character encoding (UTF-8), compression (Gzip/Brotli), and cryptography (TLS). L7 exposes APIs to user software (HTTP, DNS, SMTP, SSH).",
        why: "Keeping encryption (TLS) and formatting (JSON/Protobuf) separate from TCP/IP lets developers upgrade from TLS 1.2 to TLS 1.3 or HTTP/1.1 to HTTP/2 without changing OS kernel routing.",
        how: "On TLS/HTTPS, L6 Presentation actually wraps L7 HTTP inside encrypted TLS records atop L4 TCP. Meanwhile, QUIC (HTTP/3) merges L4 transport reliability and L6 TLS 1.3 inside UDP port 443.",
        realWorld: "A `502` or `404` error is L7 HTTP; a `TLS handshake failure` is L6; a `Connection Refused (RST)` is L4 TCP; `No route to host` is L3 IP.",
        commonMistakes: "Assuming firewalls only inspect L3/L4. Modern Next-Gen Firewalls inspect L6/L7 (SNI hostname in TLS ClientHello, HTTP URLs, DNS queries)."
      },
      {
        title: "Encapsulation, Decapsulation & Byte-Level MTU Math",
        analogy: "Russian nesting dolls: each downward layer wraps the inner doll in a protective shell with its own shipping label.",
        what: "Encapsulation adds headers down the sender stack; decapsulation validates and strips them up the receiver stack.",
        why: "Exact byte accounting is essential for VPNs, VXLAN overlays, and avoiding silent fragmentation blackholes.",
        how: "Standard Ethernet payload MTU is 1500 bytes. Subtracting 20B IPv4 + 20B TCP leaves 1460 bytes for TCP MSS. Adding 14B Ethernet II header + 4B FCS produces a 1518-byte wire frame (1522 bytes with a 4B 802.1Q VLAN tag).",
        realWorld: "If you add a 56-byte IPsec ESP header or 50-byte VXLAN header on top of a 1500-byte packet, the outer packet becomes 1550+ bytes and gets dropped unless you lower inner MSS or enable Jumbo Frames!",
        commonMistakes: "Forgetting the 14B Ethernet header + 4B FCS when comparing interface `MTU 1500` (L3 payload) vs `L2 Max Frame 1518`.",
        workedExample: {
          title: "Byte-by-Byte Encapsulation of a 1,460-Byte HTTPS Payload",
          steps: [
            "L7-L5 (App + TLS): 1,460 bytes encrypted HTTP/2 payload (fits 1 TCP MSS).",
            "L4 (TCP Header): +20 bytes (SrcPort, DstPort=443, Seq, Ack, Flags, Window) -> 1,480-byte TCP Segment.",
            "L3 (IPv4 Header): +20 bytes (SrcIP, DstIP, TTL=64, Proto=6) -> 1,500-byte IP Packet (matches standard 1500B MTU).",
            "L2 (Ethernet II + FCS): +14 bytes header (DstMAC, SrcMAC, EtherType=0x0800) + 4 bytes FCS -> 1,518-byte Frame on wire."
          ]
        },
        cliTitle: "Wireshark / tcpdump Layer-by-Layer Decode",
        cliExample: "$ tcpdump -nn -e -c 1 port 443\nFrame 1 (74 bytes on wire):\n  L2 Eth: 3c:22:fb:91:04:a2 > 00:1c:7f:11:22:33, ethertype IPv4 (0x0800)\n  L3 IP : 192.168.10.50 -> 93.184.216.34 (ttl 64, proto TCP (6), len 60)\n  L4 TCP: 51842 -> 443, Flags [S], seq 1000, win 65535, options [mss 1460]"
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
        lessonRef: "Why Layered Models Exist & OSI vs TCP/IP Mapping"
      },
      {
        level: "Intermediate",
        question: "On a standard 1500-byte Ethernet IPv4 MTU, why is the default TCP Maximum Segment Size (MSS) 1460 bytes?",
        options: [
          "TCP reserves 40 bytes for DNS",
          "1500B IP MTU minus 20B IPv4 header minus 20B TCP header = 1460B application payload",
          "Ethernet headers are 40 bytes",
          "Switches drop anything above 1460 bytes"
        ],
        correct: 1,
        explainCorrect: "MSS excludes IP (20B) and TCP (20B) headers so the resulting IP packet fits cleanly inside 1500 bytes.",
        explainWrong: "Ethernet adds 14B+4B outside the 1500B IP MTU.",
        lessonRef: "Encapsulation, Decapsulation & Byte-Level MTU Math"
      },
      {
        level: "Advanced",
        question: "As a packet traverses 4 routers between a laptop and a cloud server, how many times is its Layer 2 Ethernet header rewritten and its IPv4 header checksum recalculated?",
        options: [
          "0 times",
          "1 time",
          "L2 rewritten 5 times (every link hop); IPv4 checksum recalculated 4 times (once at each router because TTL changes)",
          "Only if NAT is enabled"
        ],
        correct: 2,
        explainCorrect: "5 link hops (Laptop->R1->R2->R3->R4->Server) rewrite L2 MACs, while each of the 4 routers decrements TTL and updates the IPv4 header checksum.",
        explainWrong: "Layer 2 MAC addresses only have local scope on a single broadcast segment.",
        lessonRef: "Lower Layers (L1 Physical, L2 Data Link, L3 Network)"
      }
    ]
  },

  {
    id: "s1-m4",
    sectionId: "sec1",
    number: 4,
    title: "Ethernet & Switching",
    level: "Intermediate",
    duration: "60 min",
    summary: "Master Layer 2 engineering: IEEE 802.3 & 802.1Q frame anatomy, auto-negotiation, CAM/MAC learning & flooding, collision vs broadcast domains, VLANs, Inter-VLAN routing, STP/RSTP loop prevention, LACP, and Port Security.",
    labId: "switch_mac_vlan",
    keyTerms: [
      { term: "CAM / MAC Table", def: "Switch hardware table mapping (MAC Address, VLAN ID) -> Port, aging out inactive entries after ~300s." },
      { term: "802.1Q Tag (4 Bytes)", def: "TPID 0x8100 + 3-bit PCP QoS + 1-bit DEI + 12-bit VLAN ID (1-4094)." },
      { term: "RSTP (802.1w)", def: "Rapid Spanning Tree converging L2 loop-free paths in <1-2s via Proposal/Agreement handshakes." },
      { term: "LACP (802.3ad)", def: "Dynamic link aggregation bundling 2-8 physical links into one logical Port-Channel with per-flow hashing." }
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
        <text x="632" y="88" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">46-1500 Bytes (MTU)</text>

        <rect x="715" y="44" width="85" height="60" fill="rgba(244,63,94,0.18)" stroke="#f43f5e"/>
        <text x="757" y="70" text-anchor="middle" fill="#fb7185" font-size="11" font-weight="700">FCS (CRC)</text>
        <text x="757" y="88" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">4 Bytes</text>
      </svg>
    `,
    concepts: [
      {
        title: "IEEE 802.3 Ethernet Frame Structure & Speed/Duplex Negotiation",
        analogy: "The Preamble+SFD is a metronome tapping 'ready, set, GO!' so the receiving NIC aligns its clock before reading the Destination MAC.",
        what: "Ethernet II frames carry a 7-byte Preamble + 1-byte SFD (`10101011`), 6-byte Dst MAC, 6-byte Src MAC, optional 4-byte 802.1Q VLAN tag, 2-byte EtherType, 46-1500 byte payload (padded to 46B minimum so frames are at least 64B), and 4-byte CRC-32 FCS.",
        why: "Auto-negotiation (IEEE 802.3u/ab) exchanges Fast Link Pulses (FLP) before link-up so both ends agree on the highest common speed (10/100/1000/10G) and Full Duplex.",
        how: "If one side is hardcoded to `100/Full` (disabling FLP pulses) and the peer is left on `Auto`, IEEE parallel detection senses 100 Mbps clock energy and safely falls back to **Half Duplex**, causing severe late collisions!",
        realWorld: "Always leave speed/duplex on `Auto` on both sides for 1000BASE-T/10GBASE-T (Gigabit Ethernet requires auto-negotiation for master/slave clock sync).",
        commonMistakes: "Hardcoding `speed 100; duplex full` on a switch port while the server NIC stays on `Auto` - creates a one-way duplex mismatch.",
        headerFields: [
          { name: "Preamble+SFD", size: "8 Bytes", detail: "7B alternating 1010... clock sync + 1B Start Frame Delimiter (10101011) marking Byte 0 of Dst MAC." },
          { name: "Dst MAC", size: "6 Bytes", detail: "Target hardware MAC (or FF:FF:FF:FF:FF:FF broadcast). Switch reads this first for forwarding lookup." },
          { name: "Src MAC", size: "6 Bytes", detail: "Sender NIC MAC. Switch learns (Src MAC, VLAN) -> Ingress Port into CAM table." },
          { name: "802.1Q Tag", size: "4 Bytes", detail: "Inserted on trunk links: TPID 0x8100 (2B) + 3b Priority (PCP) + 1b DEI + 12b VLAN ID (1-4094)." },
          { name: "EtherType", size: "2 Bytes", detail: "0x0800=IPv4, 0x86DD=IPv6, 0x0806=ARP. Values <=1500 indicate legacy 802.3 Length." },
          { name: "Payload", size: "46-1500B", detail: "Encapsulated IP/ARP packet. Zero-padded to 46B minimum so total frame >= 64 bytes." },
          { name: "FCS", size: "4 Bytes", detail: "CRC-32 checksum over DstMAC..Payload. Corrupted frames are silently dropped by switch/NIC." }
        ]
      },
      {
        title: "Switch Operation: CAM Learning, Forwarding, Flooding & Domains",
        analogy: "A switch is a smart phone operator who logs every caller's extension (Src MAC) as soon as they speak, routing future calls directly to that cubicle instead of paging the whole floor.",
        what: "Switches build a Content Addressable Memory (CAM) table mapping `(MAC, VLAN) -> Port`. Unmanaged switches forward L2 frames plug-and-play; Managed switches add VLANs, RSTP, LACP, SNMP, and Port Security; Layer 3 switches add ASIC IP routing.",
        why: "Every switch port is a separate **Collision Domain** (zero collisions in Full Duplex), whereas all ports in the same VLAN share one **Broadcast Domain**.",
        how: "On frame arrival: (1) Validate FCS CRC; (2) Learn/refresh `(SrcMAC, VLAN) -> IngressPort` (default 300s aging); (3) Lookup `DstMAC` in CAM: if known on another port, unicast forward; if known on same ingress port, filter/drop; if unknown or broadcast (`FF:FF:FF:FF:FF:FF`), flood out all other forwarding ports in that VLAN.",
        realWorld: "Store-and-Forward switches wait for the full frame to verify FCS before forwarding (stopping bad frames), while low-latency trading switches offer Cut-Through forwarding.",
        commonMistakes: "Assuming a 48-port L2 switch separates broadcast traffic out of the box. Without VLANs, all 48 ports remain one single broadcast domain."
      },
      {
        title: "VLANs, Access/Trunk Ports, 802.1Q & Inter-VLAN Routing",
        analogy: "VLANs slice one physical switch into multiple independent virtual switches; 802.1Q trunks put color-coded luggage tags on frames crossing between switches.",
        what: "An Access port belongs to one untagged VLAN for endpoints. A Trunk port carries multiple VLANs simultaneously between switches/routers/APs by inserting 4-byte 802.1Q tags.",
        why: "Separating Finance, HR, Guest Wi-Fi, and Servers into distinct VLANs shrinks broadcast domains and enforces Layer 3 security boundaries.",
        how: "On an 802.1Q trunk, one VLAN is designated the **Native VLAN** and sent untagged (default VLAN 1; harden by moving Native VLAN to an unused ID like 999 and pruning allowed VLANs). Because VLANs are isolated L2 domains, Inter-VLAN traffic must cross a Layer 3 Router-on-a-Stick (subinterfaces `Gi0/0.10`, `Gi0/0.20`) or a Layer 3 Switch SVI (`interface Vlan10`).",
        realWorld: "APs also use trunks: Corp-WiFi maps to tagged VLAN 10, Guest-WiFi maps to tagged VLAN 50, while AP management sits on Native/Untagged VLAN 70.",
        commonMistakes: "Native VLAN mismatch between Switch A (Native 1) and Switch B (Native 10) leaks untagged frames across VLANs (VLAN hopping risk) and breaks CDP/DTP.",
        table: {
          headers: ["Inter-VLAN Method", "How It Works", "Pros & Cons"],
          rows: [
            ["Legacy Multi-NIC Router", "1 physical router cable per VLAN", "Simple, but wastes router ports; doesn't scale"],
            ["Router-on-a-Stick (ROAS)", "1 Trunk cable with 802.1Q subinterfaces (Gi0/0.10, .20)", "Cheap, but all inter-VLAN traffic shares 1 cable (hairpin)"],
            ["Layer 3 Switch SVIs", "Virtual `interface Vlan10/20` routed in ASIC hardware", "Wire-speed multi-Gbps; enterprise campus standard"]
          ]
        }
      },
      {
        title: "STP/RSTP Loop Prevention, LACP & Port Security",
        analogy: "STP locks the spare emergency bridge until the main bridge collapses so traffic never drives in infinite circles. LACP merges 4 narrow lanes into one 4-lane expressway.",
        what: "Spanning Tree Protocol (STP 802.1D / Rapid STP 802.1w) logically blocks redundant L2 paths to prevent broadcast storms. LACP (802.3ad) bonds 2-8 links into one logical Port-Channel. Port Security restricts learned MACs per access port.",
        why: "Ethernet frames lack a Layer 3 TTL! A physical loop causes a single ARP broadcast to multiply exponentially in milliseconds, maxing switch CPU at 100% and crashing the LAN.",
        how: "RSTP elects one **Root Bridge** (lowest Bridge ID = Priority + MAC), picks one **Root Port** per non-root switch, one **Designated Port** per link, and puts redundant loops into **Alternate/Discarding** state. Port states simplify to `Discarding -> Learning -> Forwarding`, converging in <1-2s via Proposal/Agreement handshakes.",
        realWorld: "Always enable `spanning-tree portfast` + `bpduguard` on user access ports (never on switch-to-switch trunks!) so laptops skip 30s delays while rogue switches plugged into wall jacks get err-disabled.",
        commonMistakes: "Leaving STP Root Bridge priority at default `32768` everywhere - an old dusty access switch with the lowest MAC address accidentally becomes Root Bridge, dragging all campus traffic through 1G edge closets!",
        techDeepDive: [
          { label: "STP Root Bridge & Path Tie-Breakers", detail: "Lowest Bridge ID (Priority + Sys-ID-Ext + Base MAC) wins Root Bridge. Non-root switches pick Root Port via: (1) Lowest Root Path Cost (10G=2, 1G=4, 100M=19), (2) Lowest Sender Bridge ID, (3) Lowest Sender Port ID." },
          { label: "Root Guard & Loop Guard", detail: "Root Guard prevents a downstream switch from claiming Root Bridge (`root-inconsistent`); Loop Guard prevents Alternate/Blocked ports from becoming Forwarding if unidirectional fiber cuts stop BPDUs." },
          { label: "Port Security Violation Modes", detail: "Protect (drops unknown MACs silently), Restrict (drops + increments violation counter + sends Syslog/SNMP trap), Shutdown (default: puts port into err-disabled state immediately)." }
        ],
        cliTitle: "Enterprise Switch Access, Trunk, RSTP & LACP Configuration",
        cliExample: "SW1(config)# spanning-tree mode rapid-pvst\nSW1(config)# interface range Gi1/0/1-20\nSW1(config-if-range)# switchport mode access\nSW1(config-if-range)# switchport access vlan 20\nSW1(config-if-range)# spanning-tree portfast\nSW1(config-if-range)# spanning-tree bpduguard enable\nSW1(config-if-range)# switchport port-security maximum 2\nSW1(config-if-range)# switchport port-security violation restrict\n\n! LACP 2x10G Trunk Uplink\nSW1(config)# interface range Te1/0/1-2\nSW1(config-if-range)# channel-group 1 mode active\nSW1(config)# interface Port-channel1\nSW1(config-if)# switchport mode trunk\nSW1(config-if)# switchport trunk native vlan 999\nSW1(config-if)# switchport trunk allowed vlan 10,20,30,60,70"
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "What does a switch do when it receives a unicast frame whose Destination MAC address is NOT yet in its MAC/CAM table?",
        options: [
          "Drops the frame and sends ICMP Unreachable",
          "Floods the frame out all other forwarding ports in the same VLAN",
          "Queries DNS for the MAC address",
          "Rewrites the Destination MAC to FF:FF:FF:FF:FF:FF"
        ],
        correct: 1,
        explainCorrect: "Unknown unicast frames are flooded out all other forwarding ports belonging to the source port's VLAN.",
        explainWrong: "Switches don't send ICMP or query DNS; flooding preserves the original destination MAC.",
        lessonRef: "Switch Operation: CAM Learning, Forwarding, Flooding & Domains"
      },
      {
        level: "Intermediate",
        question: "Why does Ethernet require Spanning Tree Protocol (STP/RSTP) when redundant links exist between switches?",
        options: [
          "Ethernet frames lack a TTL (Time-To-Live) field, so L2 loops cause endless broadcast storms and MAC table thrashing",
          "STP assigns IP addresses to switch ports",
          "Ethernet cannot run Full Duplex without STP",
          "STP encrypts 802.1Q trunk frames"
        ],
        correct: 0,
        explainCorrect: "Unlike IP packets (which expire when TTL=0), Ethernet frames have no hop counter, so L2 loops replicate broadcasts until CPU and links saturate.",
        explainWrong: "DHCP assigns IPs; STP is strictly for loop-free L2 topology.",
        lessonRef: "STP/RSTP Loop Prevention, LACP & Port Security"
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
        explainCorrect: "When Auto-Negotiation receives no FLP bursts from a hardcoded peer, IEEE 802.3 parallel detection detects 100 Mbps and assumes Half Duplex, creating a duplex mismatch!",
        explainWrong: "The link comes up, but severe late collisions and FCS errors cripple TCP throughput.",
        lessonRef: "IEEE 802.3 Ethernet Frame Structure & Speed/Duplex Negotiation"
      }
    ]
  }
);
