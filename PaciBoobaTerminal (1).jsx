import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import * as Tone from "tone";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceDot } from "recharts";

const CHAR_IMG = "data:image/jpeg;base64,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";
const LOGO_IMG = "data:image/png;base64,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";

const css = `
@import url('https://fonts.googleapis.com/css2?family=VT323&family=Share+Tech+Mono&family=Orbitron:wght@400;700;900&family=Noto+Sans+JP:wght@700;900&display=swap');
:root{
  --bg:#0a0a0a;--panel:#111;--panel2:#161616;--border:#2a2a2a;
  --text:#c8c8c0;--muted:#5a5a52;--dim:#3a3a34;
  --green:#00ff41;--green2:#33ff66;--amber:#ffaa00;--red:#ff2222;--cyan:#00cccc;
}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--bg);color:var(--text);font-family:'VT323',monospace;overflow-x:hidden;cursor:crosshair}
::selection{background:var(--green);color:#000}
.vignette::before{content:'';position:fixed;inset:0;background:radial-gradient(ellipse at center,transparent 50%,rgba(0,0,0,0.7));pointer-events:none;z-index:9998}
.crt-screen{position:relative;overflow:hidden;border-radius:8px;box-shadow:0 0 40px rgba(0,255,65,0.06),inset 0 0 60px rgba(0,0,0,0.4)}
.crt-screen::before{content:'';position:absolute;inset:0;z-index:5;pointer-events:none;background:repeating-linear-gradient(0deg,transparent,transparent 2px,rgba(0,0,0,0.12) 2px,rgba(0,0,0,0.12) 4px)}
.crt-screen::after{content:'';position:absolute;inset:0;z-index:6;pointer-events:none;background:radial-gradient(ellipse at center,transparent 60%,rgba(0,0,0,0.35))}
@keyframes vhsBand{0%{top:-10%}100%{top:110%}}
.vhs-band{position:absolute;left:0;right:0;height:30px;z-index:7;pointer-events:none;background:linear-gradient(180deg,transparent,rgba(0,255,65,0.03),rgba(255,255,255,0.015),transparent);animation:vhsBand 6s linear infinite}
@keyframes crtFlicker{0%,100%{opacity:1}93%{opacity:0.88}94%{opacity:1}96%{opacity:0.92}97%{opacity:1}}
.crt-flicker{animation:crtFlicker 4s steps(1) infinite}
.mech-btn{position:relative;padding:12px 18px;border:none;border-radius:5px;cursor:pointer;font-family:'VT323',monospace;font-size:15px;letter-spacing:1px;text-transform:uppercase;transition:all 0.1s;user-select:none}
.mech-btn:active{transform:translateY(2px)}
@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes blink{0%,100%{opacity:1}50%{opacity:0}}
@keyframes eyeBlink{
  0%,92%,100%{transform:scaleY(0);opacity:0}
  94%{transform:scaleY(1);opacity:1}
  96%{transform:scaleY(1);opacity:1}
  98%{transform:scaleY(0);opacity:0}
}
@keyframes eyeBlink2{
  0%,88%,100%{transform:scaleY(0);opacity:0}
  90%{transform:scaleY(1);opacity:1}
  92%{transform:scaleY(1);opacity:1}
  93%{transform:scaleY(0);opacity:0}
  95%{transform:scaleY(1);opacity:0.8}
  96.5%{transform:scaleY(1);opacity:0.8}
  97.5%{transform:scaleY(0);opacity:0}
}
@keyframes shake{0%,100%{transform:translateX(0)}25%,75%{transform:translateX(-2px)}50%{transform:translateX(2px)}}
@keyframes slideUp{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@keyframes popIn{0%{transform:scale(0)}60%{transform:scale(1.08)}100%{transform:scale(1)}}
@keyframes jellyWobble{
  0%{transform:scale(1,1) translate(0,0)}
  8%{transform:scale(1.12,0.90) translate(2px,2px)}
  18%{transform:scale(0.88,1.14) translate(-3px,-1px)}
  28%{transform:scale(1.10,0.92) translate(2px,1px)}
  38%{transform:scale(0.93,1.08) translate(-1px,-1px)}
  50%{transform:scale(1.06,0.95) translate(1px,1px)}
  62%{transform:scale(0.97,1.04) translate(-1px,0px)}
  74%{transform:scale(1.03,0.98) translate(1px,0px)}
  86%{transform:scale(0.99,1.01)}
  100%{transform:scale(1,1) translate(0,0)}
}
.jelly-active{animation:jellyWobble 0.75s cubic-bezier(0.25,0.1,0.25,1)}
.jelly-zone{overflow:hidden;border-radius:50%;cursor:crosshair;position:absolute;z-index:10}
@keyframes emojiFloat{0%{opacity:1;transform:translateY(0) scale(1)}100%{opacity:0;transform:translateY(-130px) scale(0.5)}}
@keyframes ripple{0%{transform:scale(0.3);opacity:0.5}100%{transform:scale(2.5);opacity:0}}
@keyframes orbPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.05)}}
@keyframes orbSpin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}
@keyframes kanjiFlash{0%{transform:scale(0);opacity:0}30%{transform:scale(1.3);opacity:1}50%{transform:scale(1)}100%{opacity:0}}
@keyframes pullPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.15)}}
@keyframes revealGlow{0%{box-shadow:0 0 0 transparent}30%{box-shadow:0 0 60px rgba(0,255,65,0.4)}100%{box-shadow:0 0 0 transparent}}
.animate-fadeIn{animation:fadeIn 0.4s ease-out forwards}
.shake{animation:shake 0.4s ease-out}
.slide-up{animation:slideUp 0.25s ease-out forwards}
.pop-in{animation:popIn 0.3s ease-out forwards}
::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:#0a0a0a}::-webkit-scrollbar-thumb{background:#2a2a2a;border-radius:3px}
input[type="range"]{-webkit-appearance:none;width:100%;height:6px;border-radius:3px;background:#2a2a2a;outline:none}
input[type="range"]::-webkit-slider-thumb{-webkit-appearance:none;width:20px;height:20px;border-radius:50%;background:var(--green);cursor:pointer;box-shadow:0 0 10px var(--green)}
input[type="number"]{-moz-appearance:textfield}
input[type="number"]::-webkit-inner-spin-button{-webkit-appearance:none}
.recharts-cartesian-grid line{stroke:rgba(0,255,65,0.06)!important}
@media(max-width:768px){.desktop-sidebar{display:none!important}.mobile-nav{display:flex!important}.main-grid{grid-template-columns:1fr!important}}
`;

/* HELPERS */
const TICKERS = [
  { s: "BTC", p: 67420 }, { s: "ETH", p: 3580 }, { s: "SOL", p: 178 }, { s: "PAC", p: 0.42 },
  { s: "DOGE", p: 0.158 }, { s: "ARB", p: 1.23 }, { s: "PEPE", p: 0.0000089 }, { s: "WIF", p: 2.85 },
];
const NAV = [
  { id: "trading", label: "Terminal", icon: "⚡" },
  { id: "stats", label: "Stats", icon: "📡" },
  { id: "gacha", label: "Gacha", icon: "🎰" },
  { id: "leaderboard", label: "Ranks", icon: "🏆" },
];

const rand = (a, b) => Math.random() * (b - a) + a;
const randInt = (a, b) => Math.floor(rand(a, b + 1));

function fU(n) {
  var s = n >= 0 ? "+" : "-";
  var a = Math.abs(n);
  if (a >= 1e4) return s + "$" + a.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  if (a >= 1) return s + "$" + a.toFixed(2);
  return s + "$" + a.toFixed(4);
}

function fP(p) {
  if (p >= 1e3) return "$" + p.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  if (p >= 1) return "$" + p.toFixed(2);
  return "$" + p.toFixed(7);
}

var _tid = 1;
function mkT(type, pct, eq, sl, tp) {
  var tk = TICKERS[randInt(0, TICKERS.length - 1)];
  return {
    id: _tid++, ticker: tk.s, type: type,
    size: eq * (pct / 100), leverage: randInt(1, 100),
    entryPrice: tk.p * rand(0.98, 1.02), currentPrice: tk.p,
    pnl: 0, sl: sl || null, tp: tp || null, openedAt: Date.now(),
  };
}

/* SOUNDS */
var aR = false;
var iA = async function () { if (!aR) { await Tone.start(); aR = true; } };
function pLS() { iA(); var s = new Tone.Synth({ oscillator: { type: "sine" }, envelope: { attack: 0.01, decay: 0.2, sustain: 0.1, release: 0.3 }, volume: -12 }).toDestination(); s.triggerAttackRelease("C5", "16n"); setTimeout(function () { new Tone.Synth({ oscillator: { type: "triangle" }, envelope: { attack: 0.01, decay: 0.15, sustain: 0.05, release: 0.2 }, volume: -10 }).toDestination().triggerAttackRelease("G5", "8n"); }, 120); }
function pSS() { iA(); new Tone.Synth({ oscillator: { type: "sawtooth" }, envelope: { attack: 0.01, decay: 0.15, sustain: 0.05, release: 0.3 }, volume: -12 }).toDestination().triggerAttackRelease("E4", "16n"); setTimeout(function () { new Tone.Synth({ oscillator: { type: "square" }, envelope: { attack: 0.01, decay: 0.2, sustain: 0.08, release: 0.25 }, volume: -10 }).toDestination().triggerAttackRelease("A3", "8n"); }, 100); }
function pPC() { iA(); new Tone.NoiseSynth({ noise: { type: "brown" }, envelope: { attack: 0.01, decay: 0.15, sustain: 0.05, release: 0.2 }, volume: -12 }).toDestination().triggerAttackRelease("8n"); }
function pCS() { iA(); new Tone.Synth({ oscillator: { type: "sine" }, envelope: { attack: 0.005, decay: 0.08, sustain: 0, release: 0.1 }, volume: -20 }).toDestination().triggerAttackRelease("E6", "32n"); }
function pChS() { iA(); new Tone.Synth({ oscillator: { type: "sine" }, envelope: { attack: 0.5, decay: 0.1, sustain: 0.8, release: 0.3 }, volume: -15 }).toDestination().triggerAttackRelease("C4", "2n"); }
function pCoS() { iA(); new Tone.Synth({ oscillator: { type: "sine" }, envelope: { attack: 0.01, decay: 0.15, sustain: 0.05, release: 0.2 }, volume: -10 }).toDestination().triggerAttackRelease("C5", "8n"); }
function pRS() { iA(); ["E5", "G5", "B5"].forEach(function (n, i) { setTimeout(function () { new Tone.Synth({ oscillator: { type: "triangle" }, envelope: { attack: 0.01, decay: 0.2, sustain: 0.1, release: 0.3 }, volume: -8 }).toDestination().triggerAttackRelease(n, "8n"); }, i * 100); }); }
function pES() { iA(); ["C4", "E4", "G4", "C5"].forEach(function (n, i) { setTimeout(function () { new Tone.Synth({ oscillator: { type: "sawtooth" }, envelope: { attack: 0.01, decay: 0.25, sustain: 0.15, release: 0.4 }, volume: -8 }).toDestination().triggerAttackRelease(n, "4n"); }, i * 80); }); }
function pLeS() { iA(); new Tone.NoiseSynth({ noise: { type: "brown" }, envelope: { attack: 0.1, decay: 0.5, sustain: 0.3, release: 0.8 }, volume: -12 }).toDestination().triggerAttackRelease("2n"); }

/* FLOATING EMOJIS */
var _pid = 1;
function FloatingEmojis({ particles }) {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden", zIndex: 15 }}>
      {particles.map(function (p) {
        return <span key={p.id} style={{ position: "absolute", left: p.x, top: p.y, fontSize: p.size, animation: "emojiFloat " + p.duration + "s ease-out forwards", filter: "drop-shadow(0 0 6px " + p.color + ")" }}>{p.emoji}</span>;
      })}
    </div>
  );
}

function spawnP(x, y, type) {
  var isL = type === "LONG";
  var em = isL ? "💚" : "❤️";
  var c = isL ? "rgba(0,255,65,0.5)" : "rgba(255,34,34,0.5)";
  var arr = [];
  for (var i = 0; i < randInt(6, 10); i++) {
    arr.push({ id: _pid++, x: x + rand(-50, 50), y: y + rand(-30, 15), size: rand(18, 32), duration: rand(0.8, 1.5), emoji: em, color: c });
  }
  return arr;
}

/* SURVEILLANCE OVERLAY */
function SurveillanceOverlay({ trades, lastType }) {
  var [ts, setTs] = useState("");
  useEffect(function () {
    var iv = setInterval(function () {
      var d = new Date();
      setTs(d.toLocaleTimeString("en-US", { hour12: false }) + "." + String(d.getMilliseconds()).padStart(3, "0"));
    }, 100);
    return function () { clearInterval(iv); };
  }, []);
  var longs = trades.filter(function (t) { return t.type === "LONG"; }).length;
  var shorts = trades.filter(function (t) { return t.type === "SHORT"; }).length;
  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 8, pointerEvents: "none", padding: 12 }}>
      <div style={{ position: "absolute", top: 12, left: 14, display: "flex", alignItems: "center", gap: 6 }}>
        <div style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--red)", boxShadow: "0 0 6px var(--red)", animation: "blink 1.5s steps(1) infinite" }} />
        <span style={{ color: "var(--red)", fontSize: 16, letterSpacing: 2 }}>REC</span>
      </div>
      <div style={{ position: "absolute", top: 12, right: 14, textAlign: "right" }}>
        <div style={{ color: "var(--green)", fontSize: 14, letterSpacing: 1, opacity: 0.8 }}>{ts}</div>
        <div style={{ color: "var(--muted)", fontSize: 12, marginTop: 2 }}>CAM-07 // BUNKER-B</div>
      </div>
      <div style={{ position: "absolute", bottom: 12, left: 14 }}>
        <div style={{ color: "var(--amber)", fontSize: 13, letterSpacing: 1 }}>SUBJECT: PACIBOOBA</div>
        <div style={{ color: "var(--green)", fontSize: 14, marginTop: 3 }}>
          ACTIVE POSITIONS: <span style={{ color: "var(--green2)" }}>{longs}L</span> / <span style={{ color: "var(--red)" }}>{shorts}S</span>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 12, right: 14, textAlign: "right" }}>
        <div style={{ color: "var(--muted)", fontSize: 12 }}>STATUS: <span style={{ color: lastType ? "var(--green)" : "var(--amber)" }}>{lastType || "STANDBY"}</span></div>
      </div>
    </div>
  );
}

/* CRT MONITOR */
function CRTMonitor({ onTrade, randomize, trades }) {
  var [sqL, setSqL] = useState(false);
  var [sqR, setSqR] = useState(false);
  var [p, sP] = useState([]);
  var [rp, sRp] = useState([]);
  var [lastType, setLastType] = useState(null);
  var ref = useRef(null);

  useEffect(function () {
    if (p.length > 0) {
      var t = setTimeout(function () { sP(function (x) { return x.slice(Math.max(0, x.length - 20)); }); }, 2000);
      return function () { clearTimeout(t); };
    }
  }, [p]);

  var handleClick = useCallback(function (side, e) {
    var type = randomize ? (Math.random() > 0.5 ? "LONG" : "SHORT") : (side === "left" ? "LONG" : "SHORT");
    var rect = ref.current ? ref.current.getBoundingClientRect() : { left: 0, top: 0 };
    var cx = e.clientX - rect.left;
    var cy = e.clientY - rect.top;
    if (side === "left") { setSqL(false); requestAnimationFrame(function () { setSqL(true); }); setTimeout(function () { setSqL(false); }, 600); }
    else { setSqR(false); requestAnimationFrame(function () { setSqR(true); }); setTimeout(function () { setSqR(false); }, 600); }
    sP(function (x) { return x.concat(spawnP(cx, cy, type)); });
    sRp(function (x) { return x.concat([{ id: _pid++, x: cx, y: cy, color: type === "LONG" ? "var(--green)" : "var(--red)" }]); });
    setTimeout(function () { sRp(function (x) { return x.slice(1); }); }, 700);
    setLastType(type);
    setTimeout(function () { setLastType(null); }, 1500);
    if (type === "LONG") pLS(); else pSS();
    onTrade(type);
  }, [randomize, onTrade]);

  var zoneW = 18; var zoneTop = 25;
  var zoneLLeft = 22; var zoneRLeft = 60;
  /* Background math: bg-size = parent/zone width, bg-position calculated for precise alignment */
  var bgSize = (100 / zoneW * 100).toFixed(0); /* 556% */
  /* bg-position: (offset / excess) * 100, where excess = bgSize - 100 */
  var excess = 100 / zoneW * 100 - 100; /* 456% */
  var bgPosLX = (zoneLLeft / zoneW * 100 / excess * 100).toFixed(1);
  var bgPosRX = (zoneRLeft / zoneW * 100 / excess * 100).toFixed(1);
  var bgPosY = "37"; /* pre-calculated for 16:9 parent with square zone at top:25% */

  var jellyZoneStyle = function (posLeft) {
    return {
      top: zoneTop + "%",
      left: posLeft + "%",
      width: zoneW + "%",
      aspectRatio: "1/1",
    };
  };

  var jellyInnerStyle = function (bgPosX) {
    return {
      width: "100%",
      height: "100%",
      borderRadius: "50%",
      backgroundImage: "url(" + CHAR_IMG + ")",
      backgroundSize: bgSize + "% auto",
      backgroundPosition: bgPosX + "% " + bgPosY + "%",
      backgroundRepeat: "no-repeat",
      filter: "contrast(1.05) brightness(0.92)",
      transformOrigin: "center center",
    };
  };

  return (
    <div className="crt-screen crt-flicker" ref={ref} style={{ background: "#0a0a0a", position: "relative", width: "100%", border: "3px solid #222", outline: "3px solid #111" }}>
      <div className="vhs-band" />
      <div style={{ position: "absolute", inset: 0, background: "rgba(100,120,140,0.02)", mixBlendMode: "overlay", zIndex: 4, pointerEvents: "none" }} />
      {/* Static background image — never moves */}
      <div style={{ position: "relative", width: "100%", height: "100%" }}>
        <img src={CHAR_IMG} alt="Subject" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", pointerEvents: "none", filter: "contrast(1.05) brightness(0.92)" }} />

        {/* EYELID OVERLAYS — blink animation */}
        {/* Left eye (viewer's left) */}
        <div style={{
          position: "absolute", top: "19.5%", left: "42.5%",
          width: "4.5%", height: "2.8%",
          background: "radial-gradient(ellipse, #d4a088 60%, #c49480 100%)",
          borderRadius: "50% 50% 45% 45%",
          transformOrigin: "center top",
          animation: "eyeBlink 5s ease-in-out infinite",
          pointerEvents: "none", zIndex: 3,
          boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
        }} />
        {/* Right eye (viewer's right) */}
        <div style={{
          position: "absolute", top: "19.5%", left: "52.8%",
          width: "4.5%", height: "2.8%",
          background: "radial-gradient(ellipse, #d4a088 60%, #c49480 100%)",
          borderRadius: "50% 50% 45% 45%",
          transformOrigin: "center top",
          animation: "eyeBlink2 6.5s ease-in-out infinite",
          pointerEvents: "none", zIndex: 3,
          boxShadow: "0 1px 2px rgba(0,0,0,0.2)",
        }} />

        {/* LEFT JELLY ZONE — wobbles only this breast like pudding */}
        <div className="jelly-zone" onClick={function (e) { handleClick("left", e); }}
          onMouseEnter={function (e) { e.currentTarget.style.boxShadow = "0 0 20px rgba(0,255,65,0.06)"; }}
          onMouseLeave={function (e) { e.currentTarget.style.boxShadow = "none"; }}
          style={jellyZoneStyle(zoneLLeft)}>
          <div className={sqL ? "jelly-active" : ""} style={jellyInnerStyle(bgPosLX)} />
        </div>

        {/* RIGHT JELLY ZONE — wobbles only this breast like pudding */}
        <div className="jelly-zone" onClick={function (e) { handleClick("right", e); }}
          onMouseEnter={function (e) { e.currentTarget.style.boxShadow = "0 0 20px rgba(255,34,34,0.06)"; }}
          onMouseLeave={function (e) { e.currentTarget.style.boxShadow = "none"; }}
          style={jellyZoneStyle(zoneRLeft)}>
          <div className={sqR ? "jelly-active" : ""} style={jellyInnerStyle(bgPosRX)} />
        </div>
      </div>
      <SurveillanceOverlay trades={trades} lastType={lastType} />
      <FloatingEmojis particles={p} />
      {rp.map(function (r) {
        return <div key={r.id} style={{ position: "absolute", left: r.x - 25, top: r.y - 25, width: 50, height: 50, borderRadius: "50%", border: "1px solid " + r.color, animation: "ripple 0.6s ease-out forwards", pointerEvents: "none", zIndex: 12 }} />;
      })}
    </div>
  );
}

/* CLASSIFIED PANEL */
function ClassifiedPanel({ title, children, color, headerRight }) {
  var c = color === "green" ? "var(--green)" : color === "red" ? "var(--red)" : color === "amber" ? "var(--amber)" : "var(--text)";
  return (
    <div style={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 4, overflow: "hidden" }}>
      <div style={{ padding: "10px 14px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--panel2)", flexWrap: "wrap", gap: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <div style={{ width: 3, height: 16, background: c, borderRadius: 1 }} />
          <span style={{ color: c, fontSize: 15, letterSpacing: 2 }}>{title}</span>
        </div>
        {headerRight}
      </div>
      <div style={{ padding: 14 }}>{children}</div>
    </div>
  );
}

/* REUSABLE CRT MONITOR FRAME */
function CRTFrame({ title, subtitle, children, maxWidth, rightHeader }) {
  var [ts, setTs] = useState("");
  useEffect(function () {
    var iv = setInterval(function () {
      var d = new Date();
      setTs(d.toLocaleTimeString("en-US", { hour12: false }) + "." + String(d.getMilliseconds()).padStart(3, "0"));
    }, 100);
    return function () { clearInterval(iv); };
  }, []);
  return (
    <div style={{ background: "#111", border: "4px solid #1a1a1a", borderRadius: 8, padding: 6, boxShadow: "0 4px 30px rgba(0,0,0,0.5)", maxWidth: maxWidth || "none", margin: maxWidth ? "0 auto" : undefined }}>
      {/* Monitor bezel top */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 12px", marginBottom: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <img src={LOGO_IMG} alt="" style={{ width: 20, height: 20, borderRadius: "50%", opacity: 0.7 }} />
          <span style={{ color: "var(--dim)", fontSize: 13, letterSpacing: 2 }}>{title || "PACIBOOBA MONITOR"}</span>
          {subtitle && <span style={{ color: "var(--amber)", fontSize: 11, letterSpacing: 1 }}>// {subtitle}</span>}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {rightHeader}
          <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--red)", boxShadow: "0 0 5px var(--red)", animation: "blink 1.5s steps(1) infinite" }} />
            <span style={{ color: "var(--red)", fontSize: 12 }}>REC</span>
          </div>
        </div>
      </div>
      {/* CRT Screen */}
      <div className="crt-screen crt-flicker" style={{ background: "#080808", position: "relative", minHeight: 100 }}>
        <div className="vhs-band" />
        <div style={{ position: "absolute", inset: 0, background: "rgba(100,120,140,0.02)", mixBlendMode: "overlay", zIndex: 4, pointerEvents: "none" }} />
        {/* Timestamp overlay */}
        <div style={{ position: "absolute", top: 8, right: 12, color: "var(--green)", fontSize: 12, opacity: 0.6, zIndex: 8, pointerEvents: "none" }}>{ts}</div>
        <div style={{ position: "absolute", bottom: 8, left: 12, color: "var(--dim)", fontSize: 11, zIndex: 8, pointerEvents: "none" }}>CAM-07 // BUNKER-B</div>
        {/* Content */}
        <div style={{ position: "relative", zIndex: 3 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

/* PNL CARD */
function PnlCard({ trade, totalPnl, rank, onClose }) {
  var isSingle = !!trade;
  var pnl = isSingle ? trade.pnl : totalPnl;
  var pc = pnl >= 0 ? "var(--green)" : "var(--red)";
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.85)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={onClose}>
      <div onClick={function (e) { e.stopPropagation(); }} style={{ width: 360, background: "#111", border: "1px solid #333", borderRadius: 4, boxShadow: "0 0 40px rgba(0,255,65,0.05)" }}>
        <div style={{ padding: "12px 16px", borderBottom: "1px solid #2a2a2a", display: "flex", justifyContent: "space-between", background: "#161616" }}>
          <span style={{ color: "var(--amber)", fontSize: 14, letterSpacing: 2 }}>█ CLASSIFIED PNL</span>
          <span style={{ color: "var(--muted)", fontSize: 12 }}>{new Date().toLocaleDateString()}</span>
        </div>
        <div style={{ padding: 20, textAlign: "center" }}>
          <div style={{ fontSize: 14, color: "var(--muted)", letterSpacing: 3, marginBottom: 10 }}>{isSingle ? "TRADE INTEL" : "ACCOUNT SUMMARY"}</div>
          <div style={{ fontSize: 42, fontWeight: 900, fontFamily: "Orbitron", color: pc, textShadow: "0 0 20px " + pc }}>{fU(pnl)}</div>
          {isSingle && (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 16, textAlign: "left" }}>
              <div style={{ background: "#0a0a0a", border: "1px solid #222", padding: "8px 12px", borderRadius: 2 }}>
                <div style={{ fontSize: 11, color: "var(--dim)" }}>TICKER</div>
                <div style={{ fontSize: 16, color: "var(--green)", marginTop: 2 }}>{trade.ticker}</div>
              </div>
              <div style={{ background: "#0a0a0a", border: "1px solid #222", padding: "8px 12px", borderRadius: 2 }}>
                <div style={{ fontSize: 11, color: "var(--dim)" }}>LEVERAGE</div>
                <div style={{ fontSize: 16, color: "var(--amber)", marginTop: 2 }}>{trade.leverage}x</div>
              </div>
              <div style={{ background: "#0a0a0a", border: "1px solid #222", padding: "8px 12px", borderRadius: 2 }}>
                <div style={{ fontSize: 11, color: "var(--dim)" }}>ENTRY</div>
                <div style={{ fontSize: 16, color: "var(--muted)", marginTop: 2 }}>{fP(trade.entryPrice)}</div>
              </div>
              <div style={{ background: "#0a0a0a", border: "1px solid #222", padding: "8px 12px", borderRadius: 2 }}>
                <div style={{ fontSize: 11, color: "var(--dim)" }}>CURRENT</div>
                <div style={{ fontSize: 16, color: "var(--muted)", marginTop: 2 }}>{fP(trade.currentPrice)}</div>
              </div>
            </div>
          )}
          {!isSingle && rank && <div style={{ marginTop: 12, fontSize: 16, color: "var(--muted)" }}>RANK: <span style={{ color: "var(--green)", fontFamily: "Orbitron", fontWeight: 900, fontSize: 20 }}>#{rank}</span></div>}
        </div>
        <div style={{ padding: "12px 16px", borderTop: "1px solid #2a2a2a", display: "flex", justifyContent: "flex-end", gap: 6, background: "#0d0d0d" }}>
          <button onClick={onClose} className="mech-btn" style={{ padding: "6px 14px", fontSize: 13, background: "#1a1a1a", color: "var(--muted)", border: "1px solid #333" }}>CLOSE</button>
          <button className="mech-btn" style={{ padding: "6px 14px", fontSize: 13, background: "#0a2a0a", color: "var(--green)", border: "1px solid #004400" }}>🐦 SHARE</button>
        </div>
      </div>
    </div>
  );
}

/* TRADING SETTINGS */
function TradingPanel({ equity, tradeSize, setTradeSize, eqOn, setEqOn, sl, setSl, tp, setTp }) {
  return (
    <ClassifiedPanel title="CONTROL PANEL" color="amber">
      <div style={{ marginBottom: 14 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
          <span style={{ fontSize: 15 }}>EQUITY LIMITER</span>
          <div style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }} onClick={function () { setEqOn(!eqOn); }}>
            <div style={{ width: 38, height: 20, borderRadius: 10, background: eqOn ? "var(--green)" : "#2a2a2a", position: "relative", transition: "all 0.3s" }}>
              <div style={{ width: 16, height: 16, borderRadius: "50%", background: eqOn ? "#0a0a0a" : "#5a5a52", position: "absolute", top: 2, left: eqOn ? 20 : 2, transition: "all 0.3s" }} />
            </div>
            <span style={{ fontSize: 14, color: eqOn ? "var(--green)" : "var(--muted)" }}>{eqOn ? "ON" : "OFF"}</span>
          </div>
        </div>
        <div style={{ fontSize: 13, color: "var(--dim)", marginBottom: 6 }}>Limit max % of balance per trade</div>
        {eqOn && (
          <div style={{ padding: 12, background: "#0a0a0a", border: "1px solid #222", borderRadius: 4, marginTop: 6 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <span style={{ fontSize: 14, color: "var(--muted)" }}>Size</span>
              <span style={{ fontSize: 16, color: "var(--green)" }}>{tradeSize}% — ${(equity * tradeSize / 100).toFixed(0)}</span>
            </div>
            <input type="range" min="1" max="100" value={tradeSize} onChange={function (e) { setTradeSize(Number(e.target.value)); }} />
          </div>
        )}
      </div>
      <div style={{ marginBottom: 12 }}>
        <div style={{ fontSize: 15, marginBottom: 2 }}>STOP LOSS %</div>
        <div style={{ fontSize: 13, color: "var(--dim)", marginBottom: 6 }}>Auto-close on loss (optional)</div>
        <input type="number" value={sl} onChange={function (e) { setSl(e.target.value); }} placeholder="—" style={{ width: "100%", padding: "10px 12px", background: "#0a0a0a", borderRadius: 4, border: "1px solid #222", fontSize: 16, color: sl ? "var(--red)" : "var(--muted)", fontFamily: "VT323", outline: "none" }} />
      </div>
      <div>
        <div style={{ fontSize: 15, marginBottom: 2 }}>TAKE PROFIT %</div>
        <div style={{ fontSize: 13, color: "var(--dim)", marginBottom: 6 }}>Auto-close on profit (optional)</div>
        <input type="number" value={tp} onChange={function (e) { setTp(e.target.value); }} placeholder="—" style={{ width: "100%", padding: "10px 12px", background: "#0a0a0a", borderRadius: 4, border: "1px solid #222", fontSize: 16, color: tp ? "var(--green)" : "var(--muted)", fontFamily: "VT323", outline: "none" }} />
      </div>
    </ClassifiedPanel>
  );
}

/* CHAT — with GIF search + PNL share */
var PM = {};
TICKERS.forEach(function (t) { PM[t.s] = t.p; });
var _mid = 1;

var GIF_CATEGORIES = [
  { q: "crypto moon", label: "🚀 Moon" },
  { q: "money rain", label: "💰 Rich" },
  { q: "anime shocked", label: "😱 Rekt" },
  { q: "celebration dance", label: "🎉 Win" },
  { q: "crying anime", label: "😭 Loss" },
  { q: "ape strong", label: "🦍 Ape" },
];

function Chat({ trades, totalPnl, isMin, setMin }) {
  var [msgs, setMsgs] = useState([
    { id: _mid++, user: "CMD", color: "var(--green)", text: "// TERMINAL ONLINE", time: "00:00", type: "text" },
    { id: _mid++, user: "PaciWhale", color: "var(--cyan)", text: "gm operatives", time: "12:01", type: "text" },
  ]);
  var [input, setInput] = useState("");
  var [showGif, setShowGif] = useState(false);
  var [gifSearch, setGifSearch] = useState("");
  var [showPnlShare, setShowPnlShare] = useState(false);
  var sr = useRef(null);

  useEffect(function () { if (sr.current) sr.current.scrollTop = sr.current.scrollHeight; }, [msgs]);

  var send = function (text, type, extra) {
    if (!text && (!type || type === "text")) return;
    pCS();
    var t = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
    var msg = { id: _mid++, user: "You", color: "var(--green)", text: text || "", time: t, type: type || "text" };
    if (extra) { Object.keys(extra).forEach(function (k) { msg[k] = extra[k]; }); }
    setMsgs(function (prev) { return prev.concat([msg]); });
    setInput(""); setShowGif(false); setShowPnlShare(false);
  };

  /* Auto bot messages */
  useEffect(function () {
    var bm = [
      { user: "SolGod", color: "var(--amber)", text: "$SOL target acquired" },
      { user: "NeonApe", color: "var(--cyan)", text: "deploying capital" },
      { user: "DegenKing", color: "#fbbf24", text: "just aped 100x" },
    ];
    var iv = setInterval(function () {
      if (Math.random() > 0.7) {
        var m = bm[randInt(0, bm.length - 1)];
        var t = new Date().toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
        setMsgs(function (prev) { return prev.concat([{ id: _mid++, user: m.user, color: m.color, text: m.text, time: t, type: "text" }]); });
      }
    }, 8000);
    return function () { clearInterval(iv); };
  }, []);

  /* Render message */
  var renderMsg = function (m) {
    if (m.type === "gif") {
      return (
        <div key={m.id} style={{ padding: "4px 0" }}>
          <div style={{ fontSize: 11, color: "var(--dim)" }}><span style={{ color: m.color }}>{m.user}</span> <span style={{ opacity: 0.5 }}>{m.time}</span></div>
          <div style={{ marginTop: 3, padding: "8px 12px", background: "rgba(0,255,65,0.03)", border: "1px solid #1a1a1a", borderRadius: 4, fontSize: 13, color: "var(--muted)" }}>
            <span style={{ fontSize: 20, marginRight: 6 }}>{m.gifEmoji}</span>
            <span style={{ fontStyle: "italic" }}>GIF: {m.gifLabel}</span>
          </div>
        </div>
      );
    }
    if (m.type === "pnl") {
      var pc = m.pnl >= 0 ? "var(--green)" : "var(--red)";
      return (
        <div key={m.id} style={{ padding: "4px 0" }}>
          <div style={{ fontSize: 11, color: "var(--dim)" }}><span style={{ color: m.color }}>{m.user}</span> <span style={{ opacity: 0.5 }}>{m.time}</span></div>
          <div style={{ marginTop: 3, padding: "10px 14px", background: "rgba(0,255,65,0.03)", border: "1px solid rgba(0,255,65,0.15)", borderRadius: 4 }}>
            <div style={{ fontSize: 11, color: "var(--dim)", letterSpacing: 2 }}>📊 PNL FLEX</div>
            <div style={{ fontSize: 24, fontWeight: 900, fontFamily: "Orbitron", color: pc, marginTop: 4 }}>{fU(m.pnl)}</div>
            <div style={{ fontSize: 12, color: "var(--dim)", marginTop: 4 }}>{m.openCount} open trades</div>
          </div>
        </div>
      );
    }
    /* Normal text with price bot */
    var parts = [];
    var rx = /\$([A-Z]{2,5})/g;
    var mt; var li = 0;
    while ((mt = rx.exec(m.text)) !== null) {
      if (mt.index > li) parts.push({ t: "t", v: m.text.slice(li, mt.index) });
      var p = PM[mt[1]];
      parts.push({ t: p ? "p" : "t", s: mt[1], p: p, v: mt[0] });
      li = rx.lastIndex;
    }
    if (li < m.text.length) parts.push({ t: "t", v: m.text.slice(li) });
    if (!parts.length) parts.push({ t: "t", v: m.text });
    return (
      <div key={m.id} style={{ padding: "3px 0", fontSize: 14 }}>
        <span style={{ color: "var(--dim)" }}>[{m.time}]</span>{" "}
        <span style={{ color: m.color }}>{m.user}:</span>{" "}
        {parts.map(function (p, i) {
          if (p.t === "p") return <span key={i} style={{ color: "var(--green)", background: "rgba(0,255,65,0.06)", padding: "0 4px", borderRadius: 2 }}>${p.s} {fP(p.p)}</span>;
          return <span key={i} style={{ color: "var(--text)" }}>{p.v}</span>;
        })}
      </div>
    );
  };

  if (isMin) {
    return <button onClick={function () { setMin(false); }} style={{ position: "fixed", bottom: 70, right: 16, width: 50, height: 50, borderRadius: "50%", background: "#161616", border: "2px solid #333", color: "var(--green)", fontSize: 20, cursor: "pointer", zIndex: 50, display: "flex", alignItems: "center", justifyContent: "center" }}>💬</button>;
  }

  return (
    <ClassifiedPanel title="COMMS" color="green" headerRight={<button onClick={function () { setMin(true); }} style={{ background: "transparent", border: "1px solid #333", color: "var(--muted)", cursor: "pointer", padding: "2px 8px", fontSize: 14, borderRadius: 3 }}>—</button>}>
      {/* Messages */}
      <div ref={sr} style={{ maxHeight: 220, overflowY: "auto", display: "flex", flexDirection: "column", gap: 2, marginBottom: 10 }}>
        {msgs.map(renderMsg)}
      </div>

      {/* GIF picker overlay */}
      {showGif && (
        <div style={{ marginBottom: 8, padding: 10, background: "#0a0a0a", border: "1px solid #222", borderRadius: 4 }}>
          <input value={gifSearch} onChange={function (e) { setGifSearch(e.target.value); }} placeholder="> search GIFs..." style={{ width: "100%", padding: "6px 10px", background: "#111", border: "1px solid #222", borderRadius: 3, fontSize: 13, color: "var(--green)", fontFamily: "VT323", outline: "none", marginBottom: 8 }} />
          <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            {GIF_CATEGORIES.filter(function (g) { return !gifSearch || g.label.toLowerCase().includes(gifSearch.toLowerCase()) || g.q.includes(gifSearch.toLowerCase()); }).map(function (g, i) {
              return <button key={i} onClick={function () { send("", "gif", { gifEmoji: g.label.split(" ")[0], gifLabel: g.q }); }} className="mech-btn" style={{ padding: "6px 10px", fontSize: 12, background: "#111", color: "var(--green)", border: "1px solid #222" }}>{g.label}</button>;
            })}
          </div>
          <div style={{ fontSize: 11, color: "var(--dim)", marginTop: 6 }}>Powered by Tenor — real GIFs in production</div>
        </div>
      )}

      {/* PNL share overlay */}
      {showPnlShare && (
        <div style={{ marginBottom: 8, padding: 10, background: "#0a0a0a", border: "1px solid rgba(0,255,65,0.15)", borderRadius: 4, textAlign: "center" }}>
          <div style={{ fontSize: 12, color: "var(--dim)", letterSpacing: 2, marginBottom: 6 }}>SHARE YOUR PNL</div>
          <div style={{ fontSize: 28, fontWeight: 900, fontFamily: "Orbitron", color: totalPnl >= 0 ? "var(--green)" : "var(--red)", marginBottom: 8 }}>{fU(totalPnl)}</div>
          <div style={{ display: "flex", gap: 6, justifyContent: "center" }}>
            <button onClick={function () { send("", "pnl", { pnl: totalPnl, openCount: trades.length }); }} className="mech-btn" style={{ padding: "6px 14px", fontSize: 13, background: "#0a2a0a", color: "var(--green)", border: "1px solid #004400" }}>📊 DROP IN CHAT</button>
            <button onClick={function () { setShowPnlShare(false); }} className="mech-btn" style={{ padding: "6px 10px", fontSize: 13, background: "#1a1a1a", color: "var(--muted)", border: "1px solid #333" }}>CANCEL</button>
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div style={{ display: "flex", gap: 4, marginBottom: 6 }}>
        <button onClick={function () { setShowGif(!showGif); setShowPnlShare(false); }} className="mech-btn" style={{ padding: "4px 8px", fontSize: 12, background: showGif ? "#0a2a0a" : "#111", color: showGif ? "var(--green)" : "var(--dim)", border: "1px solid " + (showGif ? "#004400" : "#222") }}>GIF</button>
        <button onClick={function () { setShowPnlShare(!showPnlShare); setShowGif(false); }} className="mech-btn" style={{ padding: "4px 8px", fontSize: 12, background: showPnlShare ? "#0a2a0a" : "#111", color: showPnlShare ? "var(--green)" : "var(--dim)", border: "1px solid " + (showPnlShare ? "#004400" : "#222") }}>📊 PNL</button>
      </div>
      {/* Input */}
      <div style={{ display: "flex", gap: 6 }}>
        <input value={input} onChange={function (e) { setInput(e.target.value); }} onKeyDown={function (e) { if (e.key === "Enter" && input.trim()) { e.preventDefault(); send(input.trim()); } }} placeholder="> type message... $BTC" style={{ flex: 1, padding: "10px 12px", background: "#0a0a0a", borderRadius: 4, border: "1px solid #222", fontSize: 15, color: "var(--green)", fontFamily: "VT323", outline: "none" }} />
        <button onClick={function () { if (input.trim()) send(input.trim()); }} className="mech-btn" style={{ padding: "10px 16px", fontSize: 15, background: "#0a2a0a", color: "var(--green)", border: "2px solid #004400" }}>TX</button>
      </div>
    </ClassifiedPanel>
  );
}

/* TRADING PAGE */
function TradingPage({ trades, setTrades, history, setHistory, equity, setEquity, tradeSize, setTradeSize, totalPnl, onBooba }) {
  var [ps, sPs] = useState(false);
  var [rz, sRz] = useState(false);
  var [eqOn, setEqOn] = useState(false);
  var [sl, setSl] = useState("");
  var [tp, setTp] = useState("");
  var [chatMin, setChatMin] = useState(false);
  var [pnlCard, setPnlCard] = useState(null);
  var [showAccPnl, setShowAccPnl] = useState(false);

  var ot = useCallback(function (type) {
    var pct = eqOn ? tradeSize : 100;
    setTrades(function (prev) { return prev.concat([mkT(type, pct, equity, sl, tp)]); });
    if (onBooba) onBooba();
  }, [tradeSize, equity, sl, tp, eqOn, setTrades, onBooba]);

  var ct = function (id) {
    setTrades(function (prev) {
      var t = prev.find(function (x) { return x.id === id; });
      if (t) {
        setHistory(function (h) { return [Object.assign({}, t, { finalPnl: t.pnl, closedAt: Date.now() })].concat(h).slice(0, 50); });
        setEquity(function (e) { return e + t.pnl; });
      }
      return prev.filter(function (x) { return x.id !== id; });
    });
  };

  var cbt = function (type) {
    setTrades(function (prev) {
      prev.filter(function (t) { return t.type === type; }).forEach(function (t) {
        setHistory(function (h) { return [Object.assign({}, t, { finalPnl: t.pnl, closedAt: Date.now() })].concat(h).slice(0, 50); });
        setEquity(function (e) { return e + t.pnl; });
      });
      return prev.filter(function (t) { return t.type !== type; });
    });
  };

  var panicAll = function () {
    pPC(); sPs(true); setTimeout(function () { sPs(false); }, 400);
    setTrades(function (prev) {
      prev.forEach(function (t) {
        setHistory(function (h) { return [Object.assign({}, t, { finalPnl: t.pnl, closedAt: Date.now() })].concat(h).slice(0, 50); });
        setEquity(function (e) { return e + t.pnl; });
      });
      return [];
    });
  };

  var ls = trades.filter(function (t) { return t.type === "LONG"; });
  var ss = trades.filter(function (t) { return t.type === "SHORT"; });

  return (
    <div className={"animate-fadeIn " + (ps ? "shake" : "")} style={{ padding: 16, minHeight: "100%" }}>
      {pnlCard && <PnlCard trade={pnlCard} onClose={function () { setPnlCard(null); }} />}
      {showAccPnl && <PnlCard totalPnl={totalPnl} rank={totalPnl > 1000 ? 1 : totalPnl > 100 ? 12 : 42} onClose={function () { setShowAccPnl(false); }} />}

      <div className="main-grid" style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 16 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* CRT MONITOR */}
          <CRTFrame title="PACIBOOBA MONITOR v2.1" subtitle="CLASSIFIED" maxWidth={2160}
            rightHeader={
              <div style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer" }} onClick={function () { sRz(!rz); }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: rz ? "var(--amber)" : "#333", boxShadow: rz ? "0 0 6px var(--amber)" : "none" }} />
                <span style={{ fontSize: 13, color: rz ? "var(--amber)" : "var(--dim)" }}>RNG</span>
              </div>
            }>
            <div style={{ aspectRatio: "16/9", position: "relative", overflow: "hidden" }}>
              <CRTMonitor onTrade={ot} randomize={rz} trades={trades} />
            </div>
          </CRTFrame>

          {/* CONSOLE BUTTONS */}
          <div style={{ background: "linear-gradient(180deg,#161616,#111)", border: "2px solid #222", borderRadius: 6, padding: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8, marginBottom: 8 }}>
              <button className="mech-btn" onClick={function () { cbt("LONG"); }} disabled={ls.length === 0} style={{ background: ls.length > 0 ? "#0a2a0a" : "#1a1a1a", color: ls.length > 0 ? "var(--green)" : "#333", border: ls.length > 0 ? "2px solid #004400" : "2px solid #222", opacity: ls.length > 0 ? 1 : 0.4 }}>● CLOSE LONGS</button>
              <button className="mech-btn" onClick={function () { cbt("SHORT"); }} disabled={ss.length === 0} style={{ background: ss.length > 0 ? "#2a0a0a" : "#1a1a1a", color: ss.length > 0 ? "var(--red)" : "#333", border: ss.length > 0 ? "2px solid #440000" : "2px solid #222", opacity: ss.length > 0 ? 1 : 0.4 }}>● CLOSE SHORTS</button>
              <button className="mech-btn" onClick={panicAll} disabled={trades.length === 0} style={{ background: trades.length > 0 ? "#2a1a0a" : "#1a1a1a", color: trades.length > 0 ? "var(--amber)" : "#333", border: trades.length > 0 ? "2px solid #443300" : "2px solid #222", opacity: trades.length > 0 ? 1 : 0.4 }}>⚠ PANIC</button>
            </div>
            <button className="mech-btn" onClick={function () { setShowAccPnl(true); }} style={{ width: "100%", background: "#0a2a0a", color: "var(--green)", border: "2px solid #004400" }}>📊 ACCOUNT PNL REPORT — {fU(totalPnl)}</button>
          </div>

          {/* OPEN TRADES */}
          <ClassifiedPanel title="ACTIVE POSITIONS" color="green" headerRight={<span style={{ color: "var(--muted)", fontSize: 13 }}>{ls.length}L / {ss.length}S</span>}>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 300, overflowY: "auto" }}>
              {trades.length === 0 ? <p style={{ fontSize: 15, color: "var(--dim)", textAlign: "center", padding: 20 }}>// CLICK SUBJECT TO ENGAGE</p> :
                trades.map(function (t) {
                  var isL = t.type === "LONG";
                  var pc = t.pnl >= 0 ? "var(--green)" : "var(--red)";
                  return (
                    <div key={t.id} className="slide-up" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 12px", background: "#0a0a0a", border: "1px solid #1a1a1a", borderRadius: 4, fontSize: 14, flexWrap: "wrap", gap: 6 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <span style={{ fontWeight: 700, fontSize: 16 }}>{t.ticker}</span>
                        <span style={{ color: isL ? "var(--green)" : "var(--red)", fontSize: 13 }}>{t.type}</span>
                        <span style={{ color: "var(--amber)", fontSize: 13 }}>{t.leverage}x</span>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <span style={{ color: pc, fontSize: 16, fontWeight: 700, minWidth: 80, textAlign: "right" }}>{fU(t.pnl)}</span>
                        <button onClick={function () { setPnlCard(t); }} className="mech-btn" style={{ padding: "4px 8px", fontSize: 13, background: "#111", color: "var(--green)", border: "1px solid #222" }}>📊</button>
                        <button onClick={function () { ct(t.id); }} className="mech-btn" style={{ padding: "4px 10px", fontSize: 14, background: "#1a0a0a", color: "var(--red)", border: "1px solid #330000" }}>✕</button>
                      </div>
                    </div>
                  );
                })
              }
            </div>
          </ClassifiedPanel>

          {/* HISTORY */}
          <ClassifiedPanel title="CLOSED OPERATIONS" color="amber" headerRight={<span style={{ color: "var(--muted)", fontSize: 13 }}>{history.length}</span>}>
            <div style={{ display: "flex", flexDirection: "column", gap: 4, maxHeight: 180, overflowY: "auto" }}>
              {history.length === 0 ? <p style={{ fontSize: 14, color: "var(--dim)", textAlign: "center", padding: 10 }}>// NO RECORDS</p> :
                history.map(function (t, i) {
                  return (
                    <div key={t.id + "-" + i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 10px", background: "#0a0a0a", borderRadius: 2, fontSize: 14 }}>
                      <div style={{ display: "flex", gap: 10 }}>
                        <span>{t.ticker}</span>
                        <span style={{ color: t.type === "LONG" ? "var(--green)" : "var(--red)" }}>{t.type}</span>
                        <span style={{ color: "var(--dim)" }}>{t.leverage}x</span>
                      </div>
                      <span style={{ color: t.finalPnl >= 0 ? "var(--green)" : "var(--red)", fontWeight: 700 }}>{fU(t.finalPnl)}</span>
                    </div>
                  );
                })
              }
            </div>
          </ClassifiedPanel>
        </div>

        {/* RIGHT COLUMN */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          <TradingPanel equity={equity} tradeSize={tradeSize} setTradeSize={setTradeSize} eqOn={eqOn} setEqOn={setEqOn} sl={sl} setSl={setSl} tp={tp} setTp={setTp} />
          <Chat trades={trades} totalPnl={totalPnl} isMin={chatMin} setMin={setChatMin} />
        </div>
      </div>
    </div>
  );
}

/* STATS PAGE — Site data inside CRT monitor */
function StatsPage({ trades, history, totalPnl, boobaTouches }) {
  var totalTrades = trades.length + history.length;
  var totalVolume = trades.reduce(function (s, t) { return s + t.size * t.leverage; }, 0) + history.reduce(function (s, t) { return s + t.size * t.leverage; }, 0);

  /* Mock site-wide stats */
  var siteUsers = 1247 + Math.floor(boobaTouches * 0.3);
  var siteTrades = 84629 + totalTrades;
  var siteVolume = 12450000 + totalVolume;
  var sitePnl = -892400 + totalPnl;

  var stats = [
    { label: "TOTAL VOLUME", value: "$" + (siteVolume / 1e6).toFixed(2) + "M", color: "var(--cyan)", icon: "📊" },
    { label: "TOTAL USERS", value: siteUsers.toLocaleString(), color: "var(--amber)", icon: "👥" },
    { label: "TRADES OPENED", value: siteTrades.toLocaleString(), color: "var(--green)", icon: "⚡" },
    { label: "SITE PNL", value: fU(sitePnl), color: sitePnl >= 0 ? "var(--green)" : "var(--red)", icon: "💰" },
    { label: "BOOBA TOUCHES", value: boobaTouches.toLocaleString(), color: "var(--pink, #f472b6)", icon: "👆" },
    { label: "OPEN POSITIONS", value: String(trades.length), color: "var(--green)", icon: "📈" },
  ];

  return (
    <div className="animate-fadeIn" style={{ padding: 16, minHeight: "100%", display: "flex", justifyContent: "center" }}>
      <div style={{ width: "100%", maxWidth: 900 }}>
        <CRTFrame title="SITE ANALYTICS" subtitle="CLASSIFIED" maxWidth={900}>
          <div style={{ padding: "24px 20px" }}>
            {/* Title */}
            <div style={{ textAlign: "center", marginBottom: 24 }}>
              <div style={{ fontSize: 11, color: "var(--dim)", letterSpacing: 4, marginBottom: 6 }}>█ PACIBOOBA INTELLIGENCE BUREAU █</div>
              <h2 style={{ fontFamily: "Orbitron", fontSize: 24, fontWeight: 900, color: "var(--green)", textShadow: "0 0 15px rgba(0,255,65,0.3)", letterSpacing: 3 }}>SITE ANALYTICS</h2>
            </div>
            {/* Stats grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
              {stats.map(function (s, i) {
                return (
                  <div key={i} className="slide-up" style={{ background: "rgba(0,0,0,0.4)", border: "1px solid #1a1a1a", borderRadius: 4, padding: "16px 14px", textAlign: "center", animationDelay: (i * 0.1) + "s" }}>
                    <div style={{ fontSize: 22, marginBottom: 6 }}>{s.icon}</div>
                    <div style={{ fontSize: 11, color: "var(--dim)", letterSpacing: 2, marginBottom: 6 }}>{s.label}</div>
                    <div style={{ fontSize: 26, fontWeight: 900, fontFamily: "Orbitron", color: s.color, textShadow: "0 0 10px " + s.color + "40" }}>{s.value}</div>
                  </div>
                );
              })}
            </div>
            {/* Bottom */}
            <div style={{ marginTop: 20, padding: "10px 0", borderTop: "1px solid #1a1a1a", display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--dim)", fontSize: 12 }}>ANALYTICS FEED</span>
              <span style={{ color: "var(--amber)", fontSize: 12 }}>STATUS: MONITORING</span>
            </div>
          </div>
        </CRTFrame>

        {/* Additional info panels */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <ClassifiedPanel title="YOUR SESSION" color="green">
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {[
                { l: "Your Trades", v: String(trades.length + history.length), c: "var(--green)" },
                { l: "Your PNL", v: fU(totalPnl), c: totalPnl >= 0 ? "var(--green)" : "var(--red)" },
                { l: "Booba Touches", v: String(boobaTouches), c: "var(--amber)" },
                { l: "Gacha Tickets", v: String(trades.length + history.length), c: "var(--cyan)" },
              ].map(function (s, i) {
                return (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "6px 0", borderBottom: "1px solid #1a1a1a" }}>
                    <span style={{ fontSize: 14, color: "var(--muted)" }}>{s.l}</span>
                    <span style={{ fontSize: 16, fontWeight: 700, color: s.c }}>{s.v}</span>
                  </div>
                );
              })}
            </div>
          </ClassifiedPanel>
          <ClassifiedPanel title="LIVE FEED" color="amber">
            <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 13 }}>
              <div style={{ color: "var(--green)" }}>▸ DegenKing opened 50x LONG on $BTC</div>
              <div style={{ color: "var(--red)" }}>▸ RektKid got liquidated -$4,200</div>
              <div style={{ color: "var(--amber)" }}>▸ PaciWhale touched booba 420 times</div>
              <div style={{ color: "var(--green)" }}>▸ BoobaMaxi hit +$12,000 PNL</div>
              <div style={{ color: "var(--cyan)" }}>▸ New user joined: AlphaHunter</div>
              <div style={{ color: "var(--dim)" }}>▸ 3 Legendary gacha pulls in last hour</div>
            </div>
          </ClassifiedPanel>
        </div>
      </div>
    </div>
  );
}

/* GACHA */
var RARITIES = [
  { name: "Common", kanji: "普通", color: "#94a3b8", bg: "rgba(148,163,184,0.08)", rate: 55, emoji: "⚪" },
  { name: "Rare", kanji: "希少", color: "#3b82f6", bg: "rgba(59,130,246,0.08)", rate: 28, emoji: "🔵" },
  { name: "Epic", kanji: "英雄", color: "#a855f7", bg: "rgba(168,85,247,0.08)", rate: 14, emoji: "🟣" },
  { name: "Legendary", kanji: "伝説", color: "#fbbf24", bg: "rgba(251,191,36,0.08)", rate: 3, emoji: "🟡" },
];
var REWARDS = { Common: ["10 PAC", "Bronze Badge"], Rare: ["50 PAC", "Sakura Frame"], Epic: ["200 PAC", "Gold Badge"], Legendary: ["1000 PAC", "Crown Trail"] };

function rollG(pc) { var pb = pc >= 45 ? (pc - 44) * 5 : 0; var lr = 3 + pb; var r = Math.random() * 100; if (r < lr) return 3; if (r < lr + 14) return 2; if (r < lr + 42) return 1; return 0; }

function GachaPage({ tickets }) {
  var [ph, setPh] = useState("idle");
  var [hist, setHist] = useState([]);
  var [totalPulls, setTotalPulls] = useState(0);
  var [res, setRes] = useState(null);
  var [cp, setCp] = useState(0);
  var [pity, setPity] = useState(0);
  var [sk, setSk] = useState("");
  var cr = useRef(null);
  var avail = tickets - totalPulls;

  var pull = useCallback(function () {
    if (ph !== "idle" || avail <= 0) return;
    iA(); setPh("charging"); setCp(0); pChS();
    var p = 0;
    cr.current = setInterval(function () {
      p += 2; setCp(Math.min(p, 100));
      if (p >= 100) {
        clearInterval(cr.current); setPh("pulling");
        setTimeout(function () {
          var ri = rollG(pity);
          var r = RARITIES[ri];
          var rw = REWARDS[r.name][randInt(0, REWARDS[r.name].length - 1)];
          setRes({ rarity: r, reward: rw }); setPh("reveal");
          setTotalPulls(function (x) { return x + 1; });
          setPity(function (x) { return ri === 3 ? 0 : x + 1; });
          setHist(function (h) { return [{ rarity: r, reward: rw }].concat(h).slice(0, 8); });
          if (ri === 0) pCoS();
          if (ri === 1) pRS();
          if (ri === 2) { pES(); setSk("shake"); setTimeout(function () { setSk(""); }, 500); }
          if (ri === 3) { pLeS(); setSk("shake"); setTimeout(function () { setSk(""); }, 800); }
          setTimeout(function () { setPh("result"); }, 1500);
        }, 500);
      }
    }, 20);
  }, [ph, avail, pity]);

  useEffect(function () { return function () { if (cr.current) clearInterval(cr.current); }; }, []);

  var orbColor = res ? res.rarity.color : "rgba(0,255,65,0.15)";

  return (
    <div className={"animate-fadeIn " + sk} style={{ minHeight: "100%", display: "flex", flexDirection: "column", padding: 20 }}>
      <CRTFrame title="GACHA SYSTEM" subtitle="LUCK ENGINE" maxWidth={700}>
        <div style={{ padding: "10px 0" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 300 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
          <div onClick={ph === "idle" ? pull : ph === "result" ? function () { setPh("idle"); setRes(null); setCp(0); } : undefined}
            style={{ width: 200, height: 200, borderRadius: "50%", position: "relative", cursor: (ph === "idle" && avail > 0) || ph === "result" ? "pointer" : "default", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "absolute", inset: -12, borderRadius: "50%", background: "radial-gradient(circle," + orbColor + ",transparent 70%)", filter: "blur(20px)", animation: ph === "idle" ? "orbPulse 3s infinite" : ph === "pulling" ? "pullPulse 0.15s infinite" : "none" }} />
            {ph === "charging" && (
              <svg style={{ position: "absolute", inset: -10, width: "calc(100% + 20px)", height: "calc(100% + 20px)" }}>
                <circle cx="50%" cy="50%" r="78" fill="none" stroke="rgba(0,255,65,0.1)" strokeWidth="3" />
                <circle cx="50%" cy="50%" r="78" fill="none" stroke="#00ff41" strokeWidth="3" strokeDasharray="490" strokeDashoffset={490 - 490 * cp / 100} strokeLinecap="round" style={{ filter: "drop-shadow(0 0 4px #00ff41)" }} transform="rotate(-90 110 110)" />
              </svg>
            )}
            {ph === "idle" && (
              <div style={{ position: "absolute", inset: 0, animation: "orbSpin 8s linear infinite" }}>
                {[0, 120, 240].map(function (d, i) { return <div key={i} style={{ position: "absolute", top: "50%", left: "50%", width: 7, height: 7, borderRadius: "50%", background: ["#00ff41", "#ff2222", "#ffaa00"][i], boxShadow: "0 0 8px " + ["#00ff41", "#ff2222", "#ffaa00"][i], transform: "rotate(" + d + "deg) translateX(110px)" }} />; })}
              </div>
            )}
            <div style={{ width: 180, height: 180, borderRadius: "50%", background: "radial-gradient(circle at 40% 40%," + (res ? res.rarity.color + "33" : "rgba(0,255,65,0.1)") + ",rgba(10,10,10,0.9))", border: "2px solid " + (res ? res.rarity.color + "80" : "rgba(0,255,65,0.2)"), display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", zIndex: 2, animation: ph === "reveal" ? "revealGlow 1s ease-out" : "none" }}>
              {ph === "idle" && <div style={{ textAlign: "center" }}><div style={{ fontSize: 18, color: "var(--green)", letterSpacing: 2 }}>{avail > 0 ? "TAP TO" : "NO"}</div><div style={{ fontSize: 24, color: "var(--green)", letterSpacing: 3, textShadow: "0 0 10px var(--green)" }}>{avail > 0 ? "PULL" : "TICKETS"}</div></div>}
              {ph === "charging" && <div style={{ fontFamily: "Orbitron", fontSize: 30, fontWeight: 900, color: "var(--green)" }}>{Math.floor(cp)}%</div>}
              {ph === "pulling" && <div style={{ fontSize: 36, animation: "pullPulse 0.15s infinite" }}>✨</div>}
              {(ph === "reveal" || ph === "result") && res && <div style={{ textAlign: "center" }}><div style={{ fontFamily: "Noto Sans JP", fontSize: 40, fontWeight: 900, color: res.rarity.color, textShadow: "0 0 20px " + res.rarity.color, animation: ph === "reveal" ? "kanjiFlash 1.5s ease-out" : "none" }}>{res.rarity.kanji}</div>{ph === "result" && <div style={{ fontSize: 12, color: "var(--dim)" }}>TAP NEXT</div>}</div>}
            </div>
          </div>
          {ph === "result" && res && (
            <div className="pop-in" style={{ background: res.rarity.bg, border: "1px solid " + res.rarity.color + "40", borderRadius: 4, padding: "16px 24px", textAlign: "center", minWidth: 260 }}>
              <div style={{ fontSize: 16, color: res.rarity.color, fontFamily: "Orbitron", fontWeight: 900, letterSpacing: 3 }}>{res.rarity.emoji} {res.rarity.name.toUpperCase()}</div>
              <div style={{ fontSize: 18, marginTop: 8 }}>{res.reward}</div>
              <div style={{ fontSize: 13, color: "var(--dim)", marginTop: 6 }}>Pull #{totalPulls} — Pity: {pity}/50</div>
            </div>
          )}
          {ph === "idle" && (
            <div style={{ textAlign: "center" }}>
              <h2 style={{ fontFamily: "Orbitron", fontSize: 26, fontWeight: 900, letterSpacing: 4, color: "var(--green)", textShadow: "0 0 10px rgba(0,255,65,0.2)" }}>GACHA PULL</h2>
              <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 10, fontSize: 15 }}>
                <span style={{ color: "var(--amber)" }}>🎟 {avail}</span>
                <span style={{ color: "var(--dim)" }}>Pulls: {totalPulls}</span>
                <span style={{ color: "var(--dim)" }}>Pity: {pity}/50</span>
              </div>
            </div>
          )}
        </div>
      </div>
        </div>
      </CRTFrame>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginTop: 16 }}>
        <ClassifiedPanel title="PULL LOG" color="green">
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {hist.length === 0 ? Array.from({ length: 8 }).map(function (_, i) { return <div key={i} style={{ width: 48, height: 56, borderRadius: 4, background: "#0a0a0a", border: "1px solid #222", display: "flex", alignItems: "center", justifyContent: "center" }}><span style={{ opacity: 0.3, fontSize: 16 }}>?</span></div>; })
              : hist.map(function (p, i) { return <div key={i} className={i === 0 ? "pop-in" : ""} style={{ width: 48, height: 56, borderRadius: 4, background: p.rarity.bg, border: "1px solid " + p.rarity.color + "30", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 2 }}><span style={{ fontSize: 16 }}>{p.rarity.emoji}</span><span style={{ fontSize: 8, color: p.rarity.color, fontWeight: 700 }}>{p.rarity.kanji}</span></div>; })}
          </div>
        </ClassifiedPanel>
        <ClassifiedPanel title="DROP INTEL" color="amber">
          {RARITIES.map(function (r, i) {
            var ar = i === 3 && pity >= 45 ? r.rate + (pity - 44) * 5 : r.rate;
            return (
              <div key={r.name} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                <span style={{ fontSize: 14 }}>{r.emoji}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 2 }}>
                    <span style={{ fontSize: 13, color: r.color }}>{r.name.toUpperCase()}</span>
                    <span style={{ fontSize: 13, color: "var(--dim)" }}>{ar}%</span>
                  </div>
                  <div style={{ height: 4, background: "#1a1a1a", borderRadius: 2 }}><div style={{ height: "100%", borderRadius: 2, width: ar + "%", background: r.color }} /></div>
                </div>
              </div>
            );
          })}
        </ClassifiedPanel>
      </div>
    </div>
  );
}

/* LEADERBOARD */
var TNAMES = ["DegenKing","PaciWhale","BoobaMaxi","CryptoSamurai","NeonTrader","SolGod","ETHMaxi","PepeArmy","MoonBoy","DiamondHands","ApeKing","WIFHolder","RektKid","GigaChad","TouchGrass","LiquidBot","FOMOKing","PumpDaddy","BearSlayer","TokenWizard","AlphaHunter","BasedTrader","ChadCapital","DeltaNeutral","EpsilonFund","FlipMaster","GammaSqueezer","HedgeLord","IronHands","JeetSlayer"];
var TCOLORS = ["#fbbf24","#00cccc","#f472b6","#00ff41","#a78bfa","#fb923c","#ef4444","#60a5fa","#34d399","#f97316","#e879f9","#38bdf8","#4ade80","#facc15","#c084fc","#fb7185","#2dd4bf","#818cf8","#fcd34d","#86efac","#fbbf24","#00cccc","#f472b6","#a78bfa","#fb923c","#ef4444","#60a5fa","#34d399","#f97316","#e879f9"];
var AVATARS = ["🦁","🐋","🎀","⚔️","⚡","☀️","💎","🐸","🌙","🤲","🦍","🐕","💀","🗿","🌿","🤖","📈","🔥","🐻","🧙","🦅","💹","🏆","📐","🔮","🎯","🎰","🛡️","✊","💀"];

var BADGES = [
  { name: "Diamond", icon: "💎", color: "#b9f2ff", min: 0, max: 1 },
  { name: "Gold", icon: "🥇", color: "#fbbf24", min: 1, max: 3 },
  { name: "Silver", icon: "🥈", color: "#c0c0c0", min: 3, max: 10 },
  { name: "Bronze", icon: "🥉", color: "#cd7f32", min: 10, max: 50 },
];

function getBadge(rank) {
  for (var i = 0; i < BADGES.length; i++) {
    if (rank > BADGES[i].min && rank <= BADGES[i].max) return BADGES[i];
  }
  return null;
}

function genLB(tf, uPnl) {
  var traders = TNAMES.map(function (name, i) {
    return {
      name: name, pnl: (30 - i) * rand(1200, 2800) + rand(-1500, 1500),
      color: TCOLORS[i], avatar: AVATARS[i], isUser: false,
      volume: rand(50000, 500000), equity: rand(5000, 100000),
      openTrades: randInt(0, 15), winRate: rand(40, 85),
    };
  });
  traders.push({
    name: "You", pnl: uPnl || rand(-500, 500), color: "#00ff41", avatar: "👤",
    isUser: true, volume: rand(10000, 200000), equity: 10000 + (uPnl || 0),
    openTrades: randInt(0, 8), winRate: rand(35, 75),
  });
  traders.sort(function (a, b) { return b.pnl - a.pnl; });
  traders.forEach(function (t, i) { t.rank = i + 1; t.badge = getBadge(i + 1); });

  var pts = tf === "24h" ? 24 : tf === "7 Days" ? 7 : tf === "30 Days" ? 30 : 90;
  var labels = tf === "24h"
    ? Array.from({ length: pts }, function (_, i) { return String(i).padStart(2, "0") + "h"; })
    : tf === "7 Days" ? ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]
    : Array.from({ length: pts }, function (_, i) { return "D" + (i + 1); });

  var cT = traders.slice(0, 5);
  var user = traders.find(function (t) { return t.isUser; });
  if (user && user.rank > 5) cT.push(user);

  var cD = labels.map(function (label, idx) {
    var pt = { label: label };
    cT.forEach(function (t) {
      var prog = (idx + 1) / pts;
      pt[t.name] = Math.round(t.pnl * prog * rand(0.4, 0.7) + t.pnl * rand(-0.1, 0.1));
    });
    return pt;
  });
  if (cD.length > 0) {
    var last = cD[cD.length - 1];
    cT.forEach(function (t) { last[t.name] = Math.round(t.pnl); });
  }
  return { traders: traders, cD: cD, cT: cT };
}

/* User PNL mini chart data */
function genUserChart(trader) {
  var d = [];
  var val = 0;
  for (var i = 0; i < 20; i++) {
    val += rand(-trader.pnl * 0.1, trader.pnl * 0.15);
    d.push({ x: i, pnl: Math.round(val) });
  }
  d.push({ x: 20, pnl: Math.round(trader.pnl) });
  return d;
}

/* Rank Card (improved) */
function RankCard({ trader, onClose }) {
  if (!trader) return null;
  var pc = trader.pnl >= 0 ? "var(--green)" : "var(--red)";
  var badge = trader.badge;
  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.88)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={onClose}>
      <div onClick={function (e) { e.stopPropagation(); }} style={{ width: 380, background: "linear-gradient(180deg,#111,#0a0a0a)", border: "1px solid #333", borderRadius: 6, overflow: "hidden" }}>
        {/* Header bar */}
        <div style={{ background: "linear-gradient(90deg,#0a2a0a,#111)", padding: "10px 16px", borderBottom: "1px solid #222", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <img src={LOGO_IMG} alt="" style={{ width: 22, height: 22, borderRadius: "50%" }} />
            <span style={{ fontFamily: "Orbitron", fontSize: 12, fontWeight: 900, color: "var(--green)", letterSpacing: 2 }}>PACIBOOBA</span>
          </div>
          <span style={{ color: "var(--dim)", fontSize: 12 }}>█ RANK CARD</span>
        </div>
        {/* Avatar + Rank */}
        <div style={{ padding: "20px 16px", textAlign: "center" }}>
          <div style={{ fontSize: 40, marginBottom: 8, filter: trader.rank <= 3 ? "drop-shadow(0 0 8px " + trader.color + ")" : "none" }}>{trader.avatar}</div>
          <div style={{ fontSize: 20, fontWeight: 900, color: trader.color, fontFamily: "Orbitron" }}>{trader.name}</div>
          {badge && <div style={{ marginTop: 6, display: "inline-flex", alignItems: "center", gap: 4, padding: "3px 10px", borderRadius: 4, background: badge.color + "15", border: "1px solid " + badge.color + "40", fontSize: 13, color: badge.color }}>{badge.icon} {badge.name}</div>}
          <div style={{ marginTop: 12, fontSize: 14, color: "var(--dim)" }}>RANK</div>
          <div style={{ fontSize: 42, fontWeight: 900, fontFamily: "Orbitron", color: "var(--green)", textShadow: "0 0 15px rgba(0,255,65,0.3)" }}>#{trader.rank}</div>
        </div>
        {/* PNL */}
        <div style={{ padding: "0 16px 16px", textAlign: "center" }}>
          <div style={{ fontSize: 13, color: "var(--dim)", letterSpacing: 2 }}>TOTAL PNL</div>
          <div style={{ fontSize: 36, fontWeight: 900, fontFamily: "Orbitron", color: pc, textShadow: "0 0 15px " + pc }}>{fU(trader.pnl)}</div>
        </div>
        {/* Stats grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 1, background: "#222", margin: "0 16px 16px", borderRadius: 4, overflow: "hidden" }}>
          {[
            { l: "VOLUME", v: "$" + (trader.volume / 1000).toFixed(0) + "k", c: "var(--cyan)" },
            { l: "WIN RATE", v: trader.winRate.toFixed(0) + "%", c: "var(--amber)" },
            { l: "TRADES", v: String(trader.openTrades), c: "var(--green)" },
          ].map(function (s, i) {
            return (
              <div key={i} style={{ background: "#0a0a0a", padding: "10px 8px", textAlign: "center" }}>
                <div style={{ fontSize: 10, color: "var(--dim)", letterSpacing: 1 }}>{s.l}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: s.c, marginTop: 3 }}>{s.v}</div>
              </div>
            );
          })}
        </div>
        {/* Footer */}
        <div style={{ padding: "10px 16px", borderTop: "1px solid #222", display: "flex", justifyContent: "space-between", background: "#0d0d0d" }}>
          <span style={{ color: "var(--dim)", fontSize: 11 }}>pacibooba.xyz — {new Date().toLocaleDateString()}</span>
          <div style={{ display: "flex", gap: 6 }}>
            <button onClick={onClose} className="mech-btn" style={{ padding: "5px 12px", fontSize: 12, background: "#1a1a1a", color: "var(--muted)", border: "1px solid #333" }}>CLOSE</button>
            <button className="mech-btn" style={{ padding: "5px 12px", fontSize: 12, background: "#0a2a0a", color: "var(--green)", border: "1px solid #004400" }}>📋 COPY</button>
            <button className="mech-btn" style={{ padding: "5px 12px", fontSize: 12, background: "#0a1a2a", color: "var(--cyan)", border: "1px solid #003344" }}>🐦 TWEET</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Expanded User Profile */
function UserProfile({ trader, onClose }) {
  var [ptf, setPtf] = useState("ALL");
  var pc = trader.pnl >= 0 ? "var(--green)" : "var(--red)";
  var badge = trader.badge;
  var chartData = useMemo(function () { return genUserChart(trader); }, [trader]);

  return (
    <div className="pop-in" style={{ background: "#111", border: "1px solid #2a2a2a", borderRadius: 6, padding: 16, marginBottom: 10 }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 28 }}>{trader.avatar}</span>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ fontSize: 18, fontWeight: 900, color: trader.color, fontFamily: "Orbitron" }}>{trader.name}</span>
              {badge && <span style={{ fontSize: 14 }}>{badge.icon}</span>}
            </div>
            <span style={{ fontSize: 13, color: "var(--dim)" }}>Rank #{trader.rank}</span>
          </div>
        </div>
        <button onClick={onClose} className="mech-btn" style={{ padding: "4px 10px", fontSize: 13, background: "#1a1a1a", color: "var(--muted)", border: "1px solid #333" }}>✕</button>
      </div>
      {/* PNL chart */}
      <div style={{ marginBottom: 12 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
          <span style={{ fontSize: 13, color: "var(--dim)", letterSpacing: 1 }}>PNL CHART</span>
          <div style={{ display: "flex", gap: 3 }}>
            {["24h","7D","30D","ALL"].map(function (t) {
              return <button key={t} onClick={function () { setPtf(t); }} className="mech-btn" style={{ padding: "2px 8px", fontSize: 11, background: ptf === t ? "#0a2a0a" : "#111", color: ptf === t ? "var(--green)" : "var(--dim)", border: "1px solid " + (ptf === t ? "#004400" : "#222") }}>{t}</button>;
            })}
          </div>
        </div>
        <div style={{ height: 120, background: "#0a0a0a", borderRadius: 4, border: "1px solid #1a1a1a", padding: "4px 0" }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <Line type="monotone" dataKey="pnl" stroke={trader.pnl >= 0 ? "#00ff41" : "#ff2222"} strokeWidth={2} dot={false} />
              <YAxis hide={true} domain={["auto", "auto"]} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>
        {[
          { l: "TOTAL PNL", v: fU(trader.pnl), c: pc },
          { l: "VOLUME", v: "$" + (trader.volume / 1000).toFixed(0) + "k", c: "var(--cyan)" },
          { l: "EQUITY", v: "$" + (trader.equity / 1000).toFixed(1) + "k", c: "var(--amber)" },
          { l: "OPEN", v: String(trader.openTrades), c: "var(--green)" },
        ].map(function (s, i) {
          return (
            <div key={i} style={{ background: "#0a0a0a", border: "1px solid #1a1a1a", borderRadius: 4, padding: "8px 6px", textAlign: "center" }}>
              <div style={{ fontSize: 10, color: "var(--dim)", letterSpacing: 1, marginBottom: 3 }}>{s.l}</div>
              <div style={{ fontSize: 15, fontWeight: 700, color: s.c }}>{s.v}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* Podium */
function Podium({ traders }) {
  var top3 = traders.slice(0, 3);
  if (top3.length < 3) return null;
  var order = [top3[1], top3[0], top3[2]]; /* 2nd, 1st, 3rd */
  var heights = [100, 130, 80];
  var labels = ["2ND", "1ST", "3RD"];
  var podColors = ["#c0c0c0", "#fbbf24", "#cd7f32"];

  return (
    <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: 6, padding: "16px 0 0" }}>
      {order.map(function (t, i) {
        var badge = t.badge;
        return (
          <div key={t.name} style={{ display: "flex", flexDirection: "column", alignItems: "center", width: i === 1 ? 120 : 100 }}>
            {/* Avatar */}
            <div style={{ fontSize: i === 1 ? 36 : 28, marginBottom: 6, filter: i === 1 ? "drop-shadow(0 0 10px #fbbf24)" : "none" }}>{t.avatar}</div>
            <div style={{ fontSize: i === 1 ? 14 : 12, fontWeight: 900, color: t.color, fontFamily: "Orbitron", marginBottom: 2 }}>{t.name}</div>
            {badge && <span style={{ fontSize: 12 }}>{badge.icon}</span>}
            <div style={{ fontSize: i === 1 ? 16 : 13, fontWeight: 900, color: t.pnl >= 0 ? "var(--green)" : "var(--red)", marginBottom: 6 }}>{fU(t.pnl)}</div>
            {/* Podium block */}
            <div style={{
              width: "100%", height: heights[i],
              background: "linear-gradient(180deg," + podColors[i] + "20," + podColors[i] + "08)",
              border: "1px solid " + podColors[i] + "40",
              borderBottom: "none",
              borderRadius: "6px 6px 0 0",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <span style={{ fontSize: i === 1 ? 28 : 22, fontWeight: 900, fontFamily: "Orbitron", color: podColors[i], opacity: 0.6 }}>{labels[i]}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/* LEADERBOARD PAGE */
function LeaderboardPage({ totalPnl }) {
  var [tf, setTf] = useState("7 Days");
  var [sq, setSq] = useState("");
  var [hov, setHov] = useState(null);
  var [showRC, setShowRC] = useState(null);
  var [expanded, setExpanded] = useState(null);

  var data = useMemo(function () { return genLB(tf, totalPnl); }, [tf, totalPnl]);
  var traders = data.traders;
  var cD = data.cD;
  var cT = data.cT;
  var filtered = sq ? traders.filter(function (t) { return t.name.toLowerCase().includes(sq.toLowerCase()); }) : traders;
  var user = traders.find(function (t) { return t.isUser; });
  var TFS = ["24h", "7 Days", "30 Days", "All Time"];

  return (
    <div className="animate-fadeIn" style={{ padding: 16, minHeight: "100%" }}>
      {showRC && <RankCard trader={showRC} onClose={function () { setShowRC(null); }} />}

      <CRTFrame title="LEADERBOARD" subtitle="RANK INTELLIGENCE" maxWidth={1100}>
        <div style={{ padding: "16px 14px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>

        {/* PODIUM */}
        <ClassifiedPanel title="PODIUM" color="amber">
          <Podium traders={traders} />
        </ClassifiedPanel>

        {/* CHART */}
        <ClassifiedPanel title="PNL LEADERBOARD" color="green" headerRight={
          <div style={{ display: "flex", gap: 4, alignItems: "center", flexWrap: "wrap" }}>
            {user && (
              <div style={{ display: "flex", alignItems: "center", gap: 5, padding: "3px 8px", background: "rgba(0,255,65,0.05)", borderRadius: 4, border: "1px solid rgba(0,255,65,0.15)", marginRight: 4 }}>
                <span style={{ fontSize: 13, color: "var(--green)", fontWeight: 900 }}>#{user.rank}</span>
                <span style={{ fontSize: 13, color: user.pnl >= 0 ? "var(--green)" : "var(--red)" }}>{fU(user.pnl)}</span>
                {user.badge && <span style={{ fontSize: 11 }}>{user.badge.icon}</span>}
              </div>
            )}
            <button onClick={function () { setShowRC(user); }} className="mech-btn" style={{ padding: "3px 8px", fontSize: 11, background: "#0a2a0a", color: "var(--green)", border: "1px solid #004400" }}>📊 MY CARD</button>
            {TFS.map(function (t) {
              return <button key={t} onClick={function () { setTf(t); }} className="mech-btn" style={{ padding: "3px 10px", fontSize: 11, background: tf === t ? "#0a2a0a" : "#111", color: tf === t ? "var(--green)" : "var(--dim)", border: "1px solid " + (tf === t ? "#004400" : "#222") }}>{t}</button>;
            })}
          </div>
        }>
          <div style={{ height: 200 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cD} margin={{ top: 20, right: 35, bottom: 5, left: 5 }}>
                <XAxis dataKey="label" tick={{ fill: "#5a5a52", fontSize: 12, fontFamily: "VT323" }} axisLine={{ stroke: "#1a1a1a" }} tickLine={false} interval={Math.max(0, Math.floor(cD.length / 7))} />
                <YAxis tick={{ fill: "#5a5a52", fontSize: 12, fontFamily: "VT323" }} axisLine={{ stroke: "#1a1a1a" }} tickLine={false} tickFormatter={function (v) { return v >= 1000 ? "$" + (v / 1000).toFixed(0) + "k" : "$" + v; }} width={50} />
                <Tooltip contentStyle={{ background: "#111", border: "1px solid #222", borderRadius: 4, fontFamily: "VT323", fontSize: 14, color: "#c8c8c0" }} />
                {cT.map(function (t) {
                  var dim = hov && hov !== t.name;
                  return <Line key={t.name} type="monotone" dataKey={t.name} stroke={t.color} strokeWidth={t.isUser ? 3 : (hov === t.name ? 2.5 : 1.5)} dot={false} opacity={dim ? 0.2 : 1} />;
                })}
              </LineChart>
            </ResponsiveContainer>
          </div>
          {/* Legend */}
          <div style={{ display: "flex", gap: 10, marginTop: 8, flexWrap: "wrap", justifyContent: "center" }}>
            {cT.map(function (t) {
              return (
                <div key={t.name} onMouseEnter={function () { setHov(t.name); }} onMouseLeave={function () { setHov(null); }}
                  style={{ display: "flex", alignItems: "center", gap: 4, cursor: "pointer", padding: "3px 8px", borderRadius: 3, background: hov === t.name ? "rgba(255,255,255,0.03)" : "transparent" }}>
                  <span style={{ fontSize: 13 }}>{t.avatar}</span>
                  <span style={{ fontSize: 14, color: t.color, fontWeight: 700 }}>{t.name}</span>
                  <span style={{ fontSize: 14, color: t.pnl >= 0 ? "var(--green)" : "var(--red)" }}>{fU(t.pnl)}</span>
                </div>
              );
            })}
          </div>
        </ClassifiedPanel>

        {/* Expanded user profile */}
        {expanded && <UserProfile trader={expanded} onClose={function () { setExpanded(null); }} />}

        {/* TOP 1000 LIST */}
        <ClassifiedPanel title="TOP OPERATIVES" color="amber" headerRight={
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <input value={sq} onChange={function (e) { setSq(e.target.value); }} placeholder="> search..." style={{ padding: "6px 10px", background: "#0a0a0a", borderRadius: 4, border: "1px solid #222", fontSize: 14, color: "var(--green)", fontFamily: "VT323", outline: "none", width: 160 }} />
            <span style={{ fontSize: 13, color: "var(--dim)" }}>{filtered.length} operatives</span>
          </div>
        }>
          {/* Table header */}
          <div style={{ display: "grid", gridTemplateColumns: "50px 32px 1fr 70px 90px 60px", gap: 8, padding: "0 8px 8px", fontSize: 11, color: "var(--dim)", letterSpacing: 1, borderBottom: "1px solid #1a1a1a" }}>
            <span>RANK</span><span></span><span>NAME</span><span>BADGE</span><span style={{ textAlign: "right" }}>PNL</span><span style={{ textAlign: "right" }}>CARD</span>
          </div>
          {/* Rows */}
          <div style={{ maxHeight: 400, overflowY: "auto" }}>
            {filtered.slice(0, 100).map(function (t, i) {
              var pc = t.pnl >= 0 ? "var(--green)" : "var(--red)";
              var isActive = expanded && expanded.name === t.name;
              return (
                <div key={t.name + "-" + i}>
                  <div onClick={function () { setExpanded(isActive ? null : t); }}
                    onMouseEnter={function () { setHov(t.name); }} onMouseLeave={function () { setHov(null); }}
                    style={{
                      display: "grid", gridTemplateColumns: "50px 32px 1fr 70px 90px 60px",
                      gap: 8, padding: "10px 8px", alignItems: "center",
                      cursor: "pointer", fontSize: 14,
                      borderBottom: "1px solid #111",
                      background: isActive ? "rgba(0,255,65,0.03)" : t.isUser ? "rgba(0,255,65,0.02)" : hov === t.name ? "rgba(255,255,255,0.01)" : "transparent",
                      transition: "background 0.15s",
                    }}>
                    {/* Rank */}
                    <span style={{ fontWeight: 900, color: t.rank <= 3 ? t.color : "var(--muted)", fontFamily: "Orbitron", fontSize: t.rank <= 3 ? 16 : 14 }}>
                      {t.rank <= 3 ? (t.rank === 1 ? "👑" : t.rank === 2 ? "🥈" : "🥉") : "#" + t.rank}
                    </span>
                    {/* Avatar */}
                    <span style={{ fontSize: 18 }}>{t.avatar}</span>
                    {/* Name */}
                    <span style={{ fontWeight: 700, color: t.isUser ? "var(--green)" : t.color }}>
                      {t.name} {t.isUser && <span style={{ fontSize: 11, color: "var(--dim)" }}>(you)</span>}
                    </span>
                    {/* Badge */}
                    <span>
                      {t.badge && (
                        <span style={{ display: "inline-flex", alignItems: "center", gap: 3, padding: "2px 6px", borderRadius: 3, background: t.badge.color + "12", border: "1px solid " + t.badge.color + "30", fontSize: 11, color: t.badge.color }}>
                          {t.badge.icon} {t.badge.name}
                        </span>
                      )}
                    </span>
                    {/* PNL */}
                    <span style={{ textAlign: "right", fontWeight: 900, color: pc, fontSize: 15 }}>{fU(t.pnl)}</span>
                    {/* Card button */}
                    <span style={{ textAlign: "right" }}>
                      <button onClick={function (e) { e.stopPropagation(); setShowRC(t); }} className="mech-btn" style={{ padding: "3px 8px", fontSize: 11, background: "#0a2a0a", color: "var(--green)", border: "1px solid #004400" }}>📊</button>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </ClassifiedPanel>
      </div>
      </div>
      </CRTFrame>
    </div>
  );
}

/* SIDEBAR */
function Sidebar({ activePage, setActivePage }) {
  var [c, setC] = useState(false);
  return (
    <div className="desktop-sidebar" style={{ width: c ? 60 : 180, minHeight: "100vh", background: "#0d0d0d", borderRight: "1px solid #1a1a1a", display: "flex", flexDirection: "column", transition: "width 0.3s", zIndex: 10, flexShrink: 0 }}>
      <div style={{ padding: c ? "14px 8px" : "14px", textAlign: "center", borderBottom: "1px solid #1a1a1a" }}>
        <div style={{ width: c ? 32 : 44, height: c ? 32 : 44, margin: "0 auto 6px", borderRadius: "50%", overflow: "hidden", boxShadow: "0 0 10px rgba(0,255,65,0.1)" }}>
          <img src={LOGO_IMG} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        </div>
        {!c && <h1 style={{ fontFamily: "Orbitron", fontSize: 16, fontWeight: 900 }}><span style={{ color: "var(--green)" }}>Paci</span><span style={{ color: "var(--red)" }}>Booba</span></h1>}
      </div>
      <nav style={{ flex: 1, padding: "10px 0" }}>
        {NAV.map(function (item) {
          var a = activePage === item.id;
          return <button key={item.id} onClick={function () { setActivePage(item.id); }} style={{ width: "100%", display: "flex", alignItems: "center", gap: 10, padding: c ? "14px 0" : "12px 14px", justifyContent: c ? "center" : "flex-start", background: a ? "rgba(0,255,65,0.05)" : "transparent", border: "none", borderLeft: a ? "3px solid var(--green)" : "3px solid transparent", color: a ? "var(--green)" : "var(--dim)", cursor: "pointer", transition: "all 0.2s", fontFamily: "VT323", fontSize: 16 }}><span style={{ fontSize: 20 }}>{item.icon}</span>{!c && <span>{item.label.toUpperCase()}</span>}</button>;
        })}
      </nav>
      <button onClick={function () { setC(!c); }} style={{ padding: 10, background: "transparent", border: "none", borderTop: "1px solid #1a1a1a", color: "var(--dim)", cursor: "pointer", fontSize: 16, fontFamily: "VT323" }}>{c ? "»" : "«"}</button>
      <div style={{ padding: c ? "10px 6px" : "10px 14px", borderTop: "1px solid #1a1a1a" }}>
        <button className="mech-btn" style={{ width: "100%", padding: c ? "8px" : "10px", background: "#0a2a0a", color: "var(--green)", border: "2px solid #004400", fontSize: c ? 16 : 14 }}>{c ? "🔗" : "CONNECT WALLET"}</button>
      </div>
    </div>
  );
}

function MobileNav({ activePage, setActivePage }) {
  return (
    <div className="mobile-nav" style={{ display: "none", position: "fixed", bottom: 0, left: 0, right: 0, background: "#0d0d0d", borderTop: "1px solid #1a1a1a", zIndex: 50, justifyContent: "space-around", padding: "8px 0" }}>
      {NAV.map(function (item) {
        var a = activePage === item.id;
        return <button key={item.id} onClick={function () { setActivePage(item.id); }} style={{ background: "transparent", border: "none", color: a ? "var(--green)" : "var(--dim)", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "4px 12px", fontFamily: "VT323" }}><span style={{ fontSize: 22 }}>{item.icon}</span><span style={{ fontSize: 12 }}>{item.label}</span></button>;
      })}
    </div>
  );
}

function TopBar({ activePage, equity, totalPnl }) {
  var pg = NAV.find(function (n) { return n.id === activePage; });
  return (
    <div style={{ height: 48, background: "#0d0d0d", borderBottom: "1px solid #1a1a1a", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", flexShrink: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 18 }}>{pg ? pg.icon : ""}</span>
        <span style={{ fontSize: 16, color: "var(--green)", letterSpacing: 2 }}>{pg ? pg.label.toUpperCase() : ""}</span>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 14 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
          <div style={{ width: 7, height: 7, borderRadius: "50%", background: "var(--green)", boxShadow: "0 0 6px var(--green)", animation: "blink 2s steps(1) infinite" }} />
          <span style={{ color: "var(--dim)" }}>LIVE</span>
        </div>
        <span style={{ color: "var(--dim)" }}>EQ: <span style={{ color: "var(--green)" }}>${equity.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}</span></span>
        <span style={{ color: "var(--dim)" }}>PNL: <span style={{ color: totalPnl >= 0 ? "var(--green)" : "var(--red)" }}>{fU(totalPnl)}</span></span>
      </div>
    </div>
  );
}

/* MAIN */
export default function PaciBoobaTerminal() {
  var [activePage, setActivePage] = useState("trading");
  var [trades, setTrades] = useState([]);
  var [history, setHistory] = useState([]);
  var [equity, setEquity] = useState(10000);
  var [tradeSize, setTradeSize] = useState(25);
  var [boobaTouches, setBoobaTouches] = useState(0);

  useEffect(function () {
    var iv = setInterval(function () {
      setTrades(function (prev) {
        return prev.map(function (t) {
          var v = t.leverage * 0.0003;
          var m = (Math.random() - 0.48) * v;
          var np = t.currentPrice * (1 + m);
          var d = t.type === "LONG" ? 1 : -1;
          var df = (np - t.entryPrice) / t.entryPrice;
          var pnl = t.size * df * t.leverage * d;
          var pnlPct = Math.abs(df * t.leverage * 100);
          if (t.sl && pnl < 0 && pnlPct >= parseFloat(t.sl)) return Object.assign({}, t, { currentPrice: np, pnl: pnl, autoClose: true });
          if (t.tp && pnl > 0 && pnlPct >= parseFloat(t.tp)) return Object.assign({}, t, { currentPrice: np, pnl: pnl, autoClose: true });
          return Object.assign({}, t, { currentPrice: np, pnl: pnl });
        });
      });
    }, 500);
    return function () { clearInterval(iv); };
  }, []);

  useEffect(function () {
    var toClose = trades.filter(function (t) { return t.autoClose; });
    if (toClose.length > 0) {
      toClose.forEach(function (t) {
        setHistory(function (h) { return [Object.assign({}, t, { finalPnl: t.pnl, closedAt: Date.now() })].concat(h).slice(0, 50); });
        setEquity(function (e) { return e + t.pnl; });
      });
      setTrades(function (prev) { return prev.filter(function (t) { return !t.autoClose; }); });
    }
  }, [trades]);

  var totalPnl = trades.reduce(function (s, t) { return s + t.pnl; }, 0) + history.reduce(function (s, t) { return s + t.finalPnl; }, 0);
  var tickets = trades.length + history.length;

  return (
    <>
      <style>{css}</style>
      <div className="vignette" style={{ display: "flex", width: "100vw", minHeight: "100vh", background: "var(--bg)" }}>
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minHeight: "100vh" }}>
          <TopBar activePage={activePage} equity={equity} totalPnl={totalPnl} />
          <div style={{ flex: 1, overflow: "auto", paddingBottom: 60 }}>
            {activePage === "trading" && <TradingPage trades={trades} setTrades={setTrades} history={history} setHistory={setHistory} equity={equity} setEquity={setEquity} tradeSize={tradeSize} setTradeSize={setTradeSize} totalPnl={totalPnl} onBooba={function () { setBoobaTouches(function (b) { return b + 1; }); }} />}
            {activePage === "stats" && <StatsPage trades={trades} history={history} totalPnl={totalPnl} boobaTouches={boobaTouches} />}
            {activePage === "gacha" && <GachaPage tickets={tickets} />}
            {activePage === "leaderboard" && <LeaderboardPage totalPnl={totalPnl} />}
          </div>
        </div>
        <MobileNav activePage={activePage} setActivePage={setActivePage} />
      </div>
    </>
  );
}
