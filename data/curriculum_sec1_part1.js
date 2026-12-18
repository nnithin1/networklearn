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
    summary: "Start from zero: learn what a computer network is, why networks exist, how wired and wireless connections work, network sizes (PAN, LAN, WLAN, MAN, WAN), topologies, and everyday networking devices.",
    labId: "home_office_intro",
    keyTerms: [
      { term: "Computer Network", def: "Two or more devices connected by cables or wireless radio so they can share files, printers, and Internet access." },
      { term: "LAN vs WAN", def: "LAN is your local network at home or in one building; WAN connects distant LANs across cities or continents." },
      { term: "Switch vs Router", def: "A Switch connects devices inside one local network; a Router connects different networks together (such as home to the Internet)." },
      { term: "Client-Server vs P2P", def: "Client-Server uses dedicated central servers; Peer-to-Peer lets everyday devices share directly with each other." }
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
        title: "What Is a Computer Network & Why Does It Exist?",
        analogy: "Before roads and postal mail, every house was isolated. A computer network is the digital road system that lets your laptop, phone, printer, and favorite websites talk to each other.",
        what: "A computer network is simply two or more devices (laptops, phones, printers, servers) linked together using cables or wireless signals so they can exchange information and share resources.",
        why: "Without networks, you would have to copy files onto a USB flash drive and walk across the room ('sneakernet') just to print a document or share a photo. Networks make instant messaging, cloud storage, video streaming, and shared company databases possible.",
        how: "Instead of sending an entire movie or webpage in one giant uninterrupted stream (like an old telephone call), modern networks slice data into small, labeled chunks called packets. Each packet travels across cables or Wi-Fi and is reassembled cleanly at the destination.",
        realWorld: "At home, your phone, laptop, smart TV, and printer all join one local network via your Wi-Fi router. At an office, hundreds of computers share central file servers, VoIP phones, and fast Internet links.",
        commonMistakes: "Thinking 'no Internet' means 'no network'. Even if your Internet provider's cable outside is cut, your home Wi-Fi or office network still works locally for printing or sharing files between nearby computers!",
        theory: [
          "How did we get here? In 1969, researchers built ARPANET to connect four university computers using 'packet switching' so messages could route around broken lines. In the 1970s-1980s, Ethernet (wired office cables) and TCP/IP (universal addressing rules, 1983) standardized networking so any brand of computer could talk to any other.",
          "Today, the exact same principles scale from two devices in your living room (a Home LAN) up to hyperscale Data Centers housing tens of thousands of servers."
        ],
        techDeepDive: [
          { label: "Packet Switching vs Circuit Switching", detail: "Old telephone systems reserved a dedicated wire per call (Circuit Switching). Data networks share links dynamically per packet (Packet Switching / statistical multiplexing), giving bursty web traffic near-full link speed." },
          { label: "Store-and-Forward Queuing", detail: "Each network hop briefly receives a packet, reads its address, and forwards it out the next link." }
        ]
      },
      {
        title: "Network Sizes, Wired vs Wireless & Communication Models",
        analogy: "Think of geographic reach like travel: PAN is reaching across your desk, LAN is walking inside one building, MAN is driving across a city, and WAN is flying across countries.",
        what: "Networks are grouped by size (PAN, LAN, WLAN, MAN, WAN), by physical connection (Wired Ethernet/Fiber vs Wireless Wi-Fi/Cellular), and by how devices share work (Client-Server vs Peer-to-Peer).",
        why: "A tiny home setup only needs one Wi-Fi router, whereas a multinational bank needs high-speed fiber LANs inside each building connected by WAN circuits across continents.",
        how: "Click through each sub-topic below to explore every category in detail without any jargon overload:",
        realWorld: "Most modern offices mix Client-Server (employees log into central email/file servers) with both Wired (desktops, ceiling APs, servers) and Wireless (laptops, smartphones).",
        commonMistakes: "Assuming wireless offices have no cables! Every ceiling Wi-Fi Access Point still needs a wired Ethernet cable running back to a switch in the closet.",
        subTopics: [
          {
            name: "Wired vs Wireless",
            theory: [
              "Wired networks send electrical signals over copper Ethernet cables (like Cat6) or light pulses over glass fiber-optic cables. Wireless networks send radio waves through the air (Wi-Fi, Bluetooth, 5G).",
              "Wired connections give steady, interference-free speeds, can carry electrical power (PoE) to cameras/APs, and are physically harder to eavesdrop on. Wireless gives total mobility for phones and laptops, though walls, distance, and neighboring Wi-Fi reduce speed."
            ],
            analogy: "Wired is a private underground subway tunnel; Wireless is speaking across a crowded room.",
            example: "Gaming PCs and office servers plug into wired Gigabit Ethernet; laptops and phones roam freely on Wi-Fi."
          },
          {
            name: "Client-Server vs Peer-to-Peer",
            theory: [
              "In Client-Server architecture, powerful dedicated Servers stay online 24/7 hosting websites, files, or logins, while Clients (your browser or phone app) request what they need.",
              "In Peer-to-Peer (P2P) architecture, there is no central boss: every computer acts as both a client and a server, sharing files directly with peers."
            ],
            analogy: "Client-Server is ordering food from a restaurant kitchen; Peer-to-Peer is a potluck dinner where every guest both brings and shares dishes.",
            example: "Opening YouTube or company email is Client-Server; AirDrop / local Windows Nearby Sharing between two laptops is Peer-to-Peer."
          },
          {
            name: "PAN, LAN, WLAN, MAN & WAN",
            theory: [
              "PAN (Personal Area Network, ~10m) links personal gadgets like Bluetooth headphones to your phone. LAN (Local Area Network) connects devices in one home, school, or office building; WLAN is simply a wireless LAN (Wi-Fi).",
              "MAN (Metropolitan Area Network) spans a city (such as connecting city halls or hospital campuses via metro fiber). WAN (Wide Area Network) connects distant LANs across countries and oceans - the Internet itself is the world's largest WAN."
            ],
            example: "Bluetooth earbuds (PAN) -> Home Wi-Fi (WLAN) -> City ISP fiber ring (MAN) -> Global Internet (WAN)."
          },
          {
            name: "Topologies (Star, Mesh, Ring, Bus)",
            theory: [
              "A topology is the shape of how devices are wired. Today's Star topology plugs every computer into a central Switch: if one cable is unplugged, only that one computer loses connection.",
              "Mesh topology connects core devices with multiple backup paths (`N*(N-1)/2` links in a Full Mesh) so traffic reroutes automatically if a cable is cut. Ring connects devices in a loop, and legacy Bus shared one single main cable (if it broke, everyone went offline)."
            ],
            example: "Office floors use Star topology (easy to wire and troubleshoot); Data Centers and ISP cores use Mesh / Spine-Leaf for zero single points of failure."
          }
        ],
        workedExample: {
          title: "Calculating Links Needed in Star vs Full Mesh",
          steps: [
            "Suppose you want to connect N = 8 switches or routers together.",
            "Star Topology (1 central hub): N - 1 = 7 cables (cheap, simple, but the center is a single point of failure).",
            "Full Mesh Topology: N * (N - 1) / 2 = 8 * 7 / 2 = 28 cables (survives multiple cable cuts, expensive to wire).",
            "Real-world compromise: Partial Mesh or Dual-Homed Spine-Leaf gives redundant backup paths without wiring every single pair."
          ]
        },
        table: {
          headers: ["Scope", "Span", "Everyday Examples", "Typical Speed"],
          rows: [
            ["PAN", "1-10 meters", "Bluetooth earbuds, smartwatch, NFC", "1-50 Mbps"],
            ["LAN / WLAN", "Home / Office / Campus", "Ethernet cables, office switches, Wi-Fi", "100 Mbps - 100 Gbps"],
            ["MAN", "City-wide (5-50 km)", "City transit, municipal fiber rings", "10 Gbps - 400 Gbps"],
            ["WAN", "Global", "Branch-to-HQ links, the Internet", "100 Mbps - 100 Gbps+"]
          ]
        }
      },
      {
        title: "Core Network Devices You See Everywhere",
        analogy: "A Switch is an apartment mailroom sorting letters to each door; a Router is the city post office sending letters between neighborhoods; an Access Point is a wireless megaphone bridging airwaves to the wired mailroom.",
        what: "Four everyday devices build almost every network: the Modem/ONT (connects to your Internet provider's line), the Switch (connects many wired devices together locally), the Wireless Access Point (creates Wi-Fi), and the Router (connects different networks and acts as the gateway to the Internet, often alongside a Firewall for security).",
        why: "Each device solves one clear job cleanly. Keeping local traffic inside a Switch keeps speeds fast, while letting a Router handle traffic leaving your building keeps paths organized.",
        how: "At home, your ISP's 'Wi-Fi Router' actually packs a Switch, an Access Point, a Router, and a basic Firewall into one plastic box! In offices and Data Centers, those roles are separated into dedicated rack-mounted switches, ceiling Access Points, and enterprise firewalls.",
        realWorld: "Data Center & Enterprise example: Employees plug into floor Access Switches -> fiber uplinks connect to Core Switches -> Perimeter Firewall & Router connect safely to dual ISPs and cloud servers.",
        commonMistakes: "Confusing a Modem with a Router, or plugging a cheap unmanaged home splitter into an office wall jack (which can break office security and loop protection).",
        techDeepDive: [
          { label: "Control Plane vs Data Plane (Under the Hood)", detail: "Enterprise switches and routers separate their management CPU (Control Plane: learns routes and manages CLI) from high-speed hardware chips (ASICs/TCAM Data Plane) that forward billions of bits per second." }
        ],
        cliTitle: "Inspecting Your Windows Network Adapters & Neighbors",
        cliExample: "PS C:\\> Get-NetAdapter | Select-Object Name, Status, MacAddress, LinkSpeed\nName       Status  MacAddress         LinkSpeed\n----       ------  ----------         ---------\nEthernet   Up      3C-22-FB-91-04-A2  1 Gbps\nWi-Fi      Up      A4-83-E7-22-19-01  866.7 Mbps"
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
        ],
        subTopics: [
          {
            name: "Nodes & Hosts",
            theory: [
              "A Node is any active device connected to a network (router, switch, firewall, printer, laptop, server). Every device that participates in forwarding or consuming traffic is a node.",
              "A Host is specifically an end-user or server device with a configured IP address that originates or receives application traffic (laptops, phones, web servers, printers). Switches are nodes, but pure Layer 2 switches are not hosts for user traffic."
            ],
            analogy: "Every junction and house on a city road map is a Node; houses with a mailing address are Hosts.",
            example: "A 24-port switch connecting 20 PCs and 1 router has 22 Nodes total, of which the 20 PCs (and the router's management IP) act as Hosts.",
            exercise: "List 4 nodes in your home right now and mark which ones are Hosts."
          },
          {
            name: "Clients & Servers",
            theory: [
              "A Client is a program or device that initiates a request for data or a service (your web browser, Outlook, Spotify). A Server is a program or machine listening passively on a known port to fulfill requests (a web server, SQL database, file share).",
              "Importantly, 'client' and 'server' are software roles, not permanent hardware labels: your Windows PC acts as a Client when browsing the web, and as a Server if you share a folder or run a local web dev server."
            ],
            analogy: "A diner ordering from a menu is the Client; the kitchen waiting for orders is the Server.",
            example: "When Windows boots, the DHCP Client service requests an IP address from the company's DHCP Server."
          },
          {
            name: "Network Interfaces (NICs)",
            theory: [
              "A Network Interface Card (NIC) is the hardware (or virtualized) adapter that converts digital bytes in OS memory into electrical voltages, optical light pulses, or Wi-Fi radio waves.",
              "Every physical NIC has a unique 48-bit MAC address and can be assigned one or more IP addresses. Servers often have 2-4 NICs bonded for redundancy or connected to separate VLANs."
            ],
            example: "Run `Get-NetAdapter` in Windows PowerShell to see your Ethernet, Wi-Fi, Bluetooth, and virtual VPN NICs."
          },
          {
            name: "MAC Addresses",
            theory: [
              "A MAC (Media Access Control) address is a 48-bit (12-hex-digit) hardware identifier used for local Layer 2 delivery on a single LAN segment (e.g., `3C:22:FB:91:04:A2`).",
              "The first 24 bits (OUI) identify the vendor (Intel, Apple, Cisco); the last 24 bits identify the specific card. Switches read MAC addresses to forward Ethernet frames to the exact right port."
            ],
            troubleshoot: "MAC addresses only work inside one local network; they never cross routers onto the Internet."
          }
        ]
      },
      {
        title: "MAC vs IP vs Ports & Protocol Data Units (PDUs)",
        analogy: "Sending an office parcel: Port = internal desk/department (Suite 443 = Web), IP = building street address (never changes across cities), MAC = courier truck license plate (changes at every transfer hub).",
        what: "Networking separates identity across three layers: Layer 2 MAC (local link delivery), Layer 3 IP (end-to-end global routing), and Layer 4 Port (16-bit process multiplexing, 0-65535). Each layer wraps data into its own PDU: Bits (L1), Frame (L2), Packet (L3), Segment (TCP L4) / Datagram (UDP L4).",
        why: "A flat MAC-only Internet is impossible because routers cannot store 10 billion flat hardware IDs; hierarchical IP prefixes aggregate millions of hosts, while ports let one IP serve thousands of simultaneous apps.",
        how: "The OS kernel tracks active connections by a **5-Tuple**: `(Transport Protocol, Src IP, Src Port, Dst IP, Dst Port)`. When you open 5 browser tabs to `https://93.184.216.34:443`, each tab gets a distinct ephemeral Source Port (e.g. `54101`-`54105`) so returning packets route to the exact right tab.",
        realWorld: "Check all active sockets and their owning Windows processes with `netstat -ano` (CMD) or `Get-NetTCPConnection` (PowerShell).",
        commonMistakes: "Using 'packet' loosely when diagnosing a Layer 2 CRC error. CRC/FCS drops happen to Layer 2 Frames on a switch port before the Layer 3 IP Packet is ever inspected.",
        subTopics: [
          {
            name: "IP Addresses",
            theory: [
              "An IP address is a logical, hierarchical address assigned by an admin or DHCP (e.g., `192.168.1.50` in IPv4 or `2001:db8::1` in IPv6). Unlike MAC addresses, IP addresses contain a Network ID and a Host ID.",
              "Because IPs are hierarchical (like Country + City + Street), routers across the globe can forward packets to your network without memorizing billions of individual devices."
            ],
            example: "Your laptop keeps its same factory MAC address forever, but gets a different IP address at home (`192.168.1.50`), at a cafe (`172.20.10.4`), and at the office (`10.10.10.25`)."
          },
          {
            name: "Ports & Protocols",
            theory: [
              "A Protocol is a formal set of rules defining message format, timing, and error handling (like HTTP, TCP, IP, Ethernet). A Port Number (0-65535) is a 16-bit number identifying which specific application process on a host should receive incoming data.",
              "Together, `(Protocol, SrcIP, SrcPort, DstIP, DstPort)` form a 5-tuple socket that lets one server IP run Web (443), SSH (22), and DNS (53) at the same time."
            ],
            example: "Port 443 = HTTPS web, Port 22 = SSH, Port 53 = DNS, Port 3389 = Windows RDP."
          },
          {
            name: "Frames, Packets, Segments & Datagrams",
            theory: [
              "Each layer of the network stack names its Protocol Data Unit (PDU) differently so engineers know which header is being processed:",
              "Segment = Layer 4 TCP unit (adds ports & sequence numbers). Datagram = Layer 4 UDP unit (lightweight 8-byte header). Packet = Layer 3 IP unit (adds Src/Dst IP & TTL). Frame = Layer 2 Ethernet unit (adds Src/Dst MAC & CRC error-check trailer)."
            ],
            analogy: "Segment is the packed box, Packet is the box with a city shipping label, and Frame is the local delivery van carrying it to the next corner."
          }
        ]
      },
      {
        title: "Performance Physics: Bandwidth, Throughput, Latency, Jitter & Duplex",
        analogy: "Bandwidth is the width of a 4-lane highway; Throughput is actual cars delivered per minute; Latency is trip time; Jitter is erratic spacing between arrivals.",
        what: "Bandwidth is raw physical bit rate (bps). Throughput (and application Goodput) is actual payload delivered per second after L2-L4 headers, retransmissions, and window limits. Latency (one-way or RTT) is total delay; Jitter is inter-packet delay variation; Packet Loss is % of dropped frames/packets.",
        why: "High bandwidth does not cure high latency or jitter: a 1 Gbps geostationary satellite link (600 ms RTT) still feels sluggish for SSH or gaming, and 40 ms jitter breaks VoIP audio.",
        how: "Total one-way delay = `Serialization (Size / Bandwidth) + Propagation (Distance / SignalSpeed) + Queuing + Processing`. In silica fiber, light travels at `~204,000 km/s` (`~4.9 us/km`). Full Duplex uses separate TX/RX channels for simultaneous bidirectional flow (0 collisions), whereas Half Duplex (legacy hubs, Wi-Fi RF) allows only one transmitter at a time.",
        realWorld: "VoIP SLA targets: One-way latency < 150 ms, Jitter < 30 ms, Loss < 1%. A duplex mismatch (one side Full, one side Half) triggers late collisions and collapses a 1G/100M link to ~1-3 Mbps.",
        commonMistakes: "Ignoring the Bandwidth-Delay Product (BDP). Even with 0% loss, a 64 KB TCP window over a 100 ms link caps throughput at ~5.24 Mbps regardless of whether the link is 100M or 10G!",
        subTopics: [
          {
            name: "Bandwidth vs Throughput",
            theory: [
              "Bandwidth is the theoretical maximum bit rate of a link (e.g., 1,000 Mbps on Gigabit Ethernet). Throughput is the actual rate of successful data delivery measured in real life.",
              "Throughput is always lower than Bandwidth due to protocol headers (Ethernet/IP/TCP overhead), Wi-Fi half-duplex contention, packet loss retransmissions, and TCP window limits."
            ],
            example: "A 1 Gbps Ethernet link typically delivers ~941 Mbps max TCP payload goodput; a 1 Gbps Wi-Fi 6 link often delivers ~500-700 Mbps real throughput."
          },
          {
            name: "Latency, Jitter & Packet Loss",
            theory: [
              "Latency (often measured as Round-Trip Time, RTT) is the time in milliseconds for a packet to go from source to destination and back. Jitter is the variation in arrival delay between consecutive packets.",
              "Packet Loss is the % of packets dropped before arriving (from damaged cables, RF noise, or full router buffers). High jitter (>30 ms) makes VoIP audio sound choppy; even 1-2% packet loss slashes TCP throughput dramatically."
            ],
            exercise: "Run `ping -n 10 1.1.1.1` on Windows CMD and inspect the min/avg/max RTT (jitter is the spread between min and max) and loss %."
          },
          {
            name: "Full Duplex vs Half Duplex",
            theory: [
              "Full Duplex allows a device to send and receive simultaneously on separate wire pairs (or fiber strands), achieving 0 collisions and full bidirectional capacity.",
              "Half Duplex only allows one device to transmit at a time (like a walkie-talkie). Wi-Fi radio waves are always Half Duplex (CSMA/CA), whereas modern switched Ethernet is Full Duplex."
            ],
            troubleshoot: "A duplex mismatch (one port Full, one Half) causes late collisions and drops a 1G link to ~2 Mbps!"
          }
        ],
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
        subTopics: [
          {
            name: "L7 Application",
            theory: [
              "Layer 7 is closest to the end user. It does NOT mean Chrome or Outlook themselves; it means the network protocols those apps call (HTTP/HTTPS, DNS, DHCP, SMTP, SSH, SNMP).",
              "It identifies communication partners, checks resource availability, and formats application requests (such as `GET /index.html`)."
            ],
            example: "HTTP 404/500 errors, DNS `NXDOMAIN`, and SMTP bounce messages are Layer 7 issues.",
            troubleshoot: "Test with `Resolve-DnsName` (DNS) or browser DevTools Network tab (HTTP status codes)."
          },
          {
            name: "L6 Presentation",
            theory: [
              "Layer 6 acts as the translator and security wrapper. It ensures data sent by one system can be read by another regardless of internal architecture.",
              "Key duties: character encoding (UTF-8, ASCII), data serialization/formatting (JSON, XML, JPEG), compression (Gzip, Brotli), and cryptographic encryption/decryption (TLS/SSL)."
            ],
            example: "When your browser negotiates TLS 1.3 cipher suites and verifies an X.509 certificate before sending HTTPS data, that maps to Presentation."
          },
          {
            name: "L5 Session",
            theory: [
              "Layer 5 establishes, manages, synchronizes (checkpoints), and terminates logical conversations ('sessions') between two applications.",
              "If a large file transfer or RPC call drops mid-stream, session checkpoints allow resuming rather than restarting from byte 0."
            ],
            example: "NetBIOS sessions, Windows SMB file share sessions, SIP call setups, and SQL database sessions."
          },
          {
            name: "L4 Transport",
            theory: [
              "Layer 4 provides end-to-end process-to-process delivery using 16-bit port numbers (0-65535). PDU: Segment (TCP) or Datagram (UDP).",
              "TCP guarantees reliable, ordered delivery with sequence numbers, ACKs, retransmissions, and flow/congestion control. UDP sends lightweight 8-byte datagrams with minimal delay for DNS, DHCP, and VoIP."
            ],
            troubleshoot: "Blocked firewall ports, TCP `RST` (Connection Refused), and slow retransmissions live at Layer 4."
          },
          {
            name: "L3 Network",
            theory: [
              "Layer 3 provides logical addressing (IPv4/IPv6) and path selection (routing) across interconnected networks. PDU: Packet.",
              "Routers inspect the destination IP against their routing table (Longest Prefix Match), decrement TTL by 1, and forward packets hop-by-hop toward the destination subnet."
            ],
            troubleshoot: "Wrong subnet mask, missing default gateway, `TTL Expired in Transit`, or missing return routes."
          },
          {
            name: "L2 Data Link",
            theory: [
              "Layer 2 delivers frames hop-by-hop across a single local link using 48-bit MAC addresses and detects transmission errors via a 32-bit CRC Frame Check Sequence (FCS). PDU: Frame.",
              "Subdivided into LLC (Logical Link Control, 802.2) and MAC (Media Access Control, 802.3 Ethernet / 802.11 Wi-Fi). Switches, Bridges, NICs, and APs operate here."
            ],
            troubleshoot: "Duplex mismatch, wrong VLAN, bad MAC table entry, or CRC frame errors."
          },
          {
            name: "L1 Physical",
            theory: [
              "Layer 1 defines the physical medium and raw bit signaling (PDU: Bits): electrical voltages on Cat6a copper, infrared laser pulses in single-mode/multimode fiber, or RF waves on Wi-Fi.",
              "Specifies cable pinouts, connectors (RJ-45, LC fiber), SFP transceivers, bit rates, and line coding (PAM-5, NRZ)."
            ],
            troubleshoot: "Unplugged patch cable, no link light, dirty fiber connector, or weak Wi-Fi signal."
          }
        ],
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
        subTopics: [
          {
            name: "VLANs, Access & 802.1Q Trunks",
            theory: [
              "A VLAN (Virtual LAN) partitions one physical switch into multiple isolated Layer 2 broadcast domains. Access ports carry 1 untagged VLAN to an endpoint; Trunk ports carry many VLANs between switches by inserting a 4-byte 802.1Q tag (TPID `0x8100` + 12-bit VLAN ID 1-4094).",
              "One VLAN on a trunk (the Native VLAN) travels untagged. Always change Native VLAN away from default VLAN 1 to an unused VLAN (e.g., 999) on both ends of a trunk to prevent mismatch leaks."
            ],
            example: "HR (VLAN 20) and Finance (VLAN 30) share the same floor switch hardware, yet Finance ARP broadcasts never reach HR PCs."
          },
          {
            name: "STP vs RSTP (Loop Prevention)",
            theory: [
              "Redundant switch cables create physical loops. Because Ethernet has no TTL counter, a single broadcast frame loops forever, saturating 100% bandwidth and CPU in milliseconds (Broadcast Storm).",
              "Classic STP (802.1D) takes 30-50 seconds to converge (Blocking -> Listening -> Learning -> Forwarding). Rapid STP (802.1w) simplifies states to Discarding -> Learning -> Forwarding and converges in <1-2 seconds using active Proposal/Agreement handshakes."
            ],
            troubleshoot: "Check `show spanning-tree` to verify which switch is Root Bridge and which uplink port is `BLK` (Alternate/Discarding)."
          },
          {
            name: "LACP & Port Security",
            theory: [
              "LACP (IEEE 802.3ad) dynamically negotiates and bundles 2 to 8 physical links into one logical Port-Channel, increasing aggregate bandwidth and surviving single-cable failures without STP recalculation.",
              "Port Security restricts which MAC addresses (and how many, e.g. `maximum 2`) can connect to an access port, preventing rogue switches or MAC flooding attacks."
            ],
            example: "Dual 10G fiber uplinks bonded via LACP give 20 Gbps aggregate capacity with sub-second hardware failover."
          }
        ],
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
