import { useRef, useState, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(useGSAP, Draggable);

export default function App() {
  const container = useRef();
  const headingRef = useRef();
  const sliderRef = useRef();
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [terminalLogs, setTerminalLogs] = useState(["SYS_LOAD: OK", "NET_CONN: SECURE"]);

  // 1. Synthesize Pure Web Audio UI Click/Beep (No external assets needed)
  const playClickSound = (frequency = 800, duration = 0.03, type = "sine") => {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.type = type;
      oscillator.frequency.value = frequency;
      
      gainNode.gain.setValueAtTime(0.05, audioCtx.currentTime); // keep volume low/subtle
      gainNode.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (e) {
      // Browser audio context blocked until user gesture
    }
  };

  // 2. Custom Tracking Cursor
  const handleMouseMove = (e) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
  };

  // 3. Matrix Text Scramble Glitch Effect
  const handleScramble = () => {
    playClickSound(1200, 0.1, "square");
    const originalText = "CYBER_ARCHITECT";
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";
    let iterations = 0;
    
    const interval = setInterval(() => {
      if (!headingRef.current) return clearInterval(interval);
      headingRef.current.innerText = originalText
        .split("")
        .map((letter, index) => {
          if (index < iterations) return originalText[index];
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");
        
      if (iterations >= originalText.length) clearInterval(interval);
      iterations += 1 / 3;
    }, 30);
  };

  // 4. Continuous Ambient Background System Logs
  useEffect(() => {
    const logPool = [
      "CRON_JOB: Clear buffer cache... DONE",
      "SEC_CHECK: Zero-day exploits... 0 FOUND",
      "PACKET_INBOUND: Port 8080 active",
      "SYS_TEMP: CPU core grid optimal (38°C)",
      "SYNC: Neural network state locked"
    ];
    
    const logInterval = setInterval(() => {
      const randomLog = logPool[Math.floor(Math.random() * logPool.length)];
      const timestamp = new Date().toLocaleTimeString();
      setTerminalLogs(prev => [`[${timestamp}] ${randomLog}`, prev[0]]);
      playClickSound(400, 0.01, "triangle"); // tiny tick sound for logs
    }, 4000);

    return () => clearInterval(logInterval);
  }, []);

  // 5. GSAP Layout Sequences & Slider Binding
  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(".nav-item", { y: -50, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power4.out" })
      .from(".glitch-title", { scale: 0.8, opacity: 0, duration: 0.8, ease: "back.out(1.7)" }, "-=0.2")
      .from(".grid-card", { y: 40, opacity: 0, duration: 0.6, stagger: 0.15, ease: "power2.out" }, "-=0.4")
      .from(".slider-section", { opacity: 0, y: 50, duration: 0.8, ease: "power3.out" }, "-=0.2");

    Draggable.create(sliderRef.current, {
      type: "x",
      bounds: { minX: -800, maxX: 0 },
      inertia: true,
      edgeResistance: 0.65,
      onDragStart: () => playClickSound(150, 0.05, "sine"),
    });
  }, { scope: container });

  const projects = [
    { id: "PRJ_01", title: "PROJECT_Aegis", tech: "REACT // RUST", desc: "Decentralized security firewall interface tracking zero-day network threats." },
    { id: "PRJ_02", title: "NEURAL_LINK_v4", tech: "GSAP // THREE.JS", desc: "Biometric monitoring dashboard feeding real-time user cognitive feedback graphs." },
    { id: "PRJ_03", title: "CHRONOS_DATA", tech: "TAILWIND // NODE", desc: "High-frequency temporal database built for distributed financial networks." },
    { id: "PRJ_04", title: "VIRTUAL_VOID", tech: "WEBGL // SHADERS", desc: "Experimental 3D simulation running fully hardware-accelerated particle matrices." }
  ];

  return (
    <div 
      ref={container}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-neutral-950 text-neutral-100 font-mono overflow-x-hidden p-6 cursor-none select-none pb-32"
    >
      {/* Dynamic Glow Cursor */}
      <div 
        className="pointer-events-none fixed top-0 left-0 w-8 h-8 rounded-full border border-cyan-400 bg-cyan-500/10 shadow-[0_0_15px_rgba(34,211,238,0.5)] -translate-x-1/2 -translate-y-1/2 transition-transform duration-75 ease-out z-50 hidden md:block"
        style={{ left: `${cursorPos.x}px`, top: `${cursorPos.y}px` }}
      />

      {/* Cyber Grid Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f1f_1px,transparent_1px),linear-gradient(to_bottom,#1f1f1f_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      {/* Header */}
      <header className="relative w-full max-w-6xl mx-auto flex justify-between items-center py-4 border-b border-neutral-800 z-10">
        <div className="nav-item text-cyan-400 font-bold tracking-wider text-xl">SYS.INIT//</div>
        <nav className="flex gap-8 text-sm uppercase tracking-widest text-neutral-400">
          <a href="#" onMouseEnter={() => playClickSound(900, 0.02)} className="nav-item hover:text-cyan-400 transition-colors">PROJECTS</a>
          <a href="#" onMouseEnter={() => playClickSound(900, 0.02)} className="nav-item hover:text-cyan-400 transition-colors">STATUS</a>
          <a href="#" onMouseEnter={() => playClickSound(900, 0.02)} className="nav-item hover:text-cyan-400 transition-colors">CONNECT</a>
        </nav>
      </header>

      {/* Main Content Hero */}
      <main className="relative max-w-6xl mx-auto mt-16 flex flex-col items-center justify-center text-center z-10">
        
        {/* Dynamic Running Logs Ticker */}
        <div className="w-full max-w-md bg-neutral-900/60 border border-neutral-800/80 p-3 rounded text-left mb-8 h-16 overflow-hidden text-[10px] text-emerald-400/80 tracking-tight">
          {terminalLogs.map((log, idx) => (
            <div key={idx} className="truncate font-mono">{log}</div>
          ))}
        </div>

        <p className="text-xs uppercase tracking-[0.5em] text-cyan-500/70 mb-4">SYSTEM PROTOCOL ACTIVATED</p>
        
        <h1 
          ref={headingRef}
          onMouseEnter={handleScramble}
          className="glitch-title text-5xl md:text-8xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-neutral-100 to-neutral-400 pb-2 cursor-none"
        >
          CYBER_ARCHITECT
        </h1>

        <p className="max-w-md text-neutral-400 text-xs md:text-sm mt-6 leading-relaxed border-l-2 border-cyan-500 pl-4 text-left">
          Designing premium immersive visual pipelines, interactive web interfaces, and high-frequency frontend networks.
        </p>

        {/* Core Stats Display Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mt-20 text-left">
          {[
            { id: "01", title: "QUANTUM INTERFACES", desc: "Ultra-smooth interactive layers hooked to device inputs." },
            { id: "02", title: "KINETIC ENGINE", desc: "Hardware-accelerated rendering using sequential math pipelines." },
            { id: "03", title: "NEURAL LOGIC", desc: "Dynamic script injections and smart content delivery systems." }
          ].map((card) => (
            <div 
              key={card.id} 
              onMouseEnter={() => playClickSound(600, 0.02, "triangle")}
              className="grid-card p-6 border border-neutral-800 bg-neutral-900/40 backdrop-blur-sm group hover:border-cyan-500/50 transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-cyan-500/5 rounded-full blur-2xl group-hover:bg-cyan-500/10 transition-colors" />
              <span className="text-xs text-cyan-500/60 font-bold block mb-2">// BLOCK_{card.id}</span>
              <h3 className="text-lg font-bold tracking-wide mb-2 group-hover:text-cyan-400 transition-colors">{card.title}</h3>
              <p className="text-sm text-neutral-400 leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </section>

        {/* Project Slider */}
        <section className="slider-section w-full mt-28 text-left relative">
          <div className="flex justify-between items-end mb-6 border-b border-neutral-800 pb-4">
            <div>
              <span className="text-xs text-cyan-500/60 font-bold block mb-1">// ARCHIVE_LOGS</span>
              <h2 className="text-2xl font-bold tracking-wider">DECRYPTED_PROJECTS</h2>
            </div>
            <span className="text-xs text-neutral-500 tracking-widest hidden md:block">[ CLICK + DRAG HORIZONTALLY ]</span>
          </div>

          <div className="w-full overflow-hidden cursor-grab active:cursor-grabbing py-4">
            <div ref={sliderRef} className="flex gap-6 w-max pl-2">
              {projects.map((project, i) => (
                <div 
                  key={i}
                  onMouseEnter={() => playClickSound(700, 0.01)}
                  className="w-[300px] md:w-[400px] h-[250px] p-6 border border-neutral-800 bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 relative flex flex-col justify-between group hover:border-cyan-400/30 transition-colors duration-300 select-none"
                >
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-xs bg-neutral-800 text-neutral-400 px-2 py-0.5 font-bold tracking-widest">{project.id}</span>
                      <span className="text-[10px] text-cyan-400/80 tracking-widest">{project.tech}</span>
                    </div>
                    <h4 className="text-xl font-bold text-neutral-100 mb-2 tracking-tight group-hover:text-cyan-400 transition-colors">{project.title}</h4>
                    <p className="text-xs md:text-sm text-neutral-400 leading-relaxed">{project.desc}</p>
                  </div>
                  
                  <div className="text-[11px] text-neutral-600 font-bold tracking-wider pt-4 border-t border-neutral-900 flex justify-between items-center">
                    <span>STATUS: OPERATIONAL</span>
                    <span className="group-hover:text-cyan-400 group-hover:translate-x-1 transition-all">➔</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}