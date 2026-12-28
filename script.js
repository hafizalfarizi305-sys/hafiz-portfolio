/* ==========================================================================
   Hafiz Salman Alfarizi — Portfolio Interactivity & Crystalline Prism Canvas
   ========================================================================== */

(() => {
  "use strict";

  // -------------------- PROJECT TECHNICAL DATA (from PDFs) --------------------
  const PROJECT_DATA = {
    p1: {
      kicker: "PROJECT 01 • NETWORK INFRASTRUCTURE DESIGN",
      title: "Small Office Network Design & Implementation",
      pdf: "assets/projects/Project%2001%20-%20Small%20Office%20Network%20Design%20%26%20Implementation.pdf",
      overview:
        "Perancangan dan implementasi infrastruktur jaringan kantor skala kecil menggunakan Cisco Packet Tracer untuk tiga kelompok pengguna (IT, Staff, dan Guest). Komunikasi antar-VLAN dikelola melalui metode Router-on-a-Stick, alamat IP didistribusikan otomatis via DHCP, serta keamanan akses diperketat dengan Extended ACL.",
      objectives: [
        "Mengimplementasikan segmentasi VLAN untuk memisahkan lalu lintas IT, STAFF, dan GUEST.",
        "Mengonfigurasi IEEE 802.1Q Trunking pada tautan Router (G0/0) dan Switch (Gig0/2).",
        "Mengaktifkan Inter-VLAN Routing (Router-on-a-Stick) dan tiga DHCP Pool otomatis.",
        "Menerapkan Extended ACL inbound pada G0/0.30 untuk menolak akses Guest menuju SERVER-IT."
      ],
      tableTitle: "Arsitektur VLAN & Alokasi IP (Subnet Mask 255.255.255.0)",
      headers: ["VLAN ID", "Nama", "Network", "Gateway", "Alokasi Perangkat"],
      rows: [
        ["10", "IT", "192.168.10.0/24", "192.168.10.1", "SERVER-IT (Static .10), PC-IT (DHCP .21)"],
        ["20", "STAFF", "192.168.20.0/24", "192.168.20.1", "PC-STAFF-1 (DHCP .21), PC-STAFF-2"],
        ["30", "GUEST", "192.168.30.0/24", "192.168.30.1", "PC-GUEST (DHCP .21) — ACL Restricted"]
      ],
      note:
        "Hasil validasi: seluruh fitur (VLAN, Trunk 802.1Q, DHCP binding, Inter-VLAN routing dengan 0% packet loss, serta Extended ACL) berjalan sesuai rencana. Akses Guest ke gateway 192.168.30.1 tetap berhasil (4/4), sedangkan akses menuju SERVER-IT (192.168.10.10) menghasilkan Destination host unreachable.",
      deliverables: [
        "Project_01_Small_Office_Network_Design.pkt",
        "Verifikasi show vlan brief & show interfaces trunk",
        "Verifikasi show ip dhcp binding",
        "Bukti ICMP Ping & Extended ACL Restriction"
      ]
    },
    p2: {
      kicker: "PROJECT 02 • PACKET CAPTURE & PROTOCOL ANALYSIS",
      title: "Network Traffic Monitoring & Analysis",
      pdf: "assets/projects/Project%2002%20%E2%80%94%20Network%20Traffic%20Monitoring%20%26%20Analysis.pdf",
      overview:
        "Pemantauan dan analisis lalu lintas jaringan berbasis bukti paket menggunakan Wireshark pada lingkungan virtual Host-Only antara Windows Host (192.168.56.1/24) dan Ubuntu 24.04 LTS Guest VM (192.168.56.103/24) melalui Oracle VirtualBox.",
      objectives: [
        "Menangkap paket jaringan langsung pada adapter Host-Only (Ethernet 2) dalam format PCAPNG.",
        "Menginspeksi struktur header ICMP, TCP Three-Way Handshake, HTTP, dan UDP.",
        "Menginterpretasikan statistik lalu lintas melalui Protocol Hierarchy, IPv4 Conversations, dan I/O Graph."
      ],
      tableTitle: "Ringkasan Temuan Pengujian Protokol",
      headers: ["Area Analisis", "Frame / Port", "Temuan Terukur"],
      rows: [
        ["ICMP Ping", "Frame 14–15", "4 sent, 4 received (0% loss); Type 8/0, ID 1, Seq 5, RTT 0.573 ms"],
        ["TCP Handshake", "Frame 2, 3, 4", "SYN (0x002) → SYN-ACK (0x012, Ack=1) → ACK (0x010) port 55147 ↔ 8000"],
        ["HTTP Traffic", "Frame 5 & 10", "GET / HTTP/1.1 dibalas HTTP/1.0 200 OK (2021 bytes, 4.346100 ms)"],
        ["UDP Traffic", "Frame 30 (:9999)", "63 bytes (payload 21 bytes: 'Halo UDP dari Windows'), tanpa handshake"],
        ["Protocol Hierarchy", "26 frame total", "IPv4 (13), IPv6 (9), ICMP (8), ICMPv6 (7), ARP (4), IGMP (3), UDP (2)"],
        ["IPv4 Conversations", "3 percakapan", "Utama: .56.1 ↔ .56.103 (8 paket, 592 bytes, durasi 3.012635 s)"]
      ],
      note:
        "Catatan analitik: jumlah frame pada berbagai lapisan Protocol Hierarchy bersifat hierarkis (saling tumpang tindih) sehingga tidak dijumlahkan linear. Pada I/O Graph interval 1 detik, puncak trafik tercatat ±8 dan 4 paket/detik tanpa batang TCP Errors pada file capture ICMP_HostOnly_Test.pcapng.",
      deliverables: [
        "ICMP_HostOnly_Test.pcapng, TCP_Three_Way_Handshake.pcapng, UDP_Traffic_Analysis.pcapng",
        "Dokumentasi ICMP/TCP/HTTP/UDP Analysis (.txt)",
        "Traffic_Statistics.txt, Network_Traffic_Visualization.txt, Project_02_Final_Report.txt"
      ]
    },
    p3: {
      kicker: "PROJECT 03 • MININET-BASED NETWORK SIMULATION",
      title: "Network Performance Evaluation",
      pdf: "assets/projects/Project%2003%20%E2%80%94%20Network%20Performance%20Evaluation.pdf",
      overview:
        "Evaluasi performa jaringan virtual menggunakan Mininet 2.3.0, Open vSwitch 3.3.9, dan iperf3 3.16 di Ubuntu 24.04.5 LTS. Topologi single switch (h1 — s1 — h2) diuji pada tiga skenario berbeda untuk membandingkan latency (RTT), throughput, packet loss, dan TCP retransmissions.",
      objectives: [
        "Membangun topologi single,2 (2 host, 1 virtual switch mode ovsbr) dan memverifikasi pingall (0% dropped).",
        "Mengukur RTT/loss menggunakan ICMP ping -c 10 serta throughput/retransmissions dengan iperf3 -t 10.",
        "Membandingkan performa Baseline vs Limited Bandwidth (5 Mbps/link) vs Increased Delay (100 Mbps + 50 ms/link)."
      ],
      tableTitle: "Perbandingan Metrik Antar-Skenario",
      headers: ["Skenario", "Konfigurasi Link", "Avg RTT", "Receiver Throughput", "ICMP Loss", "TCP Retr"],
      rows: [
        ["Baseline", "Default (tanpa limit/delay)", "0.137 ms", "20.0 Gbits/sec", "0%", "2,501"],
        ["Limited Bandwidth", "5 Mbps/link, no delay", "0.219 ms", "4.69 Mbits/sec", "0%", "0"],
        ["Increased Delay", "100 Mbps, 50 ms/link", "202.188 ms", "41.0 Mbits/sec", "0%", "3"]
      ],
      note:
        "Keterbatasan eksperimen: simulasi berjalan di lingkungan virtual (Oracle VirtualBox), sehingga angka throughput baseline (20.0 Gbps) tidak merepresentasikan kapasitas jaringan fisik. Evaluasi menunjukkan bahwa packet loss ICMP 0% saja belum cukup — analisis harus menggabungkan latency, throughput, dan TCP retransmissions.",
      deliverables: [
        "Project_03_Final_Report.txt & Test_Results.txt",
        "Screenshot topologi & uji baseline (01–03)",
        "Screenshot skenario Limited BW & Increased Delay (04–07)"
      ]
    },
    p4: {
      kicker: "PROJECT 04 • EMBEDDED SYSTEM & MQTT TELEMETRY",
      title: "Automatic IoT Clothesline System Using ESP8266",
      pdf: "assets/projects/Project%2004%20-%20Automatic%20IoT%20Clothesline%20System%20Using%20ESP8266.pdf",
      overview:
        "Prototipe sistem jemuran otomatis berbasis mikrokontroler ESP8266 NodeMCU dan sensor hujan MH-RD dengan aktuator servo MG996R 360°. Data cuaca, status jemuran, dan perintah kontrol dipertukarkan dua arah melalui broker MQTT HiveMQ serta dipantau melalui Node-RED Dashboard dan notifikasi Telegram Bot.",
      objectives: [
        "Mengintegrasikan sensor MH-RD (D1/GPIO5), servo MG996R (D2/GPIO4), dan kapasitor 1000 µF pada jalur daya 5V.",
        "Mengimplementasikan logika non-blocking timer millis() (tunda cerah 3 detik & durasi servo 45 detik).",
        "Menghubungkan 5 topik MQTT dua arah antara ESP8266 dan dashboard Node-RED 'Monitoring Jemuran 1'."
      ],
      tableTitle: "Daftar Topik MQTT (broker.hivemq.com:1883)",
      headers: ["Topik MQTT", "Publisher → Subscriber", "Payload / Fungsi"],
      rows: [
        ["jemuran_hafiz/sensor", "ESP8266 → Node-RED", "0 (Cerah) atau 100 (Hujan) untuk Gauge Sensor"],
        ["jemuran_hafiz/cuaca", "ESP8266 → Node-RED", "Teks CERAH / HUJAN saat berubah atau tiap 2 detik"],
        ["jemuran_hafiz/status", "ESP8266 → Node-RED", "TERBUKA / TERTUTUP / BERGERAK_* (retained) & pemicu Telegram"],
        ["jemuran_hafiz/mode", "Node-RED → ESP8266", "Perintah kontrol AUTO / BUKA / TUTUP (retain: true)"],
        ["jemuran_hafiz/riwayat", "ESP8266 → Node-RED", "Log aktivitas terbaru (disimpan maks. 6 entri di context)"]
      ],
      note:
        "Catatan teknis jujur dari dokumentasi: servo MG996R 360° pada prototipe hanya teramati berputar searah jarum jam sehingga dikontrol berbasis durasi 45 detik (PULSE_GERAK = 1000 µs, PULSE_STOP = 1500 µs), bukan sudut presisi. Koneksi broker publik port 1883 juga belum memakai TLS dan direkomendasikan diamankan untuk implementasi produksi.",
      deliverables: [
        "Firmware Arduino IDE ESP8266 (kredensial Wi-Fi disamarkan)",
        "Flow Node-RED Dashboard 'Monitoring Jemuran 1' + Telegram",
        "Dokumentasi wiring, foto prototipe & QR video demonstrasi"
      ]
    }
  };

  // -------------------- CRYSTAL PRISM CANVAS BACKGROUND --------------------
  const canvas = document.getElementById("prismCanvas");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let shards = [];
    let rays = [];
    let sparks = [];
    let pointerX = 0.5;
    let pointerY = 0.35;
    let targetX = 0.5;
    let targetY = 0.35;
    let rafId = null;

    function seededRandom(seed) {
      let s = seed % 2147483647;
      if (s <= 0) s += 2147483646;
      return () => {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
      };
    }

    function buildScene() {
      const rand = seededRandom(7331);
      const scale = Math.max(width, height);

      // Moving & rotating crystalline shards distributed across the whole viewport (Dark Navy + Cyan ONLY)
      shards = [];
      const shardCount = Math.min(36, Math.max(18, Math.floor((width * height) / 38000)));
      for (let i = 0; i < shardCount; i++) {
        const size = 28 + rand() * 88;
        const speed = 0.22 + rand() * 0.42;
        const moveAngle = rand() * Math.PI * 2;
        const shapeAngleA = -0.3 + rand() * 0.6;
        const shapeAngleB = 1.9 + rand() * 0.9;
        const shapeAngleC = 3.8 + rand() * 1.1;
        const isWire = rand() > 0.64;
        const isBright = rand() > 0.72;
        const cyanTone = rand() > 0.42 ? "34, 211, 238" : "14, 165, 233";

        shards.push({
          x: rand() * width,
          y: rand() * height,
          vx: Math.cos(moveAngle) * speed,
          vy: Math.sin(moveAngle) * speed,
          rot: rand() * Math.PI * 2,
          vrot: (rand() > 0.5 ? 1 : -1) * (0.002 + rand() * 0.0045),
          size,
          // Local triangle vertices centered around origin for crisp rotation
          pts: [
            { x: Math.cos(shapeAngleA) * size, y: Math.sin(shapeAngleA) * size * 0.62 },
            { x: Math.cos(shapeAngleB) * size * (0.7 + rand() * 0.45), y: Math.sin(shapeAngleB) * size * 0.85 },
            { x: Math.cos(shapeAngleC) * size * (0.65 + rand() * 0.5), y: Math.sin(shapeAngleC) * size * 0.55 }
          ],
          alpha: isWire ? 0.08 + rand() * 0.1 : isBright ? 0.18 + rand() * 0.15 : 0.1 + rand() * 0.12,
          edgeAlpha: isBright ? 0.62 + rand() * 0.28 : 0.36 + rand() * 0.3,
          wire: isWire,
          bright: isBright,
          tone: cyanTone,
          phase: rand() * Math.PI * 2
        });
      }

      // Subtle long fracture light rays that slowly rotate/pulse behind the hero
      rays = [];
      const rayCount = 14;
      for (let i = 0; i < rayCount; i++) {
        rays.push({
          baseAngle: (Math.PI * 2 * i) / rayCount + (rand() - 0.5) * 0.24,
          speed: (i % 2 === 0 ? 1 : -1) * (0.00004 + rand() * 0.00005),
          length: scale * (0.5 + rand() * 0.52),
          width: 0.9 + rand() * 1.9,
          alpha: 0.09 + rand() * 0.14
        });
      }

      // Drifting constellation nodes that connect into shifting cyan triangular shard-meshes
      sparks = [];
      const nodeCount = Math.min(58, Math.max(28, Math.floor((width * height) / 22000)));
      for (let i = 0; i < nodeCount; i++) {
        const a = rand() * Math.PI * 2;
        const spd = 0.28 + rand() * 0.48;
        sparks.push({
          x: rand() * width,
          y: rand() * height,
          r: 1.4 + rand() * 2.1,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          alpha: 0.42 + rand() * 0.48,
          phase: rand() * Math.PI * 2
        });
      }
    }

    function resizeCanvas() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildScene();
      draw(0);
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);

      // Gentle pointer parallax
      pointerX += (targetX - pointerX) * 0.04;
      pointerY += (targetY - pointerY) * 0.04;
      const ox = (pointerX - 0.5) * 18;
      const oy = (pointerY - 0.5) * 14;

      // Ambient Dark Navy + Cyan prism core glow
      const cx = width * 0.55 + ox * 0.35;
      const cy = height * 0.3 + oy * 0.3;
      const glow = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(width, height) * 0.58);
      glow.addColorStop(0, "rgba(34, 211, 238, 0.18)");
      glow.addColorStop(0.28, "rgba(14, 165, 233, 0.10)");
      glow.addColorStop(0.6, "rgba(7, 18, 38, 0.04)");
      glow.addColorStop(1, "rgba(3, 7, 18, 0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const glow2 = ctx.createRadialGradient(width * 0.14, height * 0.78, 12, width * 0.14, height * 0.78, Math.max(width, height) * 0.44);
      glow2.addColorStop(0, "rgba(14, 165, 233, 0.16)");
      glow2.addColorStop(0.5, "rgba(8, 145, 178, 0.06)");
      glow2.addColorStop(1, "rgba(3, 7, 18, 0)");
      ctx.fillStyle = glow2;
      ctx.fillRect(0, 0, width, height);

      // Slowly rotating fracture light rays
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      for (const ray of rays) {
        const angle = ray.baseAngle + (prefersReducedMotion ? 0 : time * ray.speed);
        const endX = cx + Math.cos(angle) * ray.length;
        const endY = cy + Math.sin(angle) * ray.length;
        const lg = ctx.createLinearGradient(cx, cy, endX, endY);
        lg.addColorStop(0, `rgba(165, 243, 252, ${ray.alpha})`);
        lg.addColorStop(0.38, `rgba(34, 211, 238, ${ray.alpha * 0.55})`);
        lg.addColorStop(1, "rgba(14, 165, 233, 0)");
        ctx.strokeStyle = lg;
        ctx.lineWidth = ray.width;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }
      ctx.restore();

      // Update & draw moving cyan constellation nodes + shifting triangular mesh edges (inspired by satriaps.my.id)
      const maxDist = Math.min(185, Math.max(125, width * 0.135));
      for (const n of sparks) {
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;
          n.x = Math.max(0, Math.min(width, n.x));
          n.y = Math.max(0, Math.min(height, n.y));
        }
      }

      // Draw connecting lines and subtle translucent triangular facets between close nodes
      for (let i = 0; i < sparks.length; i++) {
        const a = sparks[i];
        for (let j = i + 1; j < sparks.length; j++) {
          const b = sparks[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxDist) {
            const strength = 1 - dist / maxDist;
            ctx.strokeStyle = `rgba(34, 211, 238, ${strength * 0.56})`;
            ctx.lineWidth = 0.85 + strength * 0.85;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      // Draw glowing cyan dots at nodes
      for (const n of sparks) {
        const twinkle = prefersReducedMotion ? 1 : 0.7 + 0.3 * Math.sin(time * 0.0024 + n.phase);
        ctx.save();
        ctx.fillStyle = `rgba(103, 232, 249, ${n.alpha * twinkle})`;
        ctx.shadowColor = "rgba(34, 211, 238, 0.8)";
        ctx.shadowBlur = 7;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Update & draw floating, rotating crystalline prism shards
      for (const s of shards) {
        if (!prefersReducedMotion) {
          s.x += s.vx;
          s.y += s.vy;
          s.rot += s.vrot;
          const pad = s.size + 24;
          if (s.x < -pad) s.x = width + pad;
          if (s.x > width + pad) s.x = -pad;
          if (s.y < -pad) s.y = height + pad;
          if (s.y > height + pad) s.y = -pad;
        }

        const shimmer = prefersReducedMotion ? 1 : 0.78 + 0.22 * Math.sin(time * 0.0018 + s.phase);
        ctx.save();
        ctx.translate(s.x + ox * 0.25, s.y + oy * 0.25);
        ctx.rotate(s.rot);

        ctx.beginPath();
        ctx.moveTo(s.pts[0].x, s.pts[0].y);
        ctx.lineTo(s.pts[1].x, s.pts[1].y);
        ctx.lineTo(s.pts[2].x, s.pts[2].y);
        ctx.closePath();

        if (!s.wire) {
          const grad = ctx.createLinearGradient(s.pts[0].x, s.pts[0].y, s.pts[1].x, s.pts[1].y);
          grad.addColorStop(0, `rgba(165, 243, 252, ${s.alpha * 1.6 * shimmer})`);
          grad.addColorStop(0.5, `rgba(${s.tone}, ${s.alpha * shimmer})`);
          grad.addColorStop(1, "rgba(6, 18, 42, 0.04)");
          ctx.fillStyle = grad;
          ctx.fill();
        }

        if (s.bright) {
          ctx.shadowColor = "rgba(34, 211, 238, 0.72)";
          ctx.shadowBlur = 11;
        }
        ctx.strokeStyle = `rgba(165, 243, 252, ${s.edgeAlpha * shimmer})`;
        ctx.lineWidth = s.bright ? 1.35 : 0.95;
        ctx.stroke();

        // Subtle inner crystal ridge line for sharp faceted look
        if (!s.wire) {
          ctx.strokeStyle = `rgba(103, 232, 249, ${s.edgeAlpha * 0.42 * shimmer})`;
          ctx.lineWidth = 0.65;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(s.pts[0].x, s.pts[0].y);
          ctx.moveTo(0, 0);
          ctx.lineTo(s.pts[1].x, s.pts[1].y);
          ctx.stroke();
        }

        ctx.restore();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    }

    window.addEventListener("resize", resizeCanvas);
    window.addEventListener(
      "pointermove",
      (e) => {
        targetX = e.clientX / Math.max(width, 1);
        targetY = e.clientY / Math.max(height, 1);
      },
      { passive: true }
    );

    resizeCanvas();
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(draw);
    }

    window.addEventListener("beforeunload", () => {
      if (rafId) cancelAnimationFrame(rafId);
    });
  }

  // -------------------- MOBILE NAVIGATION --------------------
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");

  if (navToggle && navLinks) {
    navToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navItems.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });

    document.addEventListener("click", (e) => {
      if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // -------------------- ACTIVE NAV ON SCROLL --------------------
  const sections = document.querySelectorAll("main section[id]");
  if (sections.length && "IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navItems.forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // -------------------- SCROLL REVEAL --------------------
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "0px 0px -30px 0px" }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    // Ensure jumping via anchor links immediately reveals the target section
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener("click", () => {
        const targetId = anchor.getAttribute("href");
        if (targetId && targetId.length > 1) {
          const target = document.querySelector(targetId);
          if (target && target.classList.contains("reveal")) {
            target.classList.add("is-visible");
          }
        }
      });
    });
  }

  // -------------------- PROJECT FILTER --------------------
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
      });
    });
  });

  // -------------------- TOAST & COPY EMAIL --------------------
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2600);
  }

  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const text = copyBtn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast("Email disalin: " + text);
      } catch {
        // Fallback for restricted clipboard contexts
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
        showToast("Email disalin: " + text);
      }
    });
  }

  // -------------------- MODALS --------------------
  const projectModal = document.getElementById("projectModal");
  const projectModalKicker = document.getElementById("projectModalKicker");
  const projectModalTitle = document.getElementById("projectModalTitle");
  const projectModalBody = document.getElementById("projectModalBody");
  const projectModalPdf = document.getElementById("projectModalPdf");

  const docModal = document.getElementById("docModal");
  const docModalSub = document.getElementById("docModalSub");
  const docModalTitle = document.getElementById("docModalTitle");
  const docModalBody = document.getElementById("docModalBody");
  const docModalOpen = document.getElementById("docModalOpen");

  let lastFocusedEl = null;

  function openModal(modal) {
    lastFocusedEl = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modal.querySelector("[data-close-modal]");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modal) {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    if (modal === docModal && docModalBody) {
      docModalBody.innerHTML = "";
    }
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  document.querySelectorAll(".open-project-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const data = PROJECT_DATA[btn.dataset.project];
      if (!data || !projectModal) return;

      projectModalKicker.textContent = data.kicker;
      projectModalTitle.textContent = data.title;
      projectModalPdf.href = data.pdf;

      const objectivesHtml = data.objectives.map((o) => `<li>${escapeHtml(o)}</li>`).join("");
      const headersHtml = data.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join("");
      const rowsHtml = data.rows
        .map((r) => `<tr>${r.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`)
        .join("");
      const delivHtml = data.deliverables.map((d) => `<li>${escapeHtml(d)}</li>`).join("");

      projectModalBody.innerHTML = `
        <div class="modal-section">
          <h4>Ringkasan Proyek</h4>
          <p>${escapeHtml(data.overview)}</p>
        </div>
        <div class="modal-section">
          <h4>Tujuan &amp; Ruang Lingkup</h4>
          <ul class="bullet-list">${objectivesHtml}</ul>
        </div>
        <div class="modal-section">
          <h4>${escapeHtml(data.tableTitle)}</h4>
          <div class="modal-table-wrap">
            <table class="modal-table">
              <thead><tr>${headersHtml}</tr></thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        </div>
        <div class="modal-section">
          <div class="modal-note">${escapeHtml(data.note)}</div>
        </div>
        <div class="modal-section">
          <h4>Deliverables Dokumentasi</h4>
          <ul class="bullet-list">${delivHtml}</ul>
        </div>
      `;

      openModal(projectModal);
    });
  });

  document.querySelectorAll(".open-doc-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!docModal) return;
      const title = btn.dataset.docTitle || "Dokumen";
      const sub = btn.dataset.docSub || "Pratinjau Dokumen";
      const src = btn.dataset.docSrc || "#";
      const type = btn.dataset.docType || "pdf";

      docModalTitle.textContent = title;
      docModalSub.textContent = sub;
      docModalOpen.href = src;

      if (type === "image") {
        docModalBody.innerHTML = `<img src="${escapeHtml(src)}" alt="${escapeHtml(title)}" class="doc-image" />`;
      } else {
        docModalBody.innerHTML = `<iframe src="${escapeHtml(src)}" title="${escapeHtml(title)}" class="doc-frame"></iframe>`;
      }

      openModal(docModal);
    });
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModal(backdrop);
    });
    backdrop.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(backdrop));
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal(projectModal);
      closeModal(docModal);
    }
  });

  // -------------------- FOOTER YEAR --------------------
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
})();
