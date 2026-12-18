/* ==========================================================================
   Section 1 (Part 3): Modules 9 - 12 (Full Technical Theory Edition)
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
    duration: "65 min",
    summary: "Master the core protocol suite powering every network: ARP, DHCP (DORA + Relay + T1/T2 timers), DNS, ICMP, NTP Stratum, HTTP/HTTPS/TLS 1.3, SSH/SFTP vs Telnet/FTP, SMTP/IMAP/POP3, SNMPv3, Syslog, LDAP, RADIUS, and TACACS+.",
    labId: "arp_dhcp",
    keyTerms: [
      { term: "DORA & DHCP Relay", def: "Discover-Offer-Request-Ack over UDP 67/68; routers forward cross-VLAN DHCP using `giaddr` (ip helper-address)." },
      { term: "TLS 1.3 (1-RTT)", def: "Authenticated ECDHE key exchange + X.509 cert verification in 1 RTT before encrypted HTTP data." },
      { term: "NTP Stratum (0-15)", def: "Stratum 0 = atomic/GPS clock; Stratum 1 = primary server; Stratum 16 = unsynchronized." },
      { term: "RADIUS vs TACACS+", def: "RADIUS (UDP 1812/1813) encrypts password only for Wi-Fi/NAC; TACACS+ (TCP 49) encrypts full body + per-command CLI auth." }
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
        title: "ARP & DHCP Internals (DORA, Relay Agents & Security)",
        analogy: "DHCP is checking into a hotel to receive your room key (IP, Mask, Gateway, DNS); ARP is calling out in the lobby to match a person's room number (IP) to their face (MAC).",
        what: "ARP (RFC 826, EtherType `0x0806`) resolves a known local IPv4 address to an unknown 48-bit MAC address. DHCP (RFC 2131, UDP 67/68) automates host IP configuration via the 4-step DORA exchange.",
        why: "Manually configuring static IPs, masks, gateways, and DNS on thousands of roaming laptops is unscalable and causes constant IP conflicts.",
        how: "DHCP DORA: (1) Client sends `Discover` (`0.0.0.0:68 -> 255.255.255.255:67`, Broadcast MAC `FF:FF:FF:FF:FF:FF`); (2) Server responds `Offer` proposing IP + Options (Router=3, DNS=6, Lease=51); (3) Client sends `Request` (broadcast so competing DHCP servers withdraw offers); (4) Server sends `ACK`. Cross-VLAN DHCP uses a **Relay Agent** (`ip helper-address`), which forwards the broadcast as unicast to the central DHCP server with `giaddr` set to the client VLAN's gateway IP so the server picks the right IP pool. At **T1 (50% lease)**, client renews via unicast; at **T2 (87.5%)**, client broadcasts Rebind.",
        realWorld: "Security hardening: Enable **DHCP Snooping** (`ip dhcp snooping`) on access switches so only trusted uplink ports can send DHCP Offers, stopping rogue DHCP man-in-the-middle attacks, and pair with **Dynamic ARP Inspection (DAI)** to block ARP spoofing.",
        commonMistakes: "Forgetting `ip helper-address` on new VLAN SVIs when moving DHCP to a central server - clients time out and fall back to APIPA `169.254.x.x`.",
        headerFields: [
          { name: "HW / Proto Type", size: "16b + 16b", detail: "ARP: Hardware=1 (Ethernet), Protocol=0x0800 (IPv4)." },
          { name: "Opcode", size: "16 bits", detail: "1 = ARP Request (Broadcast), 2 = ARP Reply (Unicast)." },
          { name: "Sender MAC & IP", size: "48b + 32b", detail: "Requester's hardware MAC and IPv4 (all zeros during Duplicate Address Detection)." },
          { name: "Target MAC & IP", size: "48b + 32b", detail: "Target MAC is 00:00:00:00:00:00 in Request, filled in Reply." }
        ]
      },
      {
        title: "DNS, ICMP & NTP Synchronization",
        analogy: "DNS is the phonebook, ICMP is the road crew posting detour/closed signs, and NTP is the master atomic clock keeping every security camera synchronized.",
        what: "DNS (UDP/TCP 53) translates FQDNs (`www.example.com`) to IPs and service records. ICMP (IP Protocol 1, RFC 792) reports L3 delivery diagnostics (`Echo Request Type 8`, `Echo Reply Type 0`, `Destination Unreachable Type 3`, `Time Exceeded Type 11`). NTP (UDP 123) synchronizes clocks across a Stratum 0-15 hierarchy.",
        why: "Without NTP within milliseconds, Kerberos/Active Directory logins fail (`>5 min` skew), TLS certificate validity checks break, and SIEM incident timelines become impossible to correlate.",
        how: "NTP Stratum 0 devices are atomic/GPS clocks; Stratum 1 servers attach directly to Stratum 0; enterprise core switches sync at Stratum 2-3 and serve campus clients. ICMP has NO port numbers (it sits directly atop IP as Protocol 1).",
        realWorld: "Always permit `ICMP Type 3 Code 4 (Fragmentation Needed)` on firewalls so Path MTU Discovery works cleanly instead of creating silent HTTPS blackholes.",
        commonMistakes: "Blaming 'the network is down' when `ping 8.8.8.8` succeeds - that proves IP routing works and isolates the outage to DNS!"
      },
      {
        title: "HTTP/HTTPS, TLS 1.3, SSH/SFTP & Legacy Cleartext Protocols",
        analogy: "HTTP/Telnet/FTP send postcards anyone on the wire can read; HTTPS (TLS) and SSH/SFTP lock payloads inside authenticated, tamper-proof armored envelopes.",
        what: "HTTP (TCP 80) and HTTPS (TCP 443, HTTP/3 over UDP 443) transfer web/API payloads. SSH/SFTP (TCP 22) provide encrypted remote CLI and file transfer, replacing cleartext Telnet (23) and FTP (20/21).",
        why: "Cleartext protocols expose passwords, session tokens, and configs to anyone sniffing SPAN ports or public Wi-Fi.",
        how: "In **TLS 1.3 (RFC 8446)**, the client sends `ClientHello` with supported cipher suites and an ephemeral ECDHE public key share immediately. The server replies in **1 RTT** with `ServerHello` + its key share + encrypted X.509 certificate chain + signature, deriving Forward-Secret AES-GCM / ChaCha20 session keys before encrypted HTTP application data flows.",
        realWorld: "Verify TLS versions and cipher suites from any terminal with `openssl s_client -connect www.example.com:443 -tls1_3`.",
        commonMistakes: "Using FTP over firewalls without realizing Active vs Passive FTP opens unpredictable dynamic data ports (unlike SFTP, which uses a single clean TCP port 22).",
        techDeepDive: [
          { label: "Active vs Passive FTP (Why NAT Breaks Active FTP)", detail: "In Active FTP, client connects to TCP 21 and tells server to connect BACK to client's ephemeral port from server port 20 (blocked by client NAT/firewalls). Passive FTP (PASV) has the client open both control (21) and data (ephemeral) outbound." },
          { label: "X.509 PKI Certificate Chain & Revocation", detail: "Browsers trust Root CAs pre-installed in the OS; Root CAs sign Intermediate CAs, which sign Leaf server certificates. Validity is checked via CRL (revocation list) or real-time OCSP Stapling." }
        ],
        cliTitle: "Inspecting TLS 1.3 & DNS Resolution via CLI",
        cliExample: "$ dig +short A www.example.com\n93.184.216.34\n\n$ openssl s_client -connect www.example.com:443 -tls1_3 </dev/null 2>/dev/null | grep -E \"Protocol|Cipher\"\nProtocol  : TLSv1.3\nCipher    : TLS_AES_256_GCM_SHA384"
      },
      {
        title: "Email, Telemetry (SNMP/Syslog) & Identity/AAA (LDAP, RADIUS, TACACS+)",
        analogy: "SMTP is the mail truck delivering letters between post offices; IMAP is reading synced mail in the cloud; SNMP/Syslog are the dashboard gauges and flight recorder; RADIUS/TACACS+ are the security badge servers.",
        what: "Mail uses SMTP (TCP 25 relay / 587 STARTTLS submission) to send, and IMAP (143/993 TLS) or POP3 (110/995 TLS) to retrieve. Monitoring uses SNMPv3 (UDP 161 polling / 162 traps) and Syslog (UDP 514 / TLS 6514). Directory & AAA use LDAP/LDAPS (TCP 389/636), RADIUS (UDP 1812/1813), and TACACS+ (TCP 49).",
        why: "Centralized AAA prevents shared local admin passwords across 500 switches, and centralized Syslog/SNMPv3 alerts NOC teams before users notice hardware degradation.",
        how: "**RADIUS** bundles Authentication + Authorization into one `Access-Accept` reply and only encrypts the password attribute (ideal for 802.1X Wi-Fi/NAC/VPN). **TACACS+** uses TCP 49, encrypts the *entire* packet body, and separates Authentication, Authorization (per-CLI-command approval!), and Accounting (ideal for network admin CLI access).",
        realWorld: "Syslog severities 0-7: `0 Emergency, 1 Alert, 2 Critical, 3 Error, 4 Warning, 5 Notice, 6 Informational, 7 Debug`. Send level 4-5 to SIEM; never leave `7 Debug` running on production routers!",
        commonMistakes: "Leaving SNMPv2c `public`/`private` community strings enabled in production - attackers can read full routing/ARP tables or overwrite configs!",
        subTopics: [
          {
            name: "ARP",
            theory: [
              "Purpose: Resolves a known IPv4 address on the local LAN into an unknown 48-bit MAC address.",
              "Flow: Host A broadcasts `Who has 10.10.10.1?` (`FF:FF:FF:FF:FF:FF`); only `10.10.10.1` replies unicast with its MAC. Cached in `arp -a`."
            ],
            troubleshoot: "ARP poisoning/spoofing can hijack local LAN gateways; mitigate with Dynamic ARP Inspection (DAI)."
          },
          {
            name: "DHCP",
            theory: [
              "Purpose: Automatically assigns IPv4 address, Subnet Mask, Default Gateway, and DNS servers (UDP 67 server / 68 client).",
              "Flow: DORA (Discover -> Offer -> Request -> Acknowledge). Cross-VLAN requests use a DHCP Relay (`ip helper-address`)."
            ],
            troubleshoot: "If Windows shows `169.254.x.x`, check access port VLAN, DHCP pool exhaustion, or missing relay agent."
          },
          {
            name: "DNS",
            theory: [
              "Purpose: Translates human domain names (`www.example.com`) into IP addresses and mail/service records (UDP/TCP 53, DoT 853, DoH 443).",
              "Flow: Stub Resolver -> Recursive Resolver -> Root (`.`) -> TLD (`.com`) -> Authoritative NS."
            ],
            troubleshoot: "Test with `Resolve-DnsName` or `nslookup`; distinguish `NXDOMAIN` (doesn't exist) from `SERVFAIL` (server error)."
          },
          {
            name: "HTTP / HTTPS / TLS",
            theory: [
              "Purpose: Web and REST API request/response delivery (HTTP TCP 80; HTTPS TCP 443; HTTP/3 QUIC UDP 443).",
              "How it works: HTTPS establishes TCP + TLS 1.3 handshake (ECDHE key exchange + X.509 certificate verification) before sending encrypted HTTP methods (`GET`, `POST`, `PUT`, `DELETE`)."
            ],
            troubleshoot: "Check TLS cert expiration/SAN mismatch (`ERR_CERT_COMMON_NAME_INVALID`) and HTTP 4xx vs 5xx status codes."
          },
          {
            name: "SSH / Telnet & FTP / SFTP",
            theory: [
              "SSH (TCP 22) and SFTP (TCP 22) provide encrypted remote CLI management and file transfer. Telnet (TCP 23) and FTP (TCP 20/21) send usernames, passwords, and data in cleartext.",
              "Active FTP opens a reverse server-to-client data connection from port 20 (often blocked by NAT); Passive FTP and SFTP keep connections client-initiated."
            ],
            troubleshoot: "Disable Telnet and plain FTP everywhere; verify firewall permits TCP 22 to jump hosts only."
          },
          {
            name: "SMTP / POP3 / IMAP",
            theory: [
              "SMTP (TCP 25 relay, 587 STARTTLS submission) sends outgoing email between clients and mail servers (using DNS MX records).",
              "IMAP (TCP 143 / 993 TLS) syncs folders across devices while keeping mail on the server; POP3 (TCP 110 / 995 TLS) downloads mail to one device."
            ],
            troubleshoot: "Verify MX, SPF, DKIM, and DMARC TXT DNS records if sent corporate emails land in spam."
          },
          {
            name: "ICMP & NTP",
            theory: [
              "ICMP (IP Protocol 1, no ports) delivers diagnostic and error messages (`ping` Echo Request/Reply, `tracert` Time Exceeded, PMTUD Frag Needed).",
              "NTP (UDP 123) synchronizes device clocks across Stratum 0-15 so TLS certificates, Kerberos auth, and Syslog timestamps match accurately."
            ],
            troubleshoot: "Run `w32tm /query /status` on Windows to verify NTP sync source and clock offset."
          },
          {
            name: "SNMP & Syslog",
            theory: [
              "SNMP (UDP 161 polling, 162 traps) collects interface counters, CPU, and hardware health; always use SNMPv3 (`authPriv` AES+SHA).",
              "Syslog (UDP 514, TLS 6514) streams real-time event logs (link up/down, login failures, ACL drops) to a central SIEM."
            ],
            troubleshoot: "Verify UDP 514/161 ACLs and matching SNMPv3 credentials or community ACLs."
          },
          {
            name: "LDAP, RADIUS & TACACS+",
            theory: [
              "LDAP/LDAPS (TCP 389/636) queries directory trees (Active Directory `cn=...,ou=...,dc=...`).",
              "RADIUS (UDP 1812/1813) handles 802.1X Wi-Fi/VPN access (encrypts password only). TACACS+ (TCP 49) encrypts the full packet and authorizes individual CLI commands for switch/router admins."
            ],
            troubleshoot: "Check shared secret mismatch between switch/AP and RADIUS/TACACS+ server if every login fails."
          }
        ],
        techDeepDive: [
          { label: "Email Flow (MSA -> MTA -> MDA) & Anti-Spoofing", detail: "Client submits via SMTP/587 (MSA) -> Sender MTA queries recipient domain MX record -> delivers via SMTP/25 to recipient MTA -> MDA stores in mailbox for IMAP/POP3. SPF (TXT IP allowlist), DKIM (cryptographic signature), and DMARC prevent domain spoofing." },
          { label: "LDAP Directory Tree & Distinguished Names", detail: "LDAP organizes users/groups hierarchically using Distinguished Names (e.g., `cn=Alice,ou=Engineering,dc=corp,dc=local`), supporting Bind, Search, and Modify over TCP 389 or TLS 636." }
        ],
        table: {
          headers: ["Protocol", "Port / Transport", "Encrypted?", "Primary Engineering Purpose"],
          rows: [
            ["HTTP / HTTPS", "TCP 80 / 443 (UDP 443 QUIC)", "No / Yes (TLS)", "Web apps, REST APIs, DoH"],
            ["SSH / SFTP", "TCP 22", "Yes", "Secure remote CLI & file transfer"],
            ["Telnet / FTP", "TCP 23 / 20,21", "No (Cleartext)", "Legacy remote CLI & file transfer (avoid)"],
            ["SMTP / IMAP / POP3", "TCP 25,587 / 143,993 / 110,995", "STARTTLS / TLS", "Email relay, submission & mailbox sync"],
            ["SNMPv3 / Syslog", "UDP 161,162 / 514 (TLS 6514)", "SNMPv3 Yes", "OID metric polling/traps & event logging"],
            ["LDAP / LDAPS", "TCP 389 / 636", "No / Yes (TLS)", "Active Directory queries & lookups"],
            ["RADIUS / TACACS+", "UDP 1812,1813 / TCP 49", "Pwd / Full Body", "802.1X Network Access vs Admin CLI AAA"]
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
        lessonRef: "ARP & DHCP Internals (DORA, Relay Agents & Security)"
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
        explainCorrect: "Routers drop local broadcasts; `ip helper-address` intercepts UDP 67 broadcasts on the VLAN 10 gateway, inserts `giaddr`, and relays via unicast to the central DHCP server.",
        explainWrong: "Client ports should remain access ports.",
        lessonRef: "ARP & DHCP Internals (DORA, Relay Agents & Security)"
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
        lessonRef: "Email, Telemetry (SNMP/Syslog) & Identity/AAA (LDAP, RADIUS, TACACS+)"
      }
    ]
  },

  {
    id: "s1-m10",
    sectionId: "sec1",
    number: 10,
    title: "Wireless Networking (Wi-Fi)",
    level: "Intermediate",
    duration: "55 min",
    summary: "Master IEEE 802.11 wireless engineering: RF physics & dBm math, 2.4/5/6 GHz channels & DFS, CSMA/CA airtime mechanics, OFDMA/MU-MIMO, BSS/ESS, fast roaming (802.11k/v/r), and WPA2/WPA3-Enterprise.",
    labId: "wifi_roaming",
    keyTerms: [
      { term: "dBm & SNR", def: "Logarithmic RF power (+3 dB = 2x power, +10 dB = 10x). Target -65 dBm RSSI and >=25 dB Signal-to-Noise Ratio." },
      { term: "CSMA/CA", def: "Half-duplex listen-before-talk + random backoff + immediate L2 ACK (because Wi-Fi radios cannot detect collisions mid-TX)." },
      { term: "OFDMA (Wi-Fi 6)", def: "Splits a channel into Resource Units (RUs) serving multiple clients concurrently in one transmission." },
      { term: "802.11k / 802.11v / 802.11r", def: "Neighbor lists, BSS transition steering, and Fast BSS Transition enabling <50ms VoIP roaming." }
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
        title: "RF Physics, dBm Math & IEEE 802.11 Generations",
        analogy: "2.4 GHz is a deep bass drum heard through brick walls (long range, crowded 3-lane road); 5 GHz and 6 GHz are crisp high notes with 20-59 express lanes that attenuate faster through walls.",
        what: "Wi-Fi transmits modulated radio waves measured in milliwatts (`mW`) and logarithmic `dBm` (`0 dBm = 1 mW`). Generations: 802.11n (Wi-Fi 4), 802.11ac (Wi-Fi 5, 5 GHz), 802.11ax (Wi-Fi 6/6E, OFDMA + 6 GHz), and 802.11be (Wi-Fi 7, 320 MHz + Multi-Link Operation).",
        why: "Understanding logarithmic RF attenuation explains why doubling distance drops signal by ~6 dB and why drywall vs concrete/elevator shafts dictate AP placement.",
        how: "dBm Rule of 3s & 10s: `+3 dB = 2x power`, `-3 dB = 1/2 power`, `+10 dB = 10x power`. Signal quality depends on **SNR (Signal-to-Noise Ratio)** = `RSSI - Noise Floor`. If RSSI is `-65 dBm` and Noise Floor is `-95 dBm`, SNR = `30 dB` (excellent MCS 9+ rates!).",
        realWorld: "Wi-Fi 6 (802.11ax) **OFDMA** slices a 20 MHz channel into small Resource Units (RUs) so an AP serves 8 IoT/phone clients in a single frame instead of making each wait for its own airtime.",
        commonMistakes: "Designing Wi-Fi by coverage ('1 AP per floor at Max Power') instead of capacity & SNR - clients stick to distant APs at 6 Mbps and starve everyone on the channel!",
        workedExample: {
          title: "RF Power & SNR Link Budget Check",
          steps: [
            "AP transmits at 14 dBm (~25 mW) matching typical laptop radio power.",
            "After 15m + 2 drywall partitions (~79 dB path loss), client receives RSSI = -65 dBm.",
            "Ambient RF noise floor in office = -92 dBm.",
            "SNR = (-65) - (-92) = 27 dB -> Exceeds 25 dB enterprise VoIP target cleanly!"
          ]
        }
      },
      {
        title: "Channels, CSMA/CA Contention & Interference",
        analogy: "CSMA/CA is a polite dinner table where everyone listens before speaking, waits a random pause, and expects a nod ('ACK') after every sentence; Adjacent-Channel Interference is two people shouting over each other in overlapping voices.",
        what: "Wi-Fi is a **Half-Duplex** shared RF medium governed by **CSMA/CA** (Carrier Sense Multiple Access with Collision Avoidance). Channels in 2.4 GHz are 20 MHz wide but spaced only 5 MHz apart, leaving ONLY **Channels 1, 6, and 11** non-overlapping.",
        why: "Adjacent-Channel Interference (using Ch 3 or 8) causes corrupted un-decodable noise, which is far worse than Co-Channel Contention (sharing Ch 1 politely via CSMA/CA).",
        how: "Before transmitting, a station performs Clear Channel Assessment (CCA), waits DIFS + a random Backoff slot, sends the frame, and waits for an immediate L2 `802.11 ACK` (if missed, it assumes collision, doubles the Contention Window, and retries). In 5 GHz, UNII-2/2e channels (52-144) require **DFS (Dynamic Frequency Selection)** to vacate within 10s if airport/weather radar appears.",
        realWorld: "In dense offices, use **20 MHz or 40 MHz** channels on 5 GHz (never 80 MHz, which consumes 4 channels at once and causes severe co-channel overlap!).",
        commonMistakes: "Enabling 80 MHz or 160 MHz wide channels on 5 GHz in a multi-floor office building - benchmarks look fast for 1 user in an empty room, then collapse when 40 laptops connect.",
        techDeepDive: [
          { label: "Hidden Node Problem & RTS/CTS (NAV)", detail: "Two clients on opposite sides of an AP may not hear each other and collide at the AP. Optional RTS/CTS handshakes broadcast a Network Allocation Vector (NAV) timer telling all nearby stations how long to stay silent." },
          { label: "Channel Bonding Noise Penalty & MIMO", detail: "Doubling channel width (20 -> 40 -> 80 MHz) doubles throughput ceiling BUT raises thermal noise floor by +3 dB per doubling (hurting SNR at range). MIMO uses multiple spatial antennas (2x2, 4x4) and TxBF Beamforming to multiply capacity." }
        ]
      },
      {
        title: "BSS/ESS, Enterprise Architecture, Fast Roaming & WPA2/WPA3",
        analogy: "Autonomous APs are solo musicians; Controller-managed Lightweight APs are an orchestra following one conductor; 802.11r is handing your VIP pass directly to the next door guard without re-checking your passport.",
        what: "One AP radio forms a **BSS** identified by its **BSSID** (radio MAC). Multiple APs sharing the same **SSID** form an **ESS** across a wired Ethernet switch fabric. Enterprise security uses **WPA3-SAE** (Personal) or **WPA2/WPA3-Enterprise (802.1X + RADIUS)**.",
        why: "Static PSK passwords leak when staff leave; 802.1X EAP-TLS authenticates each device with revocable X.509 certificates and assigns dynamic VLANs.",
        how: "Clients decide WHEN to roam (often around `-70 dBm`). **802.11k** supplies a Neighbor Report list so the client skips scanning all 25 channels; **802.11v** lets the AP hint better neighbors; **802.11r (Fast BSS Transition)** caches the Pairwise Master Key (PMK) across APs so roaming skips full 802.1X/RADIUS roundtrips (`<50 ms`!). **WPA3-SAE (Dragonfly)** prevents offline GPU dictionary cracking of captured 4-way handshakes and enforces Protected Management Frames (PMF/802.11w) against deauth spoofing.",
        realWorld: "Disable legacy `802.11b` rates (1, 2, 5.5, 11 Mbps) on enterprise SSIDs so slow beacons don't hog airtime.",
        commonMistakes: "Broadcasting 6+ SSIDs on every AP: management beacons at lowest basic rates eat >25% of channel airtime before a single user packet is sent!",
        theory: [
          "Wireless Troubleshooting Checklist: (1) Check Signal & SNR (`netsh wlan show interfaces`: aim for >= -67 dBm / >= 25 dB SNR), (2) Check Channel Interference (avoid overlapping 2.4 GHz channels like 3 or 8; avoid 80 MHz in dense 5 GHz offices), (3) Verify 802.1X/RADIUS logs if authentication stalls, and (4) Confirm AP trunk VLAN tagging if clients connect to Wi-Fi but get no DHCP IP."
        ],
        cliTitle: "Inspecting Windows Wi-Fi Association, Signal & Link Rate",
        cliExample: "C:\\> netsh wlan show interfaces\nName                   : Wi-Fi\nState                  : connected\nSSID                   : Corp-WiFi\nBSSID                  : 00:1a:2b:3c:4d:5e\nRadio type             : 802.11ax\nChannel                : 36\nReceive rate (Mbps)    : 866.7\nSignal                 : 84% (-58 dBm)"
      }
    ],
    quiz: [
      {
        level: "Beginner",
        question: "Which three 20 MHz channels in the 2.4 GHz band are completely non-overlapping?",
        options: ["Channels 1, 2, 3", "Channels 1, 6, 11", "Channels 2, 7, 12", "Channels 36, 40, 44"],
        correct: 1,
        explainCorrect: "Because each 2.4 GHz channel is 20-22 MHz wide and centers are 5 MHz apart, Channels 1, 6, and 11 are the only 3 non-overlapping set.",
        explainWrong: "36, 40, 44 are in the 5 GHz band.",
        lessonRef: "Channels, CSMA/CA Contention & Interference"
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
        explainCorrect: "Wi-Fi links are bidirectional; a 15 mW laptop radio cannot talk back as far as a 1000 mW AP, and oversized cells cause co-channel interference and delayed roaming.",
        explainWrong: "Lowering AP power to match client power creates balanced, fast-roaming micro-cells.",
        lessonRef: "RF Physics, dBm Math & IEEE 802.11 Generations"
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
        lessonRef: "BSS/ESS, Enterprise Architecture, Fast Roaming & WPA2/WPA3"
      }
    ]
  },

  {
    id: "s1-m11",
    sectionId: "sec1",
    number: 11,
    title: "Network Security Fundamentals",
    level: "Intermediate",
    duration: "55 min",
    summary: "Master defensive network security engineering: CIA triad, top-down ACLs & wildcard masks, stateful inspection vs NGFW & IDS/IPS, NAT/PAT mechanics, IPsec (IKEv2 + ESP) & TLS VPNs, 802.1X NAC, and Zero Trust.",
    labId: "nat_firewall",
    keyTerms: [
      { term: "Stateful Inspection", def: "Tracks TCP/UDP connection tables so legitimate return packets are permitted without wide-open inbound rules." },
      { term: "PAT (NAT Overload)", def: "Multiplexes thousands of internal private IPs onto 1 public IP by mapping unique source port numbers." },
      { term: "IPsec (IKEv2 + ESP)", def: "IKEv2 (UDP 500/4500) exchanges keys; ESP (IP Proto 50) encrypts and authenticates IP packets." },
      { term: "Zero Trust (ZTNA)", def: "Continuous identity, device posture, and least-privilege verification per app session regardless of network location." }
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
        title: "Security Principles, ACLs, Stateful Firewalls & IDS/IPS",
        analogy: "A stateless ACL is a guard checking tickets both entering and leaving; a Stateful Firewall remembers who exited and lets their reply back in; an IPS actively inspects bags inline and confiscates threats.",
        what: "Network defense protects Confidentiality, Integrity, and Availability (CIA Triad) via Defense-in-Depth. Stateless ACLs filter L3/L4 headers top-down with an implicit `deny any` at the end. Stateful Firewalls track session state; NGFWs add L7 App-ID, TLS inspection, and inline IPS (vs passive out-of-band IDS).",
        why: "Perimeter defense alone fails once malware lands on one endpoint; layered ACLs, zones, and inline IPS contain lateral spread.",
        how: "ACLs use **Wildcard Masks** (`0` = must match, `255` = don't care; e.g., `10.10.10.0 0.0.0.255` matches `/24`). Evaluation stops at the **FIRST matching rule**, so place specific permits/denies above broad rules! Stateful firewalls inspect `SYN`, create a 5-tuple session entry, and fast-path return `SYN-ACK` and data packets.",
        realWorld: "Always place public web/mail servers in an isolated **DMZ** zone so a compromised web server cannot directly reach internal HR/Finance VLANs.",
        commonMistakes: "Adding a new `permit` line at the bottom of an ACL after a broad `deny ip any any` - it is unreachable dead code!",
        cliTitle: "Extended ACL Wildcard & Top-Down Evaluation",
        cliExample: "ip access-list extended CORP_TO_SERVERS\n ! Specific permits FIRST\n permit tcp 10.10.10.0 0.0.0.255 10.10.60.0 0.0.0.255 eq 443\n permit tcp 10.10.10.0 0.0.0.255 10.10.60.0 0.0.0.255 eq 22\n ! Explicitly log & block management VLAN access\n deny ip any 10.10.70.0 0.0.0.255 log\n ! Implicit deny ip any any applies automatically"
      },
      {
        title: "NAT, PAT & VPN Cryptography (IPsec & TLS VPN)",
        analogy: "PAT is a corporate receptionist sharing one public phone number across 500 internal extensions; IPsec is sealing every office parcel inside an armored truck between two branches.",
        what: "Static NAT maps 1 private IP <-> 1 public IP (for DMZ servers). **PAT (NAT Overload)** maps thousands of private `IP:Port` sockets to 1 public IP using unique translated source ports. **IPsec** encrypts Site-to-Site WAN tunnels; **SSL/TLS VPNs** (or WireGuard) connect remote laptops.",
        why: "Conserves scarce public IPv4 addresses and protects confidential corporate traffic crossing untrusted public ISP backbones.",
        how: "IPsec **IKEv2** (UDP 500, or UDP 4500 when NAT-Traversal is detected) authenticates peers (certificates/PSK) and negotiates symmetric AES-GCM keys. Then **ESP (IP Protocol 50)** encrypts + integrity-checks packets. **Tunnel Mode** (Site-to-Site) wraps the entire original IP packet inside a new outer IP header; **Transport Mode** keeps the original IP header (often paired with GRE).",
        realWorld: "Remember IPsec adds ~56-73 bytes of overhead; clamp TCP MSS to `1360` bytes on tunnel interfaces to prevent Path MTU fragmentation blackholes.",
        commonMistakes: "Assuming NAT is a security firewall! NAT breaks unsolicited inbound connections by side effect, but true security requires explicit stateful zone policies and segmentation.",
        table: {
          headers: ["NAT Variant", "Mapping Rule", "Primary Use Case"],
          rows: [
            ["Static NAT (1:1)", "1 Private IP <-> 1 Public IP", "Exposing dedicated servers with consistent IP"],
            ["Dynamic NAT", "N Private IPs -> Pool of M Public IPs", "Legacy outbound pools (exhausts if N > M)"],
            ["PAT / Overload", "Thousands of Private IP:Ports -> 1 Public IP", "Standard home/enterprise outbound Internet"],
            ["Destination NAT (DNAT)", "Public IP:Port -> Internal DMZ IP:Port", "Port forwarding / Load Balancer VIPs"],
            ["NAT64", "IPv6 Client -> IPv4 Server translation", "IPv6-only mobile/cloud networks reaching IPv4"]
          ]
        }
      },
      {
        title: "802.1X NAC, Zero Trust & Secure Management Plane",
        analogy: "Traditional castle-and-moat trusted everyone inside the lobby; Zero Trust checks your badge, fingerprint, and laptop health at EVERY vault door.",
        what: "**802.1X NAC** authenticates endpoints at switch ports/Wi-Fi before granting LAN access. **Zero Trust (ZTNA)** replaces broad network-level VPNs with identity- and posture-verified per-application access. Secure management locks down SSHv2, SNMPv3, Syslog-TLS, and TACACS+.",
        why: "Remote work, SaaS, and ransomware mean the 'trusted internal LAN' assumption no longer holds.",
        how: "In 802.1X, the switch/AP (**Authenticator**) drops all user IP traffic on an unauthenticated port, allowing only **EAPOL** frames to pass to the **RADIUS** server. Upon valid certificate/credential verification, RADIUS returns `Access-Accept` + dynamic VLAN/ACL.",
        realWorld: "Always place switch/router/AP management interfaces in an isolated Management VLAN (e.g., VLAN 70) reachable only via MFA-protected jump hosts.",
        commonMistakes: "Leaving Telnet, HTTP management GUIs, or default vendor credentials enabled on switches and printers.",
        theory: [
          "Defense-in-Depth combines five defensive layers: (1) Physical/L2 Access Control (802.1X NAC, Port Security, DHCP Snooping, DAI), (2) Network Segmentation (VLANs, VRFs, Internal Firewalls), (3) Perimeter & Inspection (NGFW, IPS, DMZ), (4) Encryption in Transit (TLS 1.3, IPsec, SSHv2), and (5) Continuous Visibility (Syslog, NetFlow, SIEM alerts)."
        ],
        subTopics: [
          {
            name: "Firewalls, Stateful Inspection & ACLs",
            theory: [
              "Stateless ACLs inspect each packet's IP/Port in isolation top-to-bottom until first match. Stateful Firewalls track active TCP/UDP sessions in memory so legitimate return packets are automatically permitted.",
              "Next-Gen Firewalls (NGFWs) inspect up to Layer 7 (App-ID, URL filtering, TLS inspection) to catch attacks hidden inside allowed ports like TCP 443."
            ],
            troubleshoot: "Watch for shadowed rules (a broad Deny placed above a specific Permit) and asymmetric return paths breaking stateful inspection."
          },
          {
            name: "IDS vs IPS",
            theory: [
              "An IDS (Intrusion Detection System) sits out-of-band on a mirrored switch SPAN/TAP port, analyzing copies of traffic and generating SIEM alerts without blocking.",
              "An IPS (Intrusion Prevention System) sits inline in the traffic path, actively dropping exploits, SQL injections, and known malware payloads in real time."
            ],
            example: "NGFWs typically run inline IPS signatures on all Untrust-to-DMZ and Trust-to-Untrust policies."
          },
          {
            name: "IPsec & SSL/TLS VPNs",
            theory: [
              "Site-to-Site IPsec VPNs link branch offices to HQ/Cloud over the Internet using IKEv2 (UDP 500/4500) + ESP (IP Proto 50) AES-GCM encryption.",
              "Remote-Access SSL/TLS VPNs (TCP/UDP 443) and WireGuard create encrypted tunnels from employee laptops directly into corporate apps."
            ],
            troubleshoot: "Verify matching IKEv2 encryption/hash/DH proposals and clamp TCP MSS to ~1360 bytes on tunnel interfaces."
          },
          {
            name: "Segmentation, Zero Trust & 802.1X NAC",
            theory: [
              "Network Segmentation isolates departments, IoT, Guest Wi-Fi, and Servers into separate VLANs/Zones so a single infected laptop cannot scan the entire company.",
              "802.1X NAC authenticates devices via EAP + RADIUS before unlocking switch/Wi-Fi ports, while Zero Trust verifies user identity, MFA, and device health per application session."
            ],
            example: "An unpatched contractor laptop fails NAC posture check and is quarantined onto a restricted remediation VLAN."
          }
        ],
        techDeepDive: [
          { label: "Layer 2 Attacks & Switch Mitigations", detail: "MAC Flooding (CAM overflow -> Port Security max-MAC limit); ARP Spoofing (-> Dynamic ARP Inspection); Rogue DHCP (-> DHCP Snooping trust); VLAN Hopping double-tagging / DTP (-> `switchport nonegotiate` + dedicated unused Native VLAN)." }
        ]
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
        explainCorrect: "Firewalls and ACLs end with an implicit `deny all` (default-deny), dropping unmatched traffic.",
        explainWrong: "Default-allow would leave networks exposed.",
        lessonRef: "Security Principles, ACLs, Stateful Firewalls & IDS/IPS"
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
        lessonRef: "NAT, PAT & VPN Cryptography (IPsec & TLS VPN)"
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
        explainWrong: "Both analyze L3-L7 signatures and anomalies.",
        lessonRef: "Security Principles, ACLs, Stateful Firewalls & IDS/IPS"
      }
    ]
  },

  {
    id: "s1-m12",
    sectionId: "sec1",
    number: 12,
    title: "Network Troubleshooting Methodology & Tools",
    level: "Advanced",
    duration: "65 min",
    summary: "Master systematic OSI-layered troubleshooting (Bottom-Up, Top-Down, Divide-and-Conquer), failure signatures (duplex, VLAN, DNS, DHCP, MTU blackholes, asymmetric routing), and the full CLI + Wireshark/tcpdump diagnostic arsenal.",
    labId: "noc_troubleshoot",
    keyTerms: [
      { term: "Divide-and-Conquer", def: "Start at L3 (`ping` IP) -> if OK, troubleshoot L4-L7 (ports/DNS/TLS); if fail, check L1-L3 (link/VLAN/ARP/route)." },
      { term: "PMTUD Blackhole", def: "Large packets drop silently over VPN/VXLAN tunnels when DF=1 and ICMP Frag Needed is blocked." },
      { term: "RST vs Timeout", def: "TCP `Connection Refused` (RST) means host reached & port closed; `Timed Out` means firewall silent drop or routing blackhole." },
      { term: "tcpdump / Wireshark", def: "Packet capture revealing exact L2-L7 headers, DupACKs, retransmissions, DNS RCODEs, and TLS alerts." }
    ],
    diagramSvg: `
      <svg viewBox="0 0 820 175" class="sim-svg">
        <text x="410" y="22" text-anchor="middle" fill="#14b8a6" font-size="13" font-weight="800">Divide-and-Conquer Troubleshooting Decision Tree</text>
        <rect x="290" y="38" width="240" height="36" rx="8" fill="rgba(6,182,212,0.18)" stroke="#06b6d4"/>
        <text x="410" y="61" text-anchor="middle" fill="currentColor" font-size="12" font-weight="700">Step 1: ping &lt;Target IP&gt; (L3 Test)</text>

        <line x1="340" y1="74" x2="190" y2="104" stroke="#f43f5e" stroke-width="2"/>
        <line x1="480" y1="74" x2="630" y2="104" stroke="#10b981" stroke-width="2"/>
        <text x="235" y="92" fill="#fb7185" font-size="10.5" font-weight="700">FAILS (L1-L3 Issue)</text>
        <text x="530" y="92" fill="#34d399" font-size="10.5" font-weight="700">SUCCEEDS (L4-L7 Issue)</text>

        <rect x="35" y="105" width="330" height="58" rx="8" fill="rgba(244,63,94,0.1)" stroke="#f43f5e"/>
        <text x="200" y="125" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Check Link -> ipconfig -> ping GW -> arp</text>
        <text x="200" y="145" text-anchor="middle" fill="#94a3b8" font-size="10.5">Verify VLAN, Mask, Default Route &amp; traceroute</text>

        <rect x="455" y="105" width="330" height="58" rx="8" fill="rgba(16,185,129,0.1)" stroke="#10b981"/>
        <text x="620" y="125" text-anchor="middle" fill="currentColor" font-size="11" font-weight="700">Check DNS (Resolve-DnsName) -> Port (Test-NetConnection)</text>
        <text x="620" y="145" text-anchor="middle" fill="#94a3b8" font-size="10.5">Verify TLS cert, MTU/PMTU, &amp; tcpdump/Wireshark</text>
      </svg>
    `,
    concepts: [
      {
        title: "Systematic Troubleshooting Methodology",
        analogy: "A skilled mechanic never swaps an engine before checking fuel, spark, and error codes. Isolate the failing layer first, change ONE variable at a time, and verify.",
        what: "Structured troubleshooting follows 6 disciplined steps: (1) Define symptoms & blast radius (1 host, 1 VLAN, or whole site?), (2) Gather facts & recent change logs, (3) Choose an isolation strategy (**Bottom-Up** L1->L7, **Top-Down** L7->L1, or **Divide-and-Conquer** starting at L3), (4) Form hypothesis, (5) Test & apply fix, (6) Verify and document.",
        why: "Randomly rebooting routers erases volatile ARP/MAC/session state needed to find root cause and often triggers secondary outages.",
        how: "Divide-and-Conquer sequence: `ping 127.0.0.1` (Windows TCP/IP stack) -> `ipconfig /all` (valid IP/Mask/GW?) -> `ping <Gateway>` (L1/L2 VLAN/ARP/Wi-Fi) -> `ping <Remote IP>` (L3 routing) -> `Resolve-DnsName <hostname>` / `nslookup` (L7 DNS) -> `Test-NetConnection <IP> -Port <Port>` (L4 firewall/service).",
        realWorld: "Always distinguish `Connection Refused` (immediate TCP `RST`: network path works, target service is down/closed) from `Connection Timed Out` (silent firewall drop or missing return route).",
        commonMistakes: "Concluding a server is offline solely because `ping` times out - many cloud security groups drop ICMP while serving HTTPS TCP/443 normally!",
        techDeepDive: [
          { label: "Interface Status Codes (L1 / L2)", detail: "`up/up` = healthy; `down/down` = L1 physical fault (unplugged, bad SFP, speed mismatch); `up/down` = L1 OK but L2 protocol down (encapsulation/keepalive mismatch); `administratively down/down` = `shutdown` configured; `err-disabled` = tripped by BPDU Guard or Port Security." },
          { label: "Switch Interface Error Counters", detail: "CRC/FCS errors = bad cable/optic/EMI; Runts (<64B) & Late Collisions = duplex mismatch or excessive cable length; Output Drops = link congestion buffer overflow (needs QoS or higher speed)." }
        ]
      },,
      {
        title: "Classic L1-L7 Failure Signatures & MTU Blackholes",
        analogy: "An MTU blackhole is like a courier whose envelopes fit through the mail slot, while large boxes get thrown out silently because the return-receipt postcard ('Too Big!') was blocked.",
        what: "Experienced engineers recognize recurring protocol failure signatures across physical links, switching, IP/routing, DNS/DHCP, and MTU.",
        why: "Recognizing signatures cuts Mean Time to Resolution (MTTR) from hours to minutes.",
        how: "Key signatures: (1) **APIPA `169.254.x.x`**: L1 link is up, but DHCP failed (wrong VLAN or missing `ip helper-address`). (2) **Duplex Mismatch**: link works, but `show interface` shows rising late collisions & CRC errors and TCP crawls at ~2 Mbps. (3) **MTU Blackhole**: 64-byte pings and SSH banners work, yet large TLS/HTTPS payloads hang! Caused when IPsec/GRE/VXLAN shrinks tunnel MTU below 1500 and a firewall blocks `ICMP Type 3 Code 4`.",
        realWorld: "Fix MTU blackholes permanently with TCP MSS Clamping (`ip tcp adjust-mss 1360`) on VPN/tunnel interfaces.",
        commonMistakes: "Running `ping` with default 32/64-byte packets and assuming the path is healthy for 1500-byte application traffic.",
        subTopics: [
          {
            name: "Physical & Interface Checks",
            theory: [
              "Always verify Layer 1 before touching routing or DNS: check link lights, SFP optic insertion, `Get-NetAdapter` status, and switch `show interface` counters.",
              "Look for `up/down` (L2 protocol mismatch), `err-disabled` (BPDU Guard or Port Security tripped), or rising CRC/Late Collision counters (bad cable or duplex mismatch)."
            ],
            example: "A user reports no network: `Get-NetAdapter` shows `Disconnected` -> faulty wall patch cord replaced in 2 minutes."
          },
          {
            name: "IP, DHCP & VLAN Checks",
            theory: [
              "Run `ipconfig /all`. A `169.254.x.x` APIPA address proves DHCP failed (wrong switch VLAN, missing `ip helper-address`, or full DHCP pool).",
              "Verify Subnet Mask and Default Gateway match the VLAN design; a `/25` vs `/24` mismatch causes half the subnet to fail ARP."
            ],
            example: "Run `ipconfig /release` then `ipconfig /renew` after moving a switch port to the right VLAN."
          },
          {
            name: "Routing & Firewall Drops",
            theory: [
              "Run `tracert -d <IP>` to see which Layer 3 hop stops responding. If traffic goes to the wrong exit (e.g., private `10.x` leaking out to public ISP), a specific static/OSPF route is missing.",
              "Run `Test-NetConnection <IP> -Port <Port>`: `TcpTestSucceeded : False` with instant reset means server port is closed; multi-second timeout means firewall drop or missing return route."
            ],
            example: "Ping works (`10.10.60.50`), yet port `8443` fails -> firewall ACL or stopped app service."
          },
          {
            name: "DNS & Wireless Diagnostics",
            theory: [
              "Run `Resolve-DnsName <host>` and `ping <IP>` to separate DNS failures from IP routing failures.",
              "On Wi-Fi, run `netsh wlan show interfaces` to inspect RSSI signal %, PHY rate, channel, and BSSID roaming."
            ],
            example: "`ping 8.8.8.8` succeeds while `Resolve-DnsName google.com` times out -> replace broken DNS IP."
          }
        ],
        workedExample: {
          title: "Diagnosing a Silent IPsec Tunnel MTU Blackhole",
          steps: [
            "1. Test standard ping: `ping 10.50.1.10` -> 100% success (64 bytes fits inside 1420B tunnel).",
            "2. Test max unfragmented Ethernet payload (1500B - 20B IP - 8B ICMP = 1472B) with Don't Fragment bit set: `ping -f -l 1472 10.50.1.10` -> 100% packet loss!",
            "3. Binary search payload down (`1400` fails, `1360` succeeds) -> confirms effective tunnel MTU is ~1388 bytes and PMTUD ICMP is blocked.",
            "4. Apply `ip tcp adjust-mss 1340` on tunnel interface -> HTTPS & API transfers immediately recover."
          ]
        }
      },
      {
        title: "Essential CLI & Packet Capture Arsenal",
        analogy: "OS CLI commands are your stethoscope; `tcpdump` and Wireshark are your high-speed X-ray showing every single bit on the wire.",
        what: "Fluency across Windows CLI (`ipconfig`, `Get-NetIPConfiguration`, `ping`, `tracert`, `nslookup`, `Resolve-DnsName`, `arp`, `netstat`, `Get-NetTCPConnection`, `route`) and packet capture (`pktmon`, Wireshark) lets you prove exactly where packets drop.",
        why: "Dashboards show 5-minute averages; Windows CLI & packet captures reveal microsecond retransmissions, exact DNS RCODEs (`NXDOMAIN`, `SERVFAIL`), and TCP `RST` sources.",
        how: "On Windows, use `pktmon` (built-in Windows Packet Monitor) or Wireshark with capture filters (`host 10.10.60.50 and tcp port 443`) so captures stay compact and fast.",
        realWorld: "Top Wireshark display filter for instant health triage: `tcp.analysis.retransmission || tcp.analysis.duplicate_ack || tcp.flags.reset == 1`.",
        commonMistakes: "Forgetting to disable name resolution in `netstat -ano` (`-n` prevents slow reverse-DNS lookups on every socket!).",
        cliTitle: "Essential Windows Diagnostic Playbook (CMD & PowerShell)",
        cliExample: "# 1. Interface, IP, Gateway & ARP\nipconfig /all && route print && arp -a\nPS C:\\> Get-NetIPConfiguration\n\n# 2. Path MTU & Hop-by-Hop Trace\nping -f -l 1472 10.50.1.10                 # Windows PMTUD test\ntracert -d 8.8.8.8                         # Skip reverse-DNS delay\n\n# 3. DNS, Open Sockets & Built-in Windows Packet Capture\nResolve-DnsName www.example.com\nnetstat -ano | findstr :443\npktmon filter add -p 443 && pktmon start --etw -m real-time",
        table: {
          headers: ["Tool / Command", "Windows Shell", "What It Proves"],
          rows: [
            ["ipconfig /all | Get-NetIPConfiguration", "CMD / PowerShell", "IP, subnet mask, gateway, DNS servers, link state, MAC"],
            ["ping / ping -f -l 1472", "CMD / PowerShell", "L3 reachability, RTT, packet loss, and Path MTU limits"],
            ["tracert -d | Test-NetConnection -TraceRoute", "CMD / PowerShell", "Hop-by-hop L3 path, routing loops, where packets drop"],
            ["arp -a | Get-NetNeighbor", "CMD / PowerShell", "Cached IP-to-MAC mappings on the local subnet"],
            ["nslookup | Resolve-DnsName", "CMD / PowerShell", "DNS delegation path, A/AAAA/MX/TXT records, TTL"],
            ["netstat -ano | Get-NetTCPConnection", "CMD / PowerShell", "Listening TCP/UDP sockets, states, owning PID"],
            ["route print | Get-NetRoute", "CMD / PowerShell", "Windows routing table and active default gateway"],
            ["pktmon / Wireshark", "Windows Capture", "Full L2-L7 packet decode, DupACKs, RSTs, TLS alerts"]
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
        explainCorrect: "Direct IP pings succeed (proving L1-L3 connectivity), while hostname resolution fails (`ERR_NAME_NOT_RESOLVED`), pointing directly to DNS.",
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
        explainCorrect: "IPsec headers add ~50-70 bytes of overhead, shrinking tunnel MTU below 1500. If Path MTU Discovery (ICMP Fragmentation Needed) is blocked, large 1500B segments silently blackhole!",
        explainWrong: "Small packets fit inside the tunnel MTU, which is why tiny pings pass.",
        lessonRef: "Classic L1-L7 Failure Signatures & MTU Blackholes"
      }
    ]
  }
);
