/* ==========================================================================
   NetSphere Academy - Technical Engineering Deep Dives, Packet Headers & CLI
   Enriches all 28 modules with protocol mechanics, bit/byte headers, and CLI.
   ========================================================================== */
(function () {
  const NP = window.NetPortal;
  if (!NP || !Array.isArray(NP.Modules)) return;

  const ENRICHMENTS = {
    "s1-m1": {
      techDeepDive: [
        { label: "Packet Switching vs Circuit Switching", detail: "Modern networks use statistical multiplexing (packet switching): links are shared dynamically per packet rather than reserving dedicated idle copper circuits (PSTN)." },
        { label: "Link-Layer Framing & MTU", detail: "Every physical hop imposes a Maximum Transmission Unit (1500 bytes standard Ethernet payload) and physical signaling rules (e.g. 1000BASE-T PAM-5 over 4 twisted pairs)." },
        { label: "Control Plane vs Data Plane", detail: "Control Plane builds topology & routing tables (OSPF, BGP, STP); Data Plane forwards packets at line rate in hardware ASICs." }
      ],
      cliTitle: "Inspecting Interfaces & Topology Neighbors (Windows & Cisco IOS)",
      cliExample: "PS C:\\> Get-NetAdapter | Select-Object Name, Status, MacAddress, LinkSpeed\nName       Status  MacAddress         LinkSpeed\n----       ------  ----------         ---------\nEthernet   Up      3C-22-FB-91-04-A2  1 Gbps\n\nSW1# show cdp neighbors detail\nDevice ID: CORE-R1 | IP: 10.10.70.1 | Platform: C9300 | Port: Gi1/0/24"
    },
    "s1-m2": {
      headerFields: [
        { name: "OUI (Vendor)", size: "24 bits (Bytes 0-2)" },
        { name: "NIC Serial", size: "24 bits (Bytes 3-5)" },
        { name: "I/G Bit (Unicast/Mcast)", size: "Bit 0 of Byte 0" },
        { name: "U/L Bit (Global/Local)", size: "Bit 1 of Byte 0" }
      ],
      techDeepDive: [
        { label: "Bandwidth-Delay Product (BDP)", detail: "BDP (bits) = Bandwidth (bps) x RTT (sec). Determines how much unacknowledged data must be in flight to saturate a link." },
        { label: "Serialization vs Propagation Delay", detail: "Serialization = PacketSize / Bandwidth (putting bits onto wire); Propagation = Distance / SignalSpeed (~5 us/km in fiber)." },
        { label: "Full-Duplex Collision Elimination", detail: "Dedicated TX and RX pairs (or fibers) plus switch per-port buffers eliminate CSMA/CD collisions completely." }
      ],
      cliTitle: "Measuring Latency, Loss & Link Duplex on Host NIC",
      cliExample: "C:\\> ping -n 4 10.10.10.1\nReply from 10.10.10.1: bytes=32 time<1ms TTL=64\nPackets: Sent = 4, Received = 4, Lost = 0 (0% loss)\n\nPS C:\\> Get-NetAdapter -Name Ethernet | Format-List Name,LinkSpeed,FullDuplex"
    },
    "s1-m3": {
      headerFields: [
        { name: "L2 Eth Header", size: "14 Bytes (+4B 802.1Q)" },
        { name: "L3 IPv4 Header", size: "20 Bytes (min)" },
        { name: "L4 TCP Header", size: "20 Bytes (min)" },
        { name: "L5-7 TLS+HTTP", size: "Variable Payload" },
        { name: "L2 FCS Trailer", size: "4 Bytes (CRC-32)" }
      ],
      techDeepDive: [
        { label: "Protocol Multiplexing Fields", detail: "Ethernet EtherType (0x0800=IPv4, 0x86DD=IPv6, 0x0806=ARP) tells L2 which L3 parser to invoke; IP Protocol (6=TCP, 17=UDP, 1=ICMP) tells L3 which L4 handler to invoke." },
        { label: "MTU & Header Overhead Math", detail: "1500B IP MTU = 20B IPv4 + 20B TCP + 1460B MSS (Max Segment Size). Adding 14B Ethernet + 4B FCS = 1518B wire frame (1522B with 802.1Q tag)." },
        { label: "RFC 1122 Host Stack", detail: "Real OS kernels implement TCP/IP as 4 layers: Link driver/NIC, IP (L3), TCP/UDP (L4), and user-space Socket/TLS/Application (L5-L7)." }
      ],
      cliTitle: "Wireshark Packet Layer-by-Layer Encapsulation Decode",
      cliExample: "Wireshark Frame 1 (74 bytes on wire):\n  L2 Eth: 3c:22:fb:91:04:a2 -> 00:1c:7f:11:22:33, Type: IPv4 (0x0800)\n  L3 IP : 192.168.10.50 -> 93.184.216.34 (TTL=64, Proto=TCP (6), Len=60)\n  L4 TCP: 51842 -> 443, Flags [SYN], Seq=1000, Win=65535, MSS=1460"
    },
    "s1-m4": {
      headerFields: [
        { name: "Preamble+SFD", size: "8 Bytes" },
        { name: "Dst MAC", size: "6 Bytes" },
        { name: "Src MAC", size: "6 Bytes" },
        { name: "802.1Q TPID+TCI", size: "4B (0x8100 + VID)" },
        { name: "EtherType", size: "2 Bytes" },
        { name: "Payload", size: "46-1500 Bytes" },
        { name: "FCS (CRC-32)", size: "4 Bytes" }
      ],
      techDeepDive: [
        { label: "ASIC Cut-Through vs Store-and-Forward", detail: "Store-and-Forward buffers the full frame and validates the 4-byte FCS CRC before forwarding (dropping corrupted runts/giants); Cut-Through forwards as soon as Dst MAC is read." },
        { label: "RSTP (802.1w) Port Roles & States", detail: "Roles: Root, Designated, Alternate, Backup. States: Discarding, Learning, Forwarding. Proposal/Agreement handshake converges in <1s vs 30-50s 802.1D timers." },
        { label: "LACP (802.3ad) Hashing", detail: "Port-Channels hash flows (Src/Dst MAC or Src/Dst IP+Port) so packets stay in order while spreading sessions across 2-8 physical links." }
      ],
      cliTitle: "Enterprise Switch Access, Trunk, RSTP & LACP Configuration",
      cliExample: "SW1(config)# vlan 20\nSW1(config-vlan)# name HR_DEPT\nSW1(config)# interface Gi1/0/5\nSW1(config-if)# switchport mode access\nSW1(config-if)# switchport access vlan 20\nSW1(config-if)# spanning-tree portfast\nSW1(config-if)# spanning-tree bpduguard enable\nSW1(config-if)# switchport port-security maximum 2"
    },
    "s1-m5": {
      headerFields: [
        { name: "Ver + IHL", size: "1 Byte (4+4 bits)" },
        { name: "DSCP / ECN", size: "1 Byte" },
        { name: "Total Length", size: "2 Bytes" },
        { name: "ID + Flags + Frag", size: "4 Bytes" },
        { name: "TTL + Protocol", size: "1B + 1B" },
        { name: "Header Checksum", size: "2 Bytes" },
        { name: "Src / Dst IP", size: "4B + 4B" }
      ],
      techDeepDive: [
        { label: "Bitwise AND Local/Remote Test", detail: "Host computes (MyIP & Mask) == (DstIP & Mask). Equal = local ARP; Not Equal = send to Default Gateway." },
        { label: "VLSM Alignment Rule", detail: "Every subnet of block size B must start at an address divisible by B (e.g., /26 block size 64 starts at .0, .64, .128, .192)." },
        { label: "IPv6 SLAAC + EUI-64 vs Privacy Extensions", detail: "Router sends ICMPv6 RA with /64 prefix; host appends 64-bit Interface ID (RFC 4941 random temporary IDs protect user privacy)." }
      ],
      cliTitle: "Windows PowerShell & Cisco IPv4/IPv6 Interface Inspection",
      cliExample: "PS C:\\> Get-NetIPAddress -InterfaceAlias Ethernet | Select-Object AddressFamily,IPAddress,PrefixLength\nAddressFamily  IPAddress              PrefixLength\n-------------  ---------              ------------\nIPv4           192.168.10.75          26\nIPv6           2001:db8:10::1a2b      64\nIPv6           fe80::3e22:fbff:fe91:4a2 64"
    },
    "s1-m6": {
      techDeepDive: [
        { label: "RIB vs FIB (CEFs / Forwarding Table)", detail: "Control plane builds the RIB (`show ip route`); hardware installs the optimized FIB (`show ip cef`) for nanosecond Longest Prefix Match TCAM lookups." },
        { label: "LPM Tie-Breaking Pipeline", detail: "1. Longest matching `/prefix` wins unconditionally. 2. For identical prefix lengths, lowest Administrative Distance wins. 3. Within same protocol, lowest Metric wins (equal = ECMP)." },
        { label: "Proxy ARP & Gratuitous ARP", detail: "Gratuitous ARP announces an IP-to-MAC mapping on boot to detect IP conflicts and update switch/HSRP MAC tables." }
      ],
      cliTitle: "Inspecting Routing Table & Longest Prefix Match",
      cliExample: "R1# show ip route\nC    192.168.10.0/24 is directly connected, GigabitEthernet0/0\nO    10.20.0.0/16 [110/20] via 172.16.0.2, 01:14:22, Gi0/1\nO    10.20.4.0/24 [110/10] via 172.16.0.6, 01:14:22, Gi0/2\nS    10.20.4.64/26 [1/0] via 172.16.0.10\nS*   0.0.0.0/0 [1/0] via 203.0.113.1"
    },
    "s1-m7": {
      techDeepDive: [
        { label: "OSPF LSA Types & States", detail: "Neighbor states: Down -> Init -> 2-Way (DR/BDR election) -> ExStart -> Exchange -> Loading -> Full. LSA Type 1 (Router), Type 2 (Network), Type 3 (Summary ABR), Type 5 (External ASBR)." },
        { label: "OSPF Cost Formula", detail: "Cost = Reference Bandwidth / Interface Bandwidth (default Ref = 100 Mbps; set to 100000 Mbps in 10G/100G networks!)." },
        { label: "BGP Path Selection Order", detail: "Weight -> Local Preference -> Locally Originated -> Shortest AS_PATH -> Origin -> Lowest MED -> eBGP over iBGP -> Lowest IGP cost to Next-Hop." }
      ],
      cliTitle: "Verifying OSPF Neighbors & BGP Summary",
      cliExample: "R1# show ip ospf neighbor\nNeighbor ID     Pri   State           Dead Time   Address         Interface\n2.2.2.2           1   FULL/DR         00:00:34    172.16.0.2      Gi0/1\n\nEDGE-R1# show ip bgp summary\nNeighbor        V    AS   MsgRcvd MsgSent Up/Down  State/PfxRcd\n198.51.100.1    4  3356   184290  14200  14w2d    948210"
    },
    "s1-m8": {
      headerFields: [
        { name: "Src Port", size: "16 bits" },
        { name: "Dst Port", size: "16 bits" },
        { name: "Sequence Number", size: "32 bits" },
        { name: "Ack Number", size: "32 bits" },
        { name: "Offset + Flags", size: "16 bits (SYN/ACK/FIN/RST)" },
        { name: "Window Size", size: "16 bits (+Scale)" },
        { name: "Checksum + Urgent", size: "16b + 16b" }
      ],
      techDeepDive: [
        { label: "TCP Window Scaling (RFC 7323)", detail: "16-bit Window maxes at 65,535 bytes; Window Scale option negotiated in SYN shifts window left up to 14 bits (1 GB max in flight)." },
        { label: "Congestion Control Phases", detail: "Slow Start doubles `cwnd` per RTT until `ssthresh` or loss; Congestion Avoidance grows linearly; 3 DupACKs trigger Fast Retransmit + Fast Recovery without waiting for RTO." },
        { label: "TIME_WAIT State (2x MSL)", detail: "Active closer holds socket in TIME_WAIT (~60-120s) so delayed duplicate segments from the old session never corrupt a new connection on the same 4-tuple." }
      ],
      cliTitle: "Inspecting Live TCP Connections & Window Scaling on Windows",
      cliExample: "PS C:\\> Get-NetTCPConnection -State Established | Select-Object LocalAddress,LocalPort,RemoteAddress,RemotePort\nLocalAddress  LocalPort  RemoteAddress   RemotePort\n10.0.1.20     51842      93.184.216.34   443\n\nC:\\> netsh interface tcp show global\nReceive Window Auto-Tuning Level : normal"
    },
    "s1-m9": {
      techDeepDive: [
        { label: "DHCP Lease Timers (T1 / T2)", detail: "At 50% lease time (T1), client sends unicast DHCP Request to renew; at 87.5% (T2), client broadcasts Rebind to any available DHCP server." },
        { label: "TLS 1.3 1-RTT Handshake", detail: "ClientHello sends supported cipher suites + ECDHE key share immediately; ServerHello replies with key share + EncryptedExtensions + X.509 Certificate + Finished in 1 RTT." },
        { label: "DHCP Snooping & DAI Defense", detail: "Switches mark only uplink trunks as `ip dhcp snooping trust`, blocking rogue DHCP servers and validating ARP replies against the snooping binding table (Dynamic ARP Inspection)." }
      ],
      cliTitle: "Diagnosing DHCP, DNS, NTP & TLS Handshakes via CLI",
      cliExample: "$ dig +short A www.example.com\n93.184.216.34\n\n$ openssl s_client -connect www.example.com:443 -tls1_3 </dev/null 2>/dev/null | grep -E \"Protocol|Cipher\"\nProtocol  : TLSv1.3\nCipher    : TLS_AES_256_GCM_SHA384"
    },
    "s1-m10": {
      techDeepDive: [
        { label: "CSMA/CA & RTS/CTS Airwave Access", detail: "Because radios cannot hear collisions while transmitting, stations sense clear channel + random backoff timer (DIFS + CW) before sending, waiting for immediate L2 802.11 ACK." },
        { label: "OFDMA & MU-MIMO (Wi-Fi 6/6E/7)", detail: "OFDMA divides a 20/40/80 MHz channel into smaller Resource Units (RUs) serving multiple clients simultaneously in one transmission opportunity (TXOP)." },
        { label: "dBm Logarithmic Power Math", detail: "+3 dB = 2x power; +10 dB = 10x power. Target -65 dBm (good VoIP/data), -75 dBm (minimum usable), Noise Floor ~-95 dBm -> SNR >= 25 dB." }
      ],
      cliTitle: "Checking Windows Wi-Fi Link Rate, Signal & Channel",
      cliExample: "C:\\> netsh wlan show interfaces\nName                   : Wi-Fi\nSSID                   : Corp-WiFi\nRadio type             : 802.11ax\nChannel                : 36\nReceive rate (Mbps)    : 866.7\nSignal                 : 84% (-58 dBm)"
    },
    "s1-m11": {
      techDeepDive: [
        { label: "IPsec IKEv2 + ESP Modes", detail: "IKEv2 (UDP 500/4500) authenticates peers and derives symmetric keys. ESP (IP Proto 50) encrypts + integrity-checks payload. Tunnel Mode wraps original IP header; Transport Mode keeps original IP." },
        { label: "802.1X / EAPOL Architecture", detail: "Supplicant (laptop) <-> Authenticator (Switch/AP) <-> Authentication Server (RADIUS). Unauthenticated ports block all non-EAPOL frames except DHCP/DNS if pre-auth ACL allows." },
        { label: "Zero Trust Policy Engine", detail: "Evaluates User Identity + MFA + Device Compliance + Risk Score per session before brokering least-privilege access to a specific app port." }
      ],
      cliTitle: "Standard & Extended ACL / Firewall Policy Logic",
      cliExample: "! Extended ACLs evaluate TOP-DOWN and stop at FIRST match\nip access-list extended CORP_TO_SERVERS\n permit tcp 10.10.10.0 0.0.0.255 10.10.60.0 0.0.0.255 eq 443\n permit tcp 10.10.10.0 0.0.0.255 10.10.60.0 0.0.0.255 eq 22\n deny ip any 10.10.70.0 0.0.0.255 log\n ! Implicit deny ip any any applies at the end"
    },
    "s1-m12": {
      techDeepDive: [
        { label: "Path MTU Discovery (PMTUD) Blackhole", detail: "IPv4 DF=1 forbids fragmentation. When a 1500B packet hits a 1420B VPN tunnel, the router drops it and returns ICMP Type 3 Code 4 (Frag Needed). If a firewall blocks ICMP, TCP stalls!" },
        { label: "TCP MSS Clamping Fix", detail: "Configure edge routers/firewalls to rewrite TCP SYN MSS option down to ~1360 bytes so endpoints never send segments larger than the tunnel MTU." },
        { label: "Wireshark Triage Filters", detail: "`tcp.analysis.retransmission`, `tcp.flags.reset==1`, `dns.flags.rcode != 0`, `tls.alert_message` instantly expose root causes." }
      ],
      cliTitle: "Essential Windows Troubleshooting Commands",
      cliExample: "# Test Path MTU (1472 payload + 28 IP/ICMP = 1500 bytes)\nC:\\> ping -f -l 1472 10.50.1.10\n\n# Capture TCP port 443 packets natively on Windows\nC:\\> pktmon filter add -p 443\nC:\\> pktmon start --etw -m real-time"
    },
    "s2-m1": {
      techDeepDive: [
        { label: "Peering Economics & BGP Policies", detail: "ISPs prioritize Customer routes (paid to ISP) > Peer routes (free mutual exchange) > Provider routes (ISP pays upstream). Never leak Peer/Provider routes to another Provider!" },
        { label: "IXP Layer 2 Switching Fabric", detail: "Hundreds of ASes plug 100G/400G ports into a shared IXP switch VLAN and peer via Route Servers using a single BGP session instead of N-squared bilateral sessions." },
        { label: "Subsea Power Feed Equipment (PFE)", detail: "High-voltage DC (~10,000V) travels along a copper conductor inside the armored subsea cable to power underwater EDFA laser pump amplifiers every 60-80 km." }
      ],
      cliTitle: "Tracing AS Hops Across ISPs & IXPs",
      cliExample: "$ traceroute -A 1.1.1.1\n 1  192.168.1.1 [AS-LOCAL]  1.1 ms\n 2  100.64.0.1 [AS7922]    8.4 ms  (Access ISP)\n 3  et-0-0-1.eqx-ny.net [AS3356] 11.2 ms (IXP / Tier-1)\n 4  one.one.one.one [AS13335] 11.9 ms (Anycast Edge)"
    },
    "s2-m2": {
      techDeepDive: [
        { label: "Happy Eyeballs (RFC 8305)", detail: "Modern browsers query A and AAAA concurrently and race IPv6 vs IPv4 TCP SYN connections (with a 250ms head start for IPv6) so broken IPv6 paths never stall page loads." },
        { label: "HTTP/2 Multiplexing vs HTTP/3 QUIC", detail: "HTTP/2 sends parallel streams over 1 TCP connection (still suffers TCP head-of-line blocking on packet loss); HTTP/3 runs over UDP QUIC so loss in Stream 1 doesn't stall Stream 2." },
        { label: "TLS Session Resumption & 0-RTT", detail: "Session tickets let returning browsers skip full certificate exchange, cutting TLS handshake overhead down to 0-1 RTT." }
      ],
      cliTitle: "Inspecting Exact Browser Connection Phases with curl",
      cliExample: "$ curl -s -o /dev/null -w \"DNS: %{time_namelookup}s | TCP: %{time_connect}s | TLS: %{time_appconnect}s | TTFB: %{time_starttransfer}s | Total: %{time_total}s\\n\" https://www.example.com\nDNS: 0.014s | TCP: 0.029s | TLS: 0.056s | TTFB: 0.074s | Total: 0.081s"
    },
    "s2-m3": {
      headerFields: [
        { name: "Transaction ID", size: "16 bits" },
        { name: "Flags (QR/RD/RA/RCODE)", size: "16 bits" },
        { name: "QDCOUNT (Questions)", size: "16 bits" },
        { name: "ANCOUNT (Answers)", size: "16 bits" },
        { name: "NSCOUNT (Authority)", size: "16 bits" },
        { name: "ARCOUNT (Additional)", size: "16 bits" }
      ],
      techDeepDive: [
        { label: "Glue Records (Preventing Circular Dependency)", detail: "If `ns1.example.com` is inside `example.com`, the `.com` TLD returns both the NS record AND `ns1.example.com`'s A record (Glue) in Additional section so the resolver doesn't deadlock." },
        { label: "Negative Caching (SOA Minimum TTL)", detail: "NXDOMAIN (non-existent domain) replies are also cached using the zone's SOA Minimum/Negative TTL so repeated typos don't flood authoritative servers." },
        { label: "DNSSEC Chain of Trust", detail: "Cryptographically signs DNS records (RRSIG) using zone keys (DNSKEY) chained up via DS records to the Root Zone, stopping cache poisoning." }
      ],
      cliTitle: "Tracing Live Delegation & Inspecting DNS Records",
      cliExample: "$ dig +trace www.example.com\n.            518400 IN NS a.root-servers.net.\ncom.         172800 IN NS a.gtld-servers.net.\nexample.com. 172800 IN NS a.iana-servers.net.\nwww.example.com. 3600 IN A 93.184.216.34"
    },
    "s2-m4": {
      techDeepDive: [
        { label: "DFZ Table Scale & TCAM Memory", detail: "Full IPv4 DFZ holds ~950,000+ prefixes; edge routers need high-capacity FIB/TCAM memory (partial/default-only tables suffice for single-homed sites)." },
        { label: "BGP Dampening & Prefix Filtering", detail: "ISPs apply IRR/RPKI strict prefix-lists (`ip prefix-list`) and `maximum-prefix` limits per neighbor to block accidental full-table route leaks." },
        { label: "Communities & Traffic Engineering", detail: "Customers attach BGP Community tags (e.g., `3356:70`) to tell an upstream ISP to lower Local Preference or prepend AS_PATH in specific regions." }
      ],
      cliTitle: "Inspecting BGP Path Attributes & AS_PATH",
      cliExample: "EDGE-R1# show ip bgp 198.51.100.0/24\nBGP routing table entry for 198.51.100.0/24, paths: (2 available, best #2)\n  3356 15169, LocalPref 100, metric 0 (via Transit ISP)\n  15169, LocalPref 150, metric 0, best (via Direct IXP Peering)"
    },
    "s2-m5": {
      techDeepDive: [
        { label: "Optical Link Power Budget (dB)", detail: "Transceiver TX power (e.g. -2 dBm) minus fiber attenuation (~0.35 dB/km at 1310nm, ~0.22 dB/km at 1550nm) minus connector/splice losses (~0.5 dB each) must exceed RX sensitivity." },
        { label: "Chromatic vs Modal Dispersion", detail: "SMF eliminates modal dispersion (1 ray path), leaving chromatic dispersion & PMD, which coherent DSP transceivers compensate digitally at 400G/800G." },
        { label: "OS2 vs OM3/OM4 Coding", detail: "OS2 Single-Mode = Yellow jacket (long haul); OM3/OM4 Multimode = Aqua/Violet jacket (10G/40G/100G short-reach SR optics inside data centers)." }
      ],
      cliTitle: "Reading Optical Transceiver DOM/DDM Light Levels",
      cliExample: "CORE-SW1# show interfaces Te1/0/1 transceiver details\nTemp: 34.2 C | Voltage: 3.29 V | Tx Power: -2.1 dBm | Rx Power: -4.8 dBm\n! Healthy 10GBASE-LR range: -8.2 dBm to +0.5 dBm (below -14 dBm = link down!)"
    },
    "s2-m6": {
      techDeepDive: [
        { label: "L4 vs L7 Load Balancing", detail: "L4 LB routes TCP/UDP packets rapidly using 5-tuple NAT/DSR without inspecting HTTP; L7 LB terminates TCP/TLS to route by URL path (`/api` vs `/static`), host header, or cookies." },
        { label: "Connection Pooling & Keep-Alive", detail: "Reverse proxies maintain warm persistent TCP pools to backend app servers, saving 3-way handshake + TLS overhead on every incoming user request." },
        { label: "HTTP Caching Headers", detail: "`Cache-Control: public, max-age=31536000, immutable` lets CDNs and browsers serve versioned JS/CSS from memory with zero origin roundtrips." }
      ],
      cliTitle: "Inspecting HTTP/2 Response Headers & Caching",
      cliExample: "$ curl -I https://www.example.com\nHTTP/2 200\ncache-control: max-age=604800\ncontent-type: text/html; charset=UTF-8\nstrict-transport-security: max-age=31536000; includeSubDomains"
    },
    "s3-m1": {
      techDeepDive: [
        { label: "MTBF, MTTR & Composite Availability", detail: "Availability = MTBF / (MTBF + MTTR). Parallel active/standby redundancy raises availability from 99.9% (1 link) to 99.999% (dual diverse paths)." },
        { label: "Out-of-Band (OOB) Management", detail: "Dedicated console servers & LTE-backed management networks allow engineers to recover switches even when the main production routing plane is broken." },
        { label: "Standardized Addressing Plan", detail: "Encode Site, Building, and VLAN into IP octets (`10.<Site>.<VLAN>.<Host>`) so any engineer instantly identifies location and security zone from an IP alone." }
      ],
      cliTitle: "Enterprise Loopback & OOB Management Standard",
      cliExample: "! Deterministic IPAM Allocation\nSite 10 (HQ): 10.10.0.0/16 | Loopbacks: 10.10.255.0/24\nSite 20 (NYC Branch): 10.20.0.0/16 | Loopbacks: 10.20.255.0/24\nMgmt VLAN 70: 10.10.70.0/24 (Restricted to Jump Hosts & NOC)"
    },
    "s3-m2": {
      techDeepDive: [
        { label: "Clos / Spine-Leaf Oversubscription Ratio", detail: "If 48x 25G server ports (1200G) share 4x 100G Spine uplinks (400G), oversubscription = 3:1. Non-blocking 1:1 fabrics match server ingress to uplink capacity." },
        { label: "Multi-Chassis LAG (vPC / MLAG)", detail: "Presents two physical Leaf/Access switches as one logical LACP partner to dual-homed servers/APs, eliminating STP blocked ports while surviving a switch failure." },
        { label: "Campus Failure Blast Radius", detail: "Terminating L2 VLANs at each Access/Distribution block (Routed Access or L3 Distribution) prevents a single broadcast storm from taking down other buildings." }
      ],
      cliTitle: "Spine-Leaf eBGP Underlay & ECMP Verification",
      cliExample: "LEAF-1# show ip route 10.255.0.20\nRouting entry for 10.255.0.20/32\n  Known via \"bgp 65101\", distance 20, metric 0\n  * 172.16.1.0, via Eth1/49 (Spine-1)\n  * 172.16.1.2, via Eth1/50 (Spine-2)"
    },
    "s3-m3": {
      techDeepDive: [
        { label: "Private VLANs (PVLAN) & Port Isolation", detail: "Inside Guest or IoT VLANs, Isolated ports can ONLY talk to the Promiscuous default gateway/firewall, blocking peer-to-peer malware scanning inside the same subnet." },
        { label: "VRF-Lite for Guest Isolation", detail: "Places Guest VLAN 50 into a separate Virtual Routing and Forwarding table (`ip vrf GUEST`) on Distribution switches so Guest packets physically cannot see the Corporate RIB." },
        { label: "DHCP Relay (`ip helper-address`)", detail: "Distribution SVI intercepts UDP/67 broadcasts, inserts its own SVI IP in the `giaddr` field so the central DHCP server knows which VLAN pool to lease from!" }
      ],
      cliTitle: "Distribution SVI, VRF & DHCP Relay Configuration",
      cliExample: "DIST-SW1(config)# interface Vlan30\nDIST-SW1(config-if)# description Finance_VLAN\nDIST-SW1(config-if)# ip address 10.10.30.2 255.255.255.0\nDIST-SW1(config-if)# ip helper-address 10.10.60.10\nDIST-SW1(config-if)# standby 30 ip 10.10.30.1"
    },
    "s3-m4": {
      techDeepDive: [
        { label: "FHRP Preemption & Interface Tracking", detail: "Configure `preempt` with delay and `track` uplink interfaces: if Active router loses its WAN/Core uplink, priority drops automatically so Standby takes over `.1`." },
        { label: "BFD (Bidirectional Forwarding Detection)", detail: "Lightweight hardware/OS hello protocol running at 50-100ms intervals, triggering OSPF/BGP/HSRP failover in <300ms instead of waiting 10-40s for protocol dead timers." },
        { label: "Route Tagging Against Redistribution Loops", detail: "Tag OSPF routes (`set tag 110`) when exporting to BGP, and deny `tag 110` on any import back into OSPF." }
      ],
      cliTitle: "Verifying HSRP Virtual Gateway & BFD Status",
      cliExample: "DIST-1# show standby brief\nInterface   Grp  Pri P State   Active          Standby         Virtual IP\nVl10        10   110 P Active  local           10.10.10.3      10.10.10.1\nVl30        30   110 P Active  local           10.10.30.3      10.10.30.1"
    },
    "s3-m5": {
      techDeepDive: [
        { label: "Single-Pass Parallel Processing (SP3)", detail: "Modern NGFW ASICs decode L2-L4 headers, decrypt TLS, match App-ID, and scan IPS signatures in one stream pass to sustain multi-Gbps throughput." },
        { label: "Micro-Segmentation & Zero Trust", detail: "East-West firewalls or host-based micro-segmentation enforce Tier-to-Tier rules (`Web -> App:8080`, `App -> DB:5432`) blocking lateral `SSH/RDP/SMB` between peers." },
        { label: "TLS Forward Proxy Inspection", detail: "Enterprise firewalls terminate outbound TLS using an internal Root CA pushed via MDM to inspect encrypted malware downloads (bypassing banking/healthcare categories for privacy)." }
      ],
      cliTitle: "Zone-Based Security Policy Matrix Example",
      cliExample: "Rule 10: TRUST_USERS -> DMZ_WEB    | App: ssl, web-browsing | Port: 443 | ALLOW\nRule 20: UNTRUST_NET -> DMZ_WEB    | App: ssl (VIP DNAT)   | Port: 443 | ALLOW\nRule 30: DMZ_WEB     -> DC_APP     | App: custom-api       | Port: 8443| ALLOW\nRule 99: ANY         -> ANY        | Any                   | Any       | DENY + LOG"
    },
    "s3-m6": {
      techDeepDive: [
        { label: "Forward Error Correction (FEC) & Packet Duplication", detail: "SD-WAN can duplicate critical VoIP/financial packets across both MPLS and DIA simultaneously or add parity packets to reconstruct up to 5% loss with zero TCP retransmission delay." },
        { label: "Overlay Control Plane (OMP / BGP)", detail: "SD-WAN controllers distribute IPsec keys, TLOC/underlay endpoints, and site prefixes automatically - eliminating manual N-squared static crypto maps." },
        { label: "QoS Queuing & Shaping on WAN Edges", detail: "Shape outbound traffic slightly below ISP CIR (e.g. 950 Mbps on 1G link) with Priority Queue (EF/DSCP 46) for Voice so ISP policers don't randomly tail-drop calls." }
      ],
      cliTitle: "SD-WAN SLA Path Quality Monitoring Output",
      cliExample: "BRANCH-EDGE# show sdwan app-route stats\nTunnel: DIA-Fiber  | Loss: 0.0% | Latency: 14 ms | Jitter: 2 ms  [ACTIVE - VoIP]\nTunnel: MPLS-Line  | Loss: 0.0% | Latency: 22 ms | Jitter: 1 ms  [BACKUP]\nTunnel: 5G-Backup  | Loss: 0.2% | Latency: 38 ms | Jitter: 9 ms  [STANDBY]"
    },
    "s3-m7": {
      techDeepDive: [
        { label: "EAP-TLS 4-Step Flow", detail: "1. Client associates Open -> 2. AP blocks data port, sends EAP-Identity Request -> 3. RADIUS & Client exchange TLS certificates -> 4. RADIUS sends PMK key to AP + Dynamic VLAN -> WPA3 4-Way Handshake completes." },
        { label: "CAPWAP / Local Switching Split", detail: "In FlexConnect/Local Switching, APs send control/auth to the cloud/WLC over CAPWAP (UDP 5246), while user data drops straight onto local switch VLANs without hair-pinning." },
        { label: "Dynamic Frequency Selection (DFS)", detail: "5 GHz UNII-2 channels (52-144) require APs to listen for weather/airport radar and vacate within 10s if radar is detected." }
      ],
      cliTitle: "RADIUS Access-Accept Dynamic VLAN Attributes",
      cliExample: "RADIUS Access-Accept for user@corp.local:\n  Tunnel-Type = VLAN (13)\n  Tunnel-Medium-Type = IEEE-802 (6)\n  Tunnel-Private-Group-Id = \"40\"   # Places Engineering user onto VLAN 40"
    },
    "s3-m8": {
      headerFields: [
        { name: "Outer Eth", size: "14B" },
        { name: "Outer IP", size: "20B (VTEP->VTEP)" },
        { name: "Outer UDP", size: "8B (Dst 4789)" },
        { name: "VXLAN Header", size: "8B (24-bit VNI)" },
        { name: "Inner Eth Frame", size: "Original VM L2 Frame" }
      ],
      techDeepDive: [
        { label: "EVPN Route Types (RFC 7432)", detail: "Type-2 advertises host MAC+IP reachability (eliminating unknown-unicast flooding & ARP broadcasts!); Type-5 advertises external IP prefixes across VRF tenants." },
        { label: "Anycast Distributed Gateway", detail: "Every Leaf VTEP shares the exact same virtual gateway IP & MAC for a VNI so VMs never hair-pin across Spine switches just to route between subnets." },
        { label: "RoCEv2 / Lossless Storage Ethernet", detail: "NVMe-oF and AI GPU clusters use Priority Flow Control (PFC) and ECN marking to achieve microsecond zero-drop fabric transport." }
      ],
      cliTitle: "Inspecting EVPN MAC/IP Table & VXLAN VTEP Peers",
      cliExample: "LEAF-1# show bgp l2vpn evpn route-type 2\nRoute Distinguisher: 10.255.0.11:10010\n*> [2]:[0]:[48]:[aa11.bb22.cc33]:[32]:[10.100.10.5]/216\n   Next Hop: 10.255.0.11 (LEAF-11 VTEP)"
    },
    "s3-m9": {
      techDeepDive: [
        { label: "AWS Implicit Router & `.2` DNS Reserved IPs", detail: "Every cloud subnet reserves 5 IPs (e.g. `.0` net, `.1` VPC router, `.2` Cloud DNS, `.3` future, `.255` bcast)." },
        { label: "PrivateLink / Private Endpoint", detail: "Exposes a SaaS or internal service from VPC-A directly into VPC-B via a local private ENI IP without VPC peering, IGW, or CIDR overlap issues!" },
        { label: "BGP over Direct Connect / ExpressRoute", detail: "Establish private VIFs with eBGP + BFD so hybrid traffic bypasses the public Internet with consistent latency and lower egress fees." }
      ],
      cliTitle: "Public vs Private Cloud Subnet Route Tables",
      cliExample: "# Public Subnet Route Table\n10.100.0.0/16  -> local\n0.0.0.0/0      -> igw-0a1b2c3d (Internet Gateway)\n\n# Private App Subnet Route Table\n10.100.0.0/16  -> local\n0.0.0.0/0      -> nat-0f9e8d7c (NAT Gateway in Public Subnet)"
    },
    "s3-m10": {
      techDeepDive: [
        { label: "SNMPv3 Security Levels", detail: "`noAuthNoPriv`, `authNoPriv`, and `authPriv` (SHA-256 authentication + AES-128/256 encryption). Never use v1/v2c clear community strings on untrusted links." },
        { label: "Syslog Severity Levels (0-7)", detail: "0 Emergency, 1 Alert, 2 Critical, 3 Error, 4 Warning, 5 Notice, 6 Informational, 7 Debug (avoid leaving Debug enabled in production!)." },
        { label: "NetFlow / IPFIX Sampling Math", detail: "High-speed 100G routers sample 1-in-1000 packets to export flow records without overloading router CPU while preserving accurate top-talker ratios." }
      ],
      cliTitle: "Safe Production Change Execution Pattern",
      cliExample: "! 1. Capture baseline state & verify automated Git backup\nR1# show ip bgp summary\nR1# show ip route summary\n! 2. Arm safety rollback timer before remote ACL/WAN change\nR1# reload in 10\n! 3. Apply change, verify reachability, then cancel timer\nR1# reload cancel\nR1# write memory"
    }
  };

  NP.Modules.forEach((mod) => {
    if (mod.id === "s1-m1") return; // Keep Module 1 beginner-friendly
    const e = ENRICHMENTS[mod.id];
    if (!e || !mod.concepts || !mod.concepts.length) return;
    const targetConcept = mod.concepts[mod.concepts.length - 1];
    if (e.headerFields && !targetConcept.headerFields) {
      targetConcept.headerFields = e.headerFields;
    }
    if (e.techDeepDive) {
      const existing = targetConcept.techDeepDive || [];
      const seen = new Set(existing.map((x) => x.label));
      targetConcept.techDeepDive = existing.concat(e.techDeepDive.filter((x) => !seen.has(x.label)));
    }
    if (e.cliTitle && !targetConcept.cliTitle) targetConcept.cliTitle = e.cliTitle;
    if (e.cliExample && !targetConcept.cliExample) targetConcept.cliExample = e.cliExample;
  });
})();
