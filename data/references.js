/* ==========================================================================
   NetSphere Academy - References, Cheat Sheets, Real-World Scenarios & Exams
   ========================================================================== */
window.NetPortal = window.NetPortal || {};

window.NetPortal.Sections = [
  {
    id: "sec1",
    badge: "Path 1 | 12 Modules",
    title: "Master Computer Networking",
    subtitle: "From zero networking knowledge to CCNA/CCNP-ready routing, switching, transport, wireless, security, and troubleshooting."
  },
  {
    id: "sec2",
    badge: "Path 2 | 6 Modules",
    title: "How The Internet Works",
    subtitle: "From your device to the world: ISPs, IXPs, undersea fiber optics, BGP routing, DNS hierarchy, TLS, and modern web delivery."
  },
  {
    id: "sec3",
    badge: "Path 3 | 10 Modules",
    title: "Enterprise Network Engineering",
    subtitle: "Real corporate infrastructure: 3-tier & Spine-Leaf fabrics, VLAN segmentation, HSRP/VRRP, NGFWs, SD-WAN, Cloud VPCs, and NOC operations."
  }
];

window.NetPortal.Ports = [
  { port: "20 / 21", proto: "TCP", service: "FTP", encrypted: "No", desc: "Legacy file transfer (Control 21, Data 20) - cleartext credentials" },
  { port: "22", proto: "TCP", service: "SSH / SFTP / SCP", encrypted: "Yes", desc: "Encrypted remote terminal CLI and secure file transfer" },
  { port: "23", proto: "TCP", service: "Telnet", encrypted: "No", desc: "Legacy unencrypted remote terminal - disable in production" },
  { port: "25", proto: "TCP", service: "SMTP", encrypted: "Optional", desc: "Mail transfer between mail servers (relay)" },
  { port: "49", proto: "TCP", service: "TACACS+", encrypted: "Yes", desc: "Cisco/Enterprise device admin AAA (full payload encrypted)" },
  { port: "53", proto: "UDP / TCP", service: "DNS", encrypted: "No", desc: "Domain resolution (UDP queries; TCP zone transfers & >512B DNSSEC)" },
  { port: "67 / 68", proto: "UDP", service: "DHCP", encrypted: "No", desc: "Dynamic IP configuration (67 Server, 68 Client)" },
  { port: "69", proto: "UDP", service: "TFTP", encrypted: "No", desc: "Trivial file transfer for PXE boot & legacy switch firmware" },
  { port: "80", proto: "TCP", service: "HTTP", encrypted: "No", desc: "Unencrypted web traffic (typically redirected 301 -> 443)" },
  { port: "123", proto: "UDP", service: "NTP", encrypted: "Auth opt.", desc: "Precision clock synchronization across infrastructure" },
  { port: "143 / 993", proto: "TCP", service: "IMAP / IMAPS", encrypted: "993 TLS", desc: "Synchronized email client mailbox access" },
  { port: "161 / 162", proto: "UDP", service: "SNMP / Traps", encrypted: "v3 Yes", desc: "Network monitoring polling (161) and async alerts/traps (162)" },
  { port: "179", proto: "TCP", service: "BGP", encrypted: "TCP-AO/MD5", desc: "Border Gateway Protocol inter-AS & EVPN routing" },
  { port: "389 / 636", proto: "TCP", service: "LDAP / LDAPS", encrypted: "636 TLS", desc: "Directory queries (Active Directory / OpenLDAP)" },
  { port: "443", proto: "TCP / UDP", service: "HTTPS / QUIC (HTTP/3)", encrypted: "Yes (TLS)", desc: "Encrypted Web, REST APIs, DoH, and TLS VPNs" },
  { port: "445", proto: "TCP", service: "SMB", encrypted: "v3 opt.", desc: "Windows file sharing - block across untrusted WAN/Internet!" },
  { port: "500 / 4500", proto: "UDP", service: "IKEv2 / NAT-T", encrypted: "Yes", desc: "IPsec VPN key negotiation and NAT Traversal encapsulation" },
  { port: "514 / 6514", proto: "UDP / TCP", service: "Syslog / TLS", encrypted: "6514 TLS", desc: "Centralized device logging to SIEM/collector" },
  { port: "587", proto: "TCP", service: "SMTP Submission", encrypted: "STARTTLS", desc: "Authenticated client email submission" },
  { port: "853", proto: "TCP", service: "DoT", encrypted: "Yes (TLS)", desc: "DNS over TLS privacy-preserving name resolution" },
  { port: "1812 / 1813", proto: "UDP", service: "RADIUS", encrypted: "Pwd only", desc: "802.1X Wi-Fi/NAC/VPN Authentication & Accounting" },
  { port: "3389", proto: "TCP / UDP", service: "RDP", encrypted: "TLS", desc: "Windows Remote Desktop - never expose directly to Internet" },
  { port: "4789", proto: "UDP", service: "VXLAN", encrypted: "No (Overlay)", desc: "Data Center L2-over-L3 overlay encapsulation" }
];

window.NetPortal.Protocols = [
  { name: "ARP", layer: "L2/L3", transport: "EtherType 0x0806", desc: "Resolves local IPv4 address -> 48-bit MAC address via broadcast request + unicast reply." },
  { name: "BGP-4", layer: "L7 (Routing)", transport: "TCP 179", desc: "Path-vector routing protocol exchanging prefixes and AS_PATH policies across the Internet & EVPN." },
  { name: "DHCP", layer: "L7", transport: "UDP 67/68", desc: "Assigns IPv4 leases, masks, gateways, and DNS via Discover-Offer-Request-Acknowledge (DORA)." },
  { name: "DNS", layer: "L7", transport: "UDP/TCP 53", desc: "Hierarchical distributed naming system (Root -> TLD -> Authoritative) resolving hostnames to IPs." },
  { name: "802.1Q", layer: "L2", transport: "Ethernet Tag", desc: "Inserts 4-byte VLAN tag (12-bit VID 1-4094) onto trunk frames to multiplex VLANs." },
  { name: "802.1X", layer: "L2", transport: "EAPOL + RADIUS", desc: "Port-based Network Access Control authenticating endpoints before opening switch/Wi-Fi access." },
  { name: "ICMP / ICMPv6", layer: "L3", transport: "IP Proto 1 / 58", desc: "Diagnostics & control errors (Echo Ping, TTL Exceeded, Unreachable, IPv6 NDP)." },
  { name: "IPsec (ESP/IKE)", layer: "L3", transport: "IP 50 / UDP 500", desc: "Encrypts and authenticates IP packets for Site-to-Site WAN VPN tunnels." },
  { name: "LACP (802.3ad)", layer: "L2", transport: "Ethernet", desc: "Negotiates and monitors multi-link Ethernet Port-Channels for aggregation and failover." },
  { name: "OSPF", layer: "L3", transport: "IP Proto 89", desc: "Link-State IGP using LSAs and Dijkstra SPF cost metrics inside enterprise campuses." },
  { name: "RSTP (802.1w)", layer: "L2", transport: "BPDU", desc: "Fast-converging Spanning Tree preventing Layer 2 loops in redundant switch topologies." },
  { name: "TLS 1.3", layer: "L6", transport: "Over TCP (or QUIC)", desc: "1-RTT cryptographic handshake delivering confidentiality, integrity, and X.509 server authentication." },
  { name: "VXLAN", layer: "Overlay", transport: "UDP 4789", desc: "Encapsulates L2 Ethernet frames over L3 Spine-Leaf Data Center networks (16M VNIs)." }
];

window.NetPortal.Devices = [
  { name: "Managed L2 Switch", layer: "Layer 2", purpose: "Learns MAC addresses into CAM table, isolates collision domains per port, segments VLANs with 802.1Q & RSTP." },
  { name: "Layer 3 (Multilayer) Switch", layer: "Layer 2 + 3", purpose: "Combines wire-speed ASIC Ethernet switching with SVI Inter-VLAN routing, OSPF, and HSRP/VRRP." },
  { name: "Router / WAN Edge", layer: "Layer 3", purpose: "Interconnects distinct IP networks using Routing Tables, Longest Prefix Match, BGP/OSPF, and WAN circuits." },
  { name: "Next-Gen Firewall (NGFW)", layer: "Layer 3-7", purpose: "Enforces Zone policies, Stateful Session inspection, App-ID, IPS signatures, NAT/PAT, and IPsec/TLS VPNs." },
  { name: "Wireless AP & WLC", layer: "Layer 1-2", purpose: "Bridges 802.11 RF clients onto wired Ethernet VLANs; WLC centrally tunes channels, power, and 802.1X." },
  { name: "Load Balancer / Reverse Proxy", layer: "Layer 4-7", purpose: "Terminates TLS, runs health probes, and distributes client traffic across healthy backend servers." }
];

window.NetPortal.TroubleshootingRef = [
  { symptom: "APIPA IP (169.254.x.x)", layer: "L2 / DHCP", cause: "Wrong switch VLAN, missing `ip helper-address`, exhausted DHCP pool, or unplugged cable.", commands: "ipconfig /all, show vlan brief, show ip dhcp pool" },
  { symptom: "Can ping 1.1.1.1, cannot open websites", layer: "L7 DNS", cause: "Broken DNS server IP, blocked UDP/TCP 53, or expired internal DNS forwarder.", commands: "Resolve-DnsName example.com, nslookup, ipconfig /displaydns" },
  { symptom: "Slow 2 Mbps on 1G link + Late Collisions", layer: "L1 / L2", cause: "Duplex mismatch (one side hardcoded Full, peer Auto -> Half Duplex).", commands: "show interface status, Get-NetAdapter | fl LinkSpeed,FullDuplex" },
  { symptom: "Small pings/SSH work, HTTPS transfers hang", layer: "L3 MTU", cause: "IPsec/GRE/VXLAN tunnel shrunk MTU below 1500 and PMTUD ICMP Fragmentation Needed is blocked.", commands: "ping -f -l 1472 <ip>" },
  { symptom: "TCP SYN sent, no SYN-ACK or stalls mid-stream", layer: "L3 / FW", cause: "Firewall rule drop, service not listening, or asymmetric routing bypassing stateful firewall.", commands: "tracert -d, netstat -ano, pktmon / Wireshark" }
];

window.NetPortal.Scenarios = [
  {
    id: "sc-internal-app",
    title: "1. Company Employee Accesses Internal ERP Application",
    tags: ["Campus LAN", "VLANs", "DNS", "ISFW"],
    summary: "Employee on VLAN 10 (IT) opens `https://erp.corp.local` hosted in VLAN 60 (Servers).",
    diagram: "Laptop (10.10.10.25, V10) -> Access SW -> Dist L3 SVI (.10.1) -> Internal FW -> Server SW (V60) -> ERP (10.10.60.50:443)",
    steps: [
      "Laptop queries Internal AD DNS (`10.10.60.10`) for `erp.corp.local` -> gets `10.10.60.50`.",
      "Subnet mask `/24` indicates `.60.50` is remote; Laptop ARPs for HSRP gateway `10.10.10.1`.",
      "Access switch tags frame `VLAN 10` over 802.1Q trunk to Distribution switch.",
      "Distribution routes packet across Internal Segmentation Firewall checking `Corp-Trust -> DC-Servers:443`.",
      "ERP server receives TCP/TLS 1.3 connection and serves authenticated dashboard."
    ],
    troubleshoot: "Verify internal DNS A record, HSRP active gateway, ACL/ISFW policy on port 443, and ERP service listening state."
  },
  {
    id: "sc-same-vlan",
    title: "2. Two Computers Communicating in the Same VLAN",
    tags: ["Layer 2", "ARP", "CAM Table"],
    summary: "PC-1 (`10.10.10.11`) transfers a file directly to PC-2 (`10.10.10.12`) inside VLAN 10.",
    diagram: "PC-1 (VLAN 10) -> Access Switch (CAM Lookup) -> PC-2 (VLAN 10) [Never touches Router!]",
    steps: [
      "PC-1 bitwise-ANDs `10.10.10.12` with `/24` -> sees same subnet (`10.10.10.0/24`).",
      "PC-1 broadcasts ARP Request `Who has 10.10.10.12?` inside VLAN 10 only.",
      "Switch learns PC-1 MAC on `Gi0/1`, floods ARP inside VLAN 10; PC-2 replies unicast.",
      "Switch learns PC-2 MAC on `Gi0/2` and switches all subsequent frames directly at wire speed."
    ],
    troubleshoot: "If same-VLAN hosts can't talk: check OS host firewall (Windows Defender ICMP/SMB), Port Isolation / Private VLAN, or wrong access VLAN."
  },
  {
    id: "sc-diff-vlan",
    title: "3. Two Computers in Different VLANs Communicating",
    tags: ["802.1Q", "Inter-VLAN", "SVI"],
    summary: "Engineering PC (VLAN 40, `10.10.40.15`) connects to Build Server (VLAN 60, `10.10.60.20`).",
    diagram: "Eng PC (V40) -> Access SW (Trunk 802.1Q) -> L3 Dist Switch (SVI V40 -> SVI V60) -> Server SW (V60)",
    steps: [
      "Eng PC sees `10.10.60.20` is remote and sends frame to its Default Gateway `10.10.40.1`.",
      "L2 frame travels up 802.1Q trunk tagged `VID 40`.",
      "L3 Switch strips `VID 40` at SVI Vlan40, routes IP packet to SVI Vlan60, checks ACLs, ARPs for `.60.20`, and tags `VID 60` toward Server."
    ],
    troubleshoot: "Check `switchport trunk allowed vlan` includes both 40 and 60, SVI is `up/up`, and `ip routing` is enabled."
  },
  {
    id: "sc-branch-hq",
    title: "4. Branch Office Connects to Headquarters",
    tags: ["SD-WAN", "IPsec", "BGP/OSPF"],
    summary: "Dallas Branch (`10.80.1.0/24`) accesses HQ file server (`10.10.60.50`) over encrypted SD-WAN/IPsec.",
    diagram: "Branch PC -> Branch SD-WAN Edge -> [IPsec ESP Tunnel over DIA/MPLS] -> HQ Hub Edge -> HQ Core -> Server",
    steps: [
      "Branch SD-WAN Edge holds BGP/Overlay route for `10.10.0.0/16` pointing to HQ Tunnel.",
      "Edge encapsulates inner IP packet inside IPsec ESP (AES-GCM encrypted) over best SLA underlay (DIA vs MPLS).",
      "HQ Hub decrypts ESP, verifies Zone policy, and forwards via OSPF to `10.10.60.50`."
    ],
    troubleshoot: "Check IPsec Phase 1/2 IKEv2 SA status, tunnel MTU/TCP-MSS clamping (1360 bytes), and bidirectional routes."
  },
  {
    id: "sc-cloud-app",
    title: "5. User Accesses a Cloud-Hosted Application (AWS/Azure)",
    tags: ["Cloud VPC", "ALB", "Security Group"],
    summary: "User connects to `https://app.company.com` hosted in AWS Private Subnets behind an ALB.",
    diagram: "User -> Internet -> Cloud DNS (Route53) -> IGW -> Public Subnet (ALB) -> Private Subnet (ECS/EC2) -> RDS DB",
    steps: [
      "DNS resolves `app.company.com` to AWS ALB public Anycast/ELB IP.",
      "IGW forwards TCP/443 packet to ALB in Public Subnet; ALB Security Group permits `0.0.0.0/0:443`.",
      "ALB terminates TLS 1.3 and proxies request to Private App Subnet (`10.100.2.x:8080`).",
      "Private App Security Group only permits port 8080 FROM the ALB Security Group ID!"
    ],
    troubleshoot: "Verify IGW route `0.0.0.0/0` on Public Subnet, ALB Target Group Health Checks, and Security Group chaining."
  },
  {
    id: "sc-corp-internet",
    title: "6. How a Company Connects to the Internet",
    tags: ["Dual ISP", "BGP", "PAT/NAT"],
    summary: "Enterprise HQ runs dual-homed BGP edge routers + HA Firewalls to two independent ISPs.",
    diagram: "Campus LAN -> HA Perimeter FW (PAT) -> Dual Edge BGP Routers -> ISP-A (AS 174) & ISP-B (AS 3356)",
    steps: [
      "Internal RFC 1918 traffic reaches HA Perimeter Firewall, which applies PAT to company public `/24` IP.",
      "Dual Edge routers run eBGP with ISP-A and ISP-B; if ISP-A fiber cuts, BGP withdraws/timers shift outbound & inbound traffic to ISP-B."
    ],
    troubleshoot: "Confirm independent physical fiber entry conduits, BGP `Local Pref` outbound policy, and symmetric NAT handling."
  },
  {
    id: "sc-fw-eval",
    title: "7. How a Firewall Evaluates a Packet Step by Step",
    tags: ["NGFW", "Stateful", "App-ID"],
    summary: "Inside-out inspection pipeline inside a modern Next-Generation Firewall.",
    diagram: "Ingress Zone -> Stateful Session Lookup -> NAT -> Security Policy (Top-Down) -> IPS/App-ID -> Egress",
    steps: [
      "1. Fast-Path check: Does packet belong to an already ESTABLISHED stateful session? If yes, skip slow rule scan & forward (after IPS check).",
      "2. New `SYN` session: Map Ingress/Egress Zones via Route Lookup -> Apply Pre-NAT/Policy NAT.",
      "3. Evaluate Security Rules top-to-bottom until FIRST match -> Permit, Log, and create Session Table entry (or hit Implicit Deny)."
    ],
    troubleshoot: "Watch for shadowed rules (broad Deny placed above specific Permit) and asymmetric return paths."
  },
  {
    id: "sc-unreachable",
    title: "8. Engineer Troubleshoots an Unreachable Server",
    tags: ["CLI", "Divide & Conquer", "tcpdump"],
    summary: "Production app `10.10.60.80:8443` stops responding for all Campus users.",
    diagram: "Client -> ping 10.10.60.80 (OK) -> Test-NetConnection 10.10.60.80 -Port 8443 (Refused!) -> Check Server `netstat -ano`",
    steps: [
      "1. `ping 10.10.60.80` succeeds (2 ms) -> proves L1, L2 VLANs, L3 routing, and ARP are healthy!",
      "2. `Test-NetConnection 10.10.60.80 -Port 8443` fails (`TcpTestSucceeded : False` / TCP `RST`) -> proves firewall did NOT silently drop it; packet reached server!",
      "3. RDP/SSH to server and run `netstat -ano | findstr 8443` -> nothing listening! App service crashed; restarting service restores access."
    ],
    troubleshoot: "Distinguish `Connection Timed Out` (silent firewall drop / routing blackhole) vs `Connection Refused` (host reached, port closed!)."
  },
  {
    id: "sc-dns-outage",
    title: "9. How DNS Failure Affects Enterprise Applications",
    tags: ["DNS", "SPOF", "Active Directory"],
    summary: "When internal DNS stalls, users shout 'The entire network is down!' even though every switch and router is 100% healthy.",
    diagram: "App / AD Login / Browser -> Query Primary DNS (Dead) -> 2s Timeout -> Fallback Secondary DNS",
    steps: [
      "If DHCP only handed out 1 DNS IP (SPOF) and it crashes, ALL hostnames, AD logins, printers, and APIs fail.",
      "Even with 2 DNS servers, if Primary DNS dies, every lookup stalls 1-2 seconds waiting to fail over to Secondary - making apps feel sluggish.",
      "Enterprise fix: Anycast or load-balanced dual AD/DNS servers across separate racks/Availability Zones."
    ],
    troubleshoot: "Always test `ping 1.1.1.1` vs `dig google.com` first during 'everything is down' outages."
  },
  {
    id: "sc-ha-failover",
    title: "10. How Redundant Links Maintain Connectivity During Failures",
    tags: ["LACP", "RSTP", "HSRP", "BFD"],
    summary: "A fiber uplink between Access Switch 1 and Distribution Switch 1 is accidentally unplugged mid-call.",
    diagram: "Access SW ==[LACP 2x10G]==> Dist-1/Dist-2 (vPC/MLAG + HSRP/BFD + OSPF ECMP)",
    steps: [
      "10G Port 1 link-down is detected in <10 ms by hardware Loss-of-Signal (LOS).",
      "LACP removes failed member from Port-Channel and hashes all flows onto surviving 10G Port 2 with zero STP recalculation!",
      "If Distribution-1 itself loses power, BFD + HSRP/VRRP + OSPF fail over within <1 second - active VoIP calls don't even drop."
    ],
    troubleshoot: "Test failover during maintenance windows! 'Untested redundancy is just wishful thinking.'"
  }
];

window.NetPortal.CheatSheets = [
  {
    title: "IPv4 Subnetting Cheat Sheet (Block Sizes & Usable Hosts)",
    rows: [
      ["/24", "255.255.255.0", "256 total (254 usable)", "1 Class C"],
      ["/25", "255.255.255.128", "128 total (126 usable)", "2 halves (.0, .128)"],
      ["/26", "255.255.255.192", "64 total (62 usable)", "4 blocks (.0, .64, .128, .192)"],
      ["/27", "255.255.255.224", "32 total (30 usable)", "8 blocks (step 32)"],
      ["/28", "255.255.255.240", "16 total (14 usable)", "16 blocks (step 16)"],
      ["/29", "255.255.255.248", "8 total (6 usable)", "Small firewall/ISP handoff"],
      ["/30", "255.255.255.252", "4 total (2 usable)", "Point-to-point router link"],
      ["/31", "255.255.255.254", "2 usable (RFC 3021)", "Modern P2P router link (no bcast)"]
    ]
  },
  {
    title: "Administrative Distance (AD) & IPv6 Prefix Quick Reference",
    rows: [
      ["Connected / Static", "AD 0 / AD 1", "Always preferred over dynamic protocols for equal prefix"],
      ["eBGP / iBGP", "AD 20 / AD 200", "External BGP beats IGPs; Internal BGP loses to IGPs"],
      ["EIGRP / OSPF / IS-IS / RIP", "90 / 110 / 115 / 120", "Lower AD wins when comparing identical prefixes"],
      ["IPv6 Global / Link-Local", "2000::/3  |  fe80::/10", "fe80:: stays local to link; never routed by routers"],
      ["IPv6 Unique Local / Loopback", "fc00::/7 (fd00::/8)  |  ::1/128", "Private internal IPv6 & local host loopback"]
    ]
  }
];

window.NetPortal.Exams = {
  sec1: {
    title: "Section 1 Assessment: Computer Networking Mastery",
    questions: [
      { level: "Beginner", question: "1. Which OSI layer adds source and destination MAC addresses and an FCS trailer to create a Frame?", options: ["Layer 1", "Layer 2", "Layer 3", "Layer 4"], correct: 1, explainCorrect: "Layer 2 (Data Link) builds Ethernet frames with MAC addresses and CRC/FCS.", explainWrong: "Layer 3 builds Packets with IP addresses.", lessonRef: "Sec 1 Mod 3 & 4" },
      { level: "Beginner", question: "2. Which network scope connects devices inside a single home or office building, and which device isolates collision domains per port?", options: ["WAN and Hub", "LAN and Managed Switch", "PAN and Repeater", "MAN and Modem"], correct: 1, explainCorrect: "A LAN covers a local site/building, and each switch port is its own collision domain.", explainWrong: "Hubs and repeaters share one collision domain across all ports.", lessonRef: "Sec 1 Mod 1 & 4" },
      { level: "Intermediate", question: "3. What is the First Usable IP and Broadcast IP for subnet `10.50.12.64/27`?", options: [".65 and .95", ".65 and .127", ".64 and .95", ".1 and .254"], correct: 0, explainCorrect: "/27 has block size 32: 64 + 32 - 1 = 95 Broadcast, so usable range is .65 to .94.", explainWrong: "Calculate 2^(32-27) = 32 addresses total.", lessonRef: "Sec 1 Mod 5" },
      { level: "Intermediate", question: "4. A switch receives a frame on Gi0/1 in VLAN 10 destined for an unknown unicast MAC. Where does it forward the frame?", options: ["All ports across all VLANs", "All other forwarding ports in VLAN 10 only", "To the default gateway only", "Drops it"], correct: 1, explainCorrect: "Unknown unicast flooding is strictly bounded to the source port's VLAN.", explainWrong: "VLANs isolate Layer 2 flooding domains.", lessonRef: "Sec 1 Mod 4" },
      { level: "Intermediate", question: "5. During a TCP 3-way handshake, the client sends `SYN` (`Seq=500`). What does the server send back in `SYN-ACK`?", options: ["Ack=500", "Ack=501 along with the server's own ISN", "FIN=1", "Ack=0"], correct: 1, explainCorrect: "SYN consumes 1 virtual sequence number, so the server acknowledges with Ack=501 and provides its own ISN.", explainWrong: "FIN is for connection teardown.", lessonRef: "Sec 1 Mod 8" },
      { level: "Intermediate", question: "6. Which three 20 MHz channels in 2.4 GHz Wi-Fi are completely non-overlapping?", options: ["1, 3, 5", "1, 6, 11", "2, 7, 12", "36, 40, 44"], correct: 1, explainCorrect: "Channels 1, 6, and 11 are spaced 25 MHz apart, preventing adjacent-channel overlap.", explainWrong: "36, 40, 44 are 5 GHz channels.", lessonRef: "Sec 1 Mod 10" },
      { level: "Advanced", question: "7. A router has `172.16.0.0/16` (Static, AD 1) and `172.16.5.0/24` (OSPF, AD 110). Which route forwards traffic to `172.16.5.20`?", options: ["Static /16", "OSPF /24 (Longest Prefix Match)", "Both via ECMP", "Dropped"], correct: 1, explainCorrect: "/24 is more specific than /16; LPM always overrides AD during forwarding.", explainWrong: "AD only breaks ties between identical prefix lengths.", lessonRef: "Sec 1 Mod 6" },
      { level: "Advanced", question: "8. Why do enterprise OSPF networks change the default reference bandwidth from 100 Mbps to 100,000 Mbps?", options: [
        "To disable Hello timers",
        "Because default 100 Mbps makes 1G, 10G, and 100G links all calculate Cost = 1, hiding faster links from SPF",
        "To convert OSPF into BGP",
        "To allow 16+ hops"
      ], correct: 1, explainCorrect: "Cost = Reference_BW / Link_BW (min 1); raising Reference_BW lets SPF distinguish 1G (Cost 100) from 10G (Cost 10) and 100G (Cost 1).", explainWrong: "16-hop limit applies only to RIP.", lessonRef: "Sec 1 Mod 7" },
      { level: "Advanced", question: "9. Why do enterprises prefer TACACS+ over RADIUS for switch and router administrator CLI login?", options: [
        "TACACS+ uses UDP 1812",
        "TACACS+ encrypts the entire payload over TCP 49 and supports per-command CLI authorization",
        "RADIUS cannot use passwords",
        "TACACS+ assigns Wi-Fi VLANs"
      ], correct: 1, explainCorrect: "TACACS+ encrypts the full packet (not just password) and checks authorization on individual CLI commands.", explainWrong: "RADIUS uses UDP 1812/1813 and is designed for 802.1X network access.", lessonRef: "Sec 1 Mod 9" },
      { level: "Advanced", question: "10. Windows users can `ping 8.8.8.8` cleanly, `Resolve-DnsName example.com` times out, and HTTPS fails. Which service is broken?", options: ["Default Gateway", "DNS Resolution", "VLAN Trunking", "TCP Window Scaling"], correct: 1, explainCorrect: "IP reachability works (`8.8.8.8`), isolating failure to DNS.", explainWrong: "If gateway or trunk were down, `ping 8.8.8.8` would fail.", lessonRef: "Sec 1 Mod 12" }
    ]
  },
  sec2: {
    title: "Section 2 Assessment: How The Internet Works",
    questions: [
      { level: "Beginner", question: "Which protocol exchanges prefix reachability between Autonomous Systems across the public Internet?", options: ["OSPF", "BGP-4", "RIP", "ARP"], correct: 1, explainCorrect: "BGP-4 (TCP port 179) interconnects ASes globally.", explainWrong: "OSPF and RIP are intra-AS IGPs.", lessonRef: "Sec 2 Mod 4" },
      { level: "Intermediate", question: "On a cold cache visit to `https://www.example.com`, what happens immediately AFTER DNS resolves `93.184.216.34` and BEFORE encrypted `GET /` is sent (HTTP/2 over TCP)?", options: [
        "Browser paints HTML DOM",
        "ARP/NDP resolves local gateway MAC -> TCP 3-way handshake -> TLS handshake",
        "DHCP DORA restarts",
        "SMTP delivers email"
      ], correct: 1, explainCorrect: "Local gateway MAC is resolved (if not cached), TCP connects to :443, and TLS authenticates & derives session keys before encrypted HTTP data.", explainWrong: "Rendering happens after receiving HTTP 200 OK.", lessonRef: "Sec 2 Mod 2" },
      { level: "Intermediate", question: "Which optical technology sends dozens of distinct laser wavelengths down one single-mode glass strand simultaneously?", options: ["CSMA/CA", "DWDM", "802.1Q", "VLSM"], correct: 1, explainCorrect: "DWDM multiplexes 96+ infrared laser channels over a single 9um core.", explainWrong: "The others are wireless/L2/IP concepts.", lessonRef: "Sec 2 Mod 5" },
      { level: "Advanced", question: "Why does `1.1.1.1` respond in <10 ms from almost any major city worldwide?", options: [
        "Anycast BGP advertises 1.1.1.0/24 from 300+ global cities so BGP routes users to the nearest POP",
        "It uses UDP broadcast",
        "Light travels infinitely fast in SMF",
        "Browsers hardcode responses locally"
      ], correct: 0, explainCorrect: "Anycast leverages Internet BGP routing to reach the closest topological edge node.", explainWrong: "Light speed in glass is ~204,000 km/s.", lessonRef: "Sec 2 Mod 4" }
    ]
  },
  sec3: {
    title: "Section 3 Assessment: Enterprise Network Engineering",
    questions: [
      { level: "Beginner", question: "Which data center architecture connects every Leaf switch to every Spine switch via L3 ECMP, eliminating STP blocked ports?", options: ["Bus Topology", "Spine-Leaf Fabric", "Hub-and-Spoke Ring", "Collapsed Hub"], correct: 1, explainCorrect: "Spine-Leaf guarantees uniform 2-hop East-West latency with full active bandwidth.", explainWrong: "STP blocks redundant links in traditional L2 loops.", lessonRef: "Sec 3 Mod 2" },
      { level: "Intermediate", question: "In an enterprise network, why are VXLAN & Jumbo MTU (9000B) paired together in the Data Center?", options: [
        "VXLAN adds ~50B outer UDP/IP encapsulation headers around 1500B tenant frames",
        "Jumbo frames replace TCP",
        "VXLAN requires 2.4 GHz Wi-Fi",
        "To lower BGP AS numbers"
      ], correct: 0, explainCorrect: "Jumbo underlay MTU accommodates VXLAN overhead cleanly without fragmenting inner VM/container packets.", explainWrong: "VXLAN works over standard Ethernet L3 fabrics.", lessonRef: "Sec 3 Mod 8" },
      { level: "Intermediate", question: "Why must a Cloud NAT Gateway be deployed inside a Public Subnet rather than a Private Subnet?", options: [
        "Private subnets cannot assign IPv4 addresses",
        "The NAT Gateway itself needs a `0.0.0.0/0 -> Internet Gateway (IGW)` route to send translated outbound traffic to the Internet",
        "Security Groups block NAT Gateways in private subnets",
        "NAT Gateways only speak BGP"
      ], correct: 1, explainCorrect: "Private subnets route `0.0.0.0/0` TO the NAT Gateway; the NAT Gateway sits in a Public Subnet so it can forward out the IGW.", explainWrong: "Private subnets have no direct IGW route.", lessonRef: "Sec 3 Mod 9" },
      { level: "Advanced", question: "A branch office has a 1G DIA circuit and an MPLS circuit under SD-WAN. DIA stays physically UP, but suffers 6% packet loss and 140 ms jitter. What does SD-WAN do?", options: [
        "Drops all VoIP calls until DIA goes physically down",
        "Detects the SLA brownout via continuous active probes and seamlessly steers sensitive apps onto the healthy MPLS path",
        "Switches DIA to Half Duplex",
        "Disables IPsec encryption"
      ], correct: 1, explainCorrect: "SD-WAN evaluates real-time loss, latency, and jitter (not just link up/down) to steer around brownouts.", explainWrong: "Traditional routing waits for dead link/timer failure.", lessonRef: "Sec 3 Mod 6" }
    ]
  },
  final: {
    title: "Final Comprehensive Networking & Internet Engineering Examination",
    questions: [
      { level: "Beginner", question: "1. Which protocol translates `192.168.1.1` into a local Ethernet MAC address on a LAN?", options: ["DNS", "DHCP", "ARP", "ICMP"], correct: 2, explainCorrect: "ARP resolves IPv4 -> MAC locally via broadcast request and unicast reply.", explainWrong: "DNS resolves names; DHCP leases IPs.", lessonRef: "Sec 1 Mod 9" },
      { level: "Beginner", question: "2. Which port and transport protocol does HTTPS use by default (HTTP/1.1 & HTTP/2)?", options: ["UDP 80", "TCP 443", "TCP 22", "UDP 53"], correct: 1, explainCorrect: "HTTPS runs over TLS atop TCP port 443 (while HTTP/3/QUIC uses UDP 443).", explainWrong: "TCP 22 is SSH; UDP 53 is DNS.", lessonRef: "Sec 1 Mod 9" },
      { level: "Intermediate", question: "3. How many usable host IP addresses exist in a `/26` IPv4 subnet?", options: ["30", "62", "64", "126"], correct: 1, explainCorrect: "2^(32-26) - 2 = 64 - 2 = 62 usable hosts.", explainWrong: "64 is total block size including network & broadcast.", lessonRef: "Sec 1 Mod 5" },
      { level: "Intermediate", question: "4. What happens to an IP packet's Source/Destination MAC and Source/Destination IP (assuming no NAT) as it crosses 3 routers?", options: [
        "Both MAC and IP stay unchanged",
        "L2 Src/Dst MAC change at every hop; L3 Src/Dst IP remain constant end-to-end (while TTL decrements)",
        "IP changes at every router; MAC stays constant",
        "Only port numbers change"
      ], correct: 1, explainCorrect: "MACs are hop-local L2 labels; IPs are end-to-end L3 addresses.", explainWrong: "Routers strip and rebuild L2 frames per hop.", lessonRef: "Sec 1 Mod 3 & 6" },
      { level: "Intermediate", question: "5. Why do enterprise access ports pair `spanning-tree portfast` with `bpduguard`?", options: [
        "To let user PCs skip 30s STP listening/learning delays while immediately shutting down the port if someone plugs in a rogue switch sending BPDUs",
        "To disable VLAN tagging",
        "To double PoE wattage",
        "To enable RIP"
      ], correct: 0, explainCorrect: "PortFast speeds workstation DHCP boot, and BPDU Guard protects against accidental or malicious L2 loops.", explainWrong: "It does not affect PoE or VLANs.", lessonRef: "Sec 1 Mod 4" },
      { level: "Intermediate", question: "6. Which DNS record type must be queried to find which mail server handles email for `@example.com`?", options: ["A", "CNAME", "MX", "PTR"], correct: 2, explainCorrect: "MX (Mail Exchanger) records specify prioritized SMTP mail servers for a domain.", explainWrong: "A maps host->IPv4; PTR does reverse IP->name.", lessonRef: "Sec 2 Mod 3" },
      { level: "Advanced", question: "7. Why do large cloud providers and enterprises deploy `EAP-TLS` over `WPA3-Enterprise` instead of `WPA2-PSK`?", options: [
        "PSK cannot run on 5 GHz",
        "EAP-TLS uses per-device X.509 certificates via RADIUS so individual lost laptops can be revoked instantly without rotating shared passwords",
        "WPA2-PSK blocks IPv6",
        "EAP-TLS turns off encryption"
      ], correct: 1, explainCorrect: "Certificate-based 802.1X eliminates shared-password sprawl and enables per-identity dynamic VLANs.", explainWrong: "PSK works on 5 GHz, just poorly at enterprise scale.", lessonRef: "Sec 3 Mod 7" },
      { level: "Advanced", question: "8. A cloud application in an AWS Private Subnet cannot download OS patches from the Internet, even though a NAT Gateway exists in the Public Subnet. What is the most likely missing config?", options: [
        "The Private Subnet's Route Table lacks a `0.0.0.0/0 -> NAT Gateway` route",
        "The instance needs an STP Root Bridge",
        "BGP AS_PATH is too long",
        "802.1Q native VLAN mismatch"
      ], correct: 0, explainCorrect: "Private subnet instances only reach the NAT Gateway if the Private Subnet Route Table points `0.0.0.0/0` to that NAT Gateway.", explainWrong: "STP and 802.1Q are on-prem L2 switch concepts.", lessonRef: "Sec 3 Mod 9" },
      { level: "Advanced", question: "9. An application over an IPsec VPN connects TCP 443 cleanly (`SYN/SYN-ACK/ACK` works) and small pings pass, yet large JSON API responses hang forever. What should you test first?", options: [
        "Check if Path MTU Discovery / ICMP Fragmentation Needed is blocked and clamp TCP MSS (~1360 bytes)",
        "Replace Cat6 cables with OM4 fiber",
        "Change DNS TTL to 86400",
        "Clear switch MAC table"
      ], correct: 0, explainCorrect: "IPsec overhead reduces effective MTU below 1500; blocking ICMP Type 3 Code 4 causes silent PMTUD blackholes on full-sized data segments.", explainWrong: "Handshake and small pings fit well under 1400 bytes.", lessonRef: "Sec 1 Mod 12" },
      { level: "Advanced", question: "10. In an enterprise BGP edge connected to two Tier-1 ISPs, which attribute is best used inside your AS to tell your own routers which ISP to prefer for OUTBOUND Internet traffic?", options: ["MED", "Local Preference (Higher wins)", "STP Priority", "TTL"], correct: 1, explainCorrect: "Local Preference (default 100; higher wins) is propagated via iBGP across all your edge routers to steer outbound exit selection consistently.", explainWrong: "MED influences inbound traffic from a neighbor AS; Local Pref controls outbound.", lessonRef: "Sec 1 Mod 7 & Sec 2 Mod 4" }
    ]
  }
};
