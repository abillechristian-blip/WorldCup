import { useState, useRef } from "react";

// ── TEAMS ────────────────────────────────────────────────────────────────────
const WC2022_TEAMS = [
  { name:"Brazil",       flag:"🇧🇷", pot:"pot1" },
  { name:"Belgium",      flag:"🇧🇪", pot:"pot1" },
  { name:"Argentina",    flag:"🇦🇷", pot:"pot1" },
  { name:"France",       flag:"🇫🇷", pot:"pot1" },
  { name:"England",      flag:"🏴󠁧󠁢󠁥󠁮󠁧󠁿", pot:"pot1" },
  { name:"Spain",        flag:"🇪🇸", pot:"pot1" },
  { name:"Netherlands",  flag:"🇳🇱", pot:"pot1" },
  { name:"Portugal",     flag:"🇵🇹", pot:"pot1" },
  { name:"Denmark",      flag:"🇩🇰", pot:"pot2" },
  { name:"Germany",      flag:"🇩🇪", pot:"pot2" },
  { name:"Croatia",      flag:"🇭🇷", pot:"pot2" },
  { name:"Mexico",       flag:"🇲🇽", pot:"pot2" },
  { name:"Uruguay",      flag:"🇺🇾", pot:"pot2" },
  { name:"Switzerland",  flag:"🇨🇭", pot:"pot2" },
  { name:"USA",          flag:"🇺🇸", pot:"pot2" },
  { name:"Senegal",      flag:"🇸🇳", pot:"pot2" },
  { name:"Iran",         flag:"🇮🇷", pot:"pot3" },
  { name:"Japan",        flag:"🇯🇵", pot:"pot3" },
  { name:"Poland",       flag:"🇵🇱", pot:"pot3" },
  { name:"South Korea",  flag:"🇰🇷", pot:"pot3" },
  { name:"Tunisia",      flag:"🇹🇳", pot:"pot3" },
  { name:"Australia",    flag:"🇦🇺", pot:"pot3" },
  { name:"Cameroon",     flag:"🇨🇲", pot:"pot3" },
  { name:"Ecuador",      flag:"🇪🇨", pot:"pot3" },
  { name:"Morocco",      flag:"🇲🇦", pot:"pot4" },
  { name:"Serbia",       flag:"🇷🇸", pot:"pot4" },
  { name:"Wales",        flag:"🏴󠁧󠁢󠁷󠁬󠁳󠁿", pot:"pot4" },
  { name:"Ghana",        flag:"🇬🇭", pot:"pot4" },
  { name:"Costa Rica",   flag:"🇨🇷", pot:"pot4" },
  { name:"Saudi Arabia", flag:"🇸🇦", pot:"pot4" },
  { name:"Canada",       flag:"🇨🇦", pot:"pot4" },
  { name:"Qatar",        flag:"🇶🇦", pot:"pot4" },
];

const POT_META = {
  pot1:{ label:"Pot 1 — Elite",     color:"#f0c040", bg:"rgba(240,192,64,0.12)",  hdr:"#0F3460", badge:"P1" },
  pot2:{ label:"Pot 2 — Strong",    color:"#7ec8e3", bg:"rgba(126,200,227,0.12)", hdr:"#1A4A7A", badge:"P2" },
  pot3:{ label:"Pot 3 — Mid-Tier",  color:"#a3e635", bg:"rgba(163,230,53,0.12)",  hdr:"#1A5C1A", badge:"P3" },
  pot4:{ label:"Pot 4 — Underdogs", color:"#c084fc", bg:"rgba(192,132,252,0.12)", hdr:"#5C1A5C", badge:"P4" },
};

// ── SCORING: every win = +3, draw = +1, loss = 0, champion bonus = +6 ────────
// 2022 actual results
const GAME_RESULTS = {
  Argentina:   { gw:2, gd:0, gl:1, koWins:4, champ:true,  stage:"Winner" },
  France:      { gw:2, gd:0, gl:1, koWins:3, champ:false, stage:"Final"  },
  Croatia:     { gw:1, gd:2, gl:0, koWins:2, champ:false, stage:"SF"     },
  Morocco:     { gw:2, gd:1, gl:0, koWins:2, champ:false, stage:"SF"     },
  Netherlands: { gw:2, gd:1, gl:0, koWins:1, champ:false, stage:"QF"     },
  Brazil:      { gw:2, gd:1, gl:0, koWins:1, champ:false, stage:"QF"     },
  England:     { gw:2, gd:1, gl:0, koWins:1, champ:false, stage:"QF"     },
  Portugal:    { gw:3, gd:0, gl:0, koWins:1, champ:false, stage:"QF"     },
  Japan:       { gw:2, gd:0, gl:1, koWins:0, champ:false, stage:"R16"    },
  "South Korea":{ gw:1,gd:1, gl:1, koWins:0, champ:false, stage:"R16"    },
  Australia:   { gw:1, gd:0, gl:2, koWins:0, champ:false, stage:"R16"    },
  Senegal:     { gw:2, gd:0, gl:1, koWins:0, champ:false, stage:"R16"    },
  Poland:      { gw:1, gd:1, gl:1, koWins:0, champ:false, stage:"R16"    },
  Switzerland: { gw:2, gd:0, gl:1, koWins:0, champ:false, stage:"R16"    },
  USA:         { gw:1, gd:2, gl:0, koWins:0, champ:false, stage:"R16"    },
  Spain:       { gw:1, gd:1, gl:1, koWins:0, champ:false, stage:"R16"    },
  Germany:     { gw:1, gd:1, gl:1, koWins:0, champ:false, stage:"Groups" },
  Belgium:     { gw:1, gd:1, gl:1, koWins:0, champ:false, stage:"Groups" },
  Denmark:     { gw:1, gd:1, gl:1, koWins:0, champ:false, stage:"Groups" },
  Mexico:      { gw:1, gd:1, gl:1, koWins:0, champ:false, stage:"Groups" },
  Uruguay:     { gw:1, gd:1, gl:1, koWins:0, champ:false, stage:"Groups" },
  Ecuador:     { gw:1, gd:1, gl:1, koWins:0, champ:false, stage:"Groups" },
  Cameroon:    { gw:1, gd:1, gl:1, koWins:0, champ:false, stage:"Groups" },
  Tunisia:     { gw:1, gd:1, gl:1, koWins:0, champ:false, stage:"Groups" },
  Iran:        { gw:1, gd:0, gl:2, koWins:0, champ:false, stage:"Groups" },
  Serbia:      { gw:1, gd:0, gl:2, koWins:0, champ:false, stage:"Groups" },
  Ghana:       { gw:1, gd:0, gl:2, koWins:0, champ:false, stage:"Groups" },
  "Costa Rica":{ gw:1, gd:0, gl:2, koWins:0, champ:false, stage:"Groups" },
  "Saudi Arabia":{ gw:1,gd:0,gl:2, koWins:0, champ:false, stage:"Groups" },
  Wales:       { gw:0, gd:1, gl:2, koWins:0, champ:false, stage:"Groups" },
  Canada:      { gw:0, gd:0, gl:3, koWins:0, champ:false, stage:"Groups" },
  Qatar:       { gw:0, gd:0, gl:3, koWins:0, champ:false, stage:"Groups" },
};

const STAGE_COLOR = {
  Winner:"#f0c040", Final:"#9ca3af", SF:"#fb923c",
  QF:"#a3e635", R16:"#60a5fa", Groups:"#6b7a99",
};

function calcTeamPts(name, results) {
  const r = results[name] || GAME_RESULTS[name] || { gw:0,gd:0,gl:0,koWins:0,champ:false,stage:"Groups" };
  const gp    = r.gw * 3 + r.gd;
  const kp    = r.koWins * 3;
  const bonus = r.champ ? 6 : 0;
  return { gp, kp, bonus, total: gp + kp + bonus, stage: r.stage, r };
}

const getTeam = (name) => WC2022_TEAMS.find(t => t.name === name);

// ── SAMPLE DRAW ───────────────────────────────────────────────────────────────
const SAMPLE_PLAYERS = [
  { name:"Christian", teams:["Brazil",      "Croatia",      "Japan",       "Morocco"]      },
  { name:"Teon",      teams:["Belgium",     "Senegal",      "South Korea", "Serbia"]       },
  { name:"Beto",      teams:["Argentina",   "USA",          "Poland",      "Wales"]        },
  { name:"Bird",      teams:["France",      "Switzerland",  "Australia",   "Ghana"]        },
  { name:"Luis",      teams:["England",     "Denmark",      "Iran",        "Costa Rica"]   },
  { name:"Roger",     teams:["Netherlands", "Germany",      "Tunisia",     "Saudi Arabia"] },
  { name:"Dro",       teams:["Portugal",    "Mexico",       "Cameroon",    "Canada"]       },
  { name:"Pancho",    teams:["Spain",       "Uruguay",      "Ecuador",     "Qatar"]        },
];

// ── APP ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [tab, setTab]             = useState("draw");
  const [draftName, setDraftName] = useState("");
  const [draftTeams, setDraftTeams] = useState([]);
  const [players, setPlayers]     = useState(SAMPLE_PLAYERS.map(p => ({ ...p })));
  const [gameResults, setGameResults] = useState({ ...GAME_RESULTS });

  // drag state
  const dragTeam   = useRef(null);
  const dragFrom   = useRef(null);

  // manual score editing
  const [editingTeam, setEditingTeam] = useState(null); // { playerIdx, teamName }
  const [manualDraft, setManualDraft] = useState({ gw:0, gd:0, gl:0, koWins:0, champ:false });

  // breakdown open
  const [openBreakdown, setOpenBreakdown] = useState(null);
  const [editingResultsFor, setEditingResultsFor] = useState(null);

  // swap modal
  const [swapping, setSwapping] = useState(null); // { playerIdx, teamName }

  const assignedTeams = new Set(players.flatMap(p => p.teams));

  const toggleTeam = (name) => {
    if (assignedTeams.has(name)) return;
    setDraftTeams(prev => prev.includes(name) ? prev.filter(t => t !== name) : [...prev, name]);
  };
  const addPlayer = () => {
    if (!draftName.trim() || draftTeams.length === 0) return;
    setPlayers(prev => [...prev, { name: draftName.trim(), teams: draftTeams }]);
    setDraftName(""); setDraftTeams([]);
  };
  const removePlayer = (i) => setPlayers(prev => prev.filter((_, idx) => idx !== i));

  // ── DRAG & DROP ──────────────────────────────────────────────────────────
  const onDragStart = (e, playerIdx, teamName) => {
    dragTeam.current = teamName;
    dragFrom.current = playerIdx;
    e.dataTransfer.effectAllowed = "move";
  };

  const onDrop = (e, toPlayerIdx) => {
    e.preventDefault();
    const fromIdx  = dragFrom.current;
    const teamName = dragTeam.current;
    if (fromIdx === toPlayerIdx || fromIdx === null) return;

    setPlayers(prev => {
      const next = prev.map(p => ({ ...p, teams: [...p.teams] }));
      // Remove from source
      next[fromIdx].teams = next[fromIdx].teams.filter(t => t !== teamName);
      // Add to destination
      next[toPlayerIdx].teams.push(teamName);
      return next;
    });
    dragTeam.current = null; dragFrom.current = null;
  };

  const onDragOver = (e) => { e.preventDefault(); e.dataTransfer.dropEffect = "move"; };

  // ── MANUAL SCORE EDIT ────────────────────────────────────────────────────
  const openManualEdit = (playerIdx, teamName) => {
    const r = gameResults[teamName] || GAME_RESULTS[teamName] || { gw:0, gd:0, gl:0, koWins:0, champ:false };
    setManualDraft({ gw: r.gw, gd: r.gd, gl: r.gl, koWins: r.koWins, champ: r.champ });
    setEditingTeam({ playerIdx, teamName });
  };

  const saveManualEdit = () => {
    if (!editingTeam) return;
    const { teamName } = editingTeam;
    const stages = ["Groups","R16","QF","SF","Final","Winner"];
    const stageMap = {0:"Groups",1:"R16",2:"QF",3:"SF"};
    let stage = "Groups";
    if (manualDraft.champ) stage = "Winner";
    else if (manualDraft.koWins === 3) stage = "SF";
    else if (manualDraft.koWins === 2) stage = "QF";
    else if (manualDraft.koWins === 1) stage = "R16";
    else stage = "Groups";

    setGameResults(prev => ({
      ...prev,
      [teamName]: { ...manualDraft, stage }
    }));
    setEditingTeam(null);
  };

  // ── SCORES ───────────────────────────────────────────────────────────────
  const getTeamTotal = (name) => calcTeamPts(name, gameResults).total;
  const getPlayerTotal = (p)  => p.teams.reduce((s, t) => s + getTeamTotal(t), 0);

  const leaderboard = [...players]
    .map((p, origIdx) => ({ ...p, origIdx, total: getPlayerTotal(p) }))
    .sort((a, b) => b.total - a.total);

  const medalColor = (i) => ["#c8a951","#9ca3af","#cd7f32"][i] || "#1a2540";

  const toggleBreakdown = (pi, tname) => {
    if (openBreakdown?.pi === pi && openBreakdown?.tname === tname) setOpenBreakdown(null);
    else { setOpenBreakdown({ pi, tname }); setEditingResultsFor(null); }
  };

  // ── JOURNEY BREAKDOWN ────────────────────────────────────────────────────
  const renderJourney = (tname) => {
    const t   = getTeam(tname);
    const pts = calcTeamPts(tname, gameResults);
    const { r } = pts;
    let running = 0;
    const rows = [];

    // Group stage
    const groupWinPts  = r.gw * 3;
    const groupDrawPts = r.gd;
    const groupTotal   = groupWinPts + groupDrawPts;
    running += groupTotal;
    rows.push({ label:`Group Stage — ${r.gw}W ${r.gd}D ${r.gl}L`, pts: groupTotal, color:"#6b7a99", running });

    // KO wins
    const koLabels = ["Won Round of 16","Won Quarter-Final","Won Semi-Final","Won the Final"];
    for (let i = 0; i < r.koWins; i++) {
      running += 3;
      rows.push({ label: koLabels[i] || `KO Win ${i+1}`, pts:3, color: ["#60a5fa","#a3e635","#fb923c","#f87171"][i] || "#f0c040", running });
    }

    // Champion bonus
    if (r.champ) {
      running += 6;
      rows.push({ label:"Champion Bonus 🏆", pts:6, color:"#f0c040", running });
    }

    return (
      <div style={{ borderTop:"1px solid #1a2540", background:"#060a10", padding:"16px 18px", animation:"fadeDown 0.2s ease" }}>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:14 }}>
          <span style={{ fontSize:28 }}>{t?.flag}</span>
          <div>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:20, fontWeight:800 }}>{tname}</div>
            <div style={{ fontSize:11, color:"#4a5880" }}>Every win = +3pts · Draw = +1pt · Champion = +6 bonus</div>
          </div>
          <div style={{ marginLeft:"auto", textAlign:"right" }}>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:30, fontWeight:900, color:"#c8a951" }}>{pts.total}</div>
            <div style={{ fontSize:10, color:"#4a5880" }}>total pts</div>
          </div>
        </div>
        <div style={{ display:"flex", flexDirection:"column", gap:6 }}>
          {rows.map((row, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:10, padding:"8px 12px", borderRadius:8, background:"#0a0f1c", border:`1px solid ${row.color}22` }}>
              <div style={{ width:8, height:8, borderRadius:"50%", background:row.color, flexShrink:0 }} />
              <span style={{ flex:1, fontSize:13, fontWeight:600, color:row.color }}>{row.label}</span>
              <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:18, fontWeight:800, color:row.color }}>+{row.pts}</span>
              <span style={{ fontSize:11, color:"#4a5880", minWidth:90, textAlign:"right" }}>total: {row.running}</span>
            </div>
          ))}
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"10px 12px", borderRadius:8, background:"#0d1424", marginTop:4 }}>
            <span style={{ fontSize:12, fontWeight:600, color:"#4a5880" }}>TOTAL</span>
            <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:22, fontWeight:900, color:"#c8a951" }}>{pts.total} pts</span>
          </div>
        </div>
        {/* Manual edit button */}
        <button
          onClick={() => openManualEdit(openBreakdown?.pi, tname)}
          style={{ marginTop:10, width:"100%", background:"#0d1424", border:"1px dashed #2a3a5a", borderRadius:8, color:"#7ec8e3", fontFamily:"'Mulish',sans-serif", fontSize:11, fontWeight:600, letterSpacing:1, textTransform:"uppercase", padding:"8px", cursor:"pointer" }}
        >
          ✏️ Manually Edit Results for {tname}
        </button>
      </div>
    );
  };

  // ── MANUAL EDIT MODAL ────────────────────────────────────────────────────
  const ManualEditModal = () => {
    if (!editingTeam) return null;
    const { teamName } = editingTeam;
    const t = getTeam(teamName);
    return (
      <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.8)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
        <div style={{ background:"#0d1424", border:"1px solid #c8a951", borderRadius:16, padding:24, width:"100%", maxWidth:400 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20 }}>
            <span style={{ fontSize:28 }}>{t?.flag}</span>
            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:20, fontWeight:800 }}>{teamName}</div>
          </div>
          <div style={{ fontSize:11, color:"#4a5880", marginBottom:16, letterSpacing:1, textTransform:"uppercase", fontWeight:600 }}>Manual Score Entry</div>

          {[
            { label:"Group Stage Wins", key:"gw", color:"#34d399" },
            { label:"Group Stage Draws", key:"gd", color:"#facc15" },
            { label:"Group Stage Losses", key:"gl", color:"#f87171" },
            { label:"Knockout Wins (R16, QF, SF, Final)", key:"koWins", color:"#60a5fa" },
          ].map(({ label, key, color }) => (
            <div key={key} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
              <span style={{ flex:1, fontSize:13, fontWeight:500, color:"#e8eaf0" }}>{label}</span>
              <input
                type="number" min="0" max="10"
                value={manualDraft[key]}
                onChange={e => setManualDraft(prev => ({ ...prev, [key]: parseInt(e.target.value)||0 }))}
                style={{ background:"#060a10", border:`1px solid ${color}`, borderRadius:6, color, fontFamily:"'Barlow Condensed',sans-serif", fontSize:22, fontWeight:800, padding:"4px 10px", width:70, textAlign:"center", outline:"none" }}
              />
            </div>
          ))}

          <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20, padding:"12px", background:"#060a10", borderRadius:8, border:"1px solid #f0c04044" }}>
            <span style={{ flex:1, fontSize:13, fontWeight:500, color:"#e8eaf0" }}>Won the World Cup? (+6 bonus)</span>
            <button
              onClick={() => setManualDraft(prev => ({ ...prev, champ: !prev.champ }))}
              style={{ padding:"6px 16px", borderRadius:6, border:"none", cursor:"pointer", fontFamily:"'Mulish',sans-serif", fontWeight:700, fontSize:13,
                background: manualDraft.champ ? "#f0c040" : "#1a2540",
                color: manualDraft.champ ? "#080c14" : "#6b7a99" }}
            >
              {manualDraft.champ ? "🏆 YES" : "No"}
            </button>
          </div>

          {/* Preview */}
          <div style={{ background:"#060a10", borderRadius:8, padding:"10px 14px", marginBottom:16, fontSize:12, color:"#4a5880" }}>
            Preview: {manualDraft.gw*3 + manualDraft.gd} (group) + {manualDraft.koWins*3} (KO) + {manualDraft.champ?6:0} (bonus) =
            <strong style={{ color:"#c8a951", marginLeft:4 }}>{manualDraft.gw*3 + manualDraft.gd + manualDraft.koWins*3 + (manualDraft.champ?6:0)} pts</strong>
          </div>

          <div style={{ display:"flex", gap:10 }}>
            <button onClick={() => setEditingTeam(null)} style={{ flex:1, padding:"10px", borderRadius:8, border:"1px solid #2a3a5a", background:"none", color:"#6b7a99", cursor:"pointer", fontFamily:"'Mulish',sans-serif", fontWeight:600 }}>Cancel</button>
            <button onClick={saveManualEdit} style={{ flex:2, padding:"10px", borderRadius:8, border:"none", background:"#c8a951", color:"#080c14", cursor:"pointer", fontFamily:"'Barlow Condensed',sans-serif", fontSize:16, fontWeight:800, letterSpacing:1 }}>SAVE RESULTS</button>
          </div>
        </div>
      </div>
    );
  };

  const css = `
    @import url('https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;800;900&family=Mulish:wght@400;500;600;700&display=swap');
    *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
    body { font-family:'Mulish',sans-serif; background:#080c14; color:#e8eaf0; min-height:100vh; }
    @keyframes slideIn  { from{opacity:0;transform:translateX(-10px)} to{opacity:1;transform:translateX(0)} }
    @keyframes fadeDown { from{opacity:0;transform:translateY(-6px)} to{opacity:1;transform:translateY(0)} }
    .tab { background:none; border:none; font-family:'Mulish',sans-serif; font-size:11px; font-weight:700; letter-spacing:2px; text-transform:uppercase; color:#4a5880; padding:12px 12px; cursor:pointer; border-bottom:2px solid transparent; transition:all 0.2s; white-space:nowrap; }
    .tab:hover { color:#c8c8c8; }
    .tab.active { color:#c8a951; border-bottom-color:#c8a951; }
    .team-chip { display:flex; align-items:center; gap:6px; padding:7px 10px; border-radius:7px; cursor:pointer; border:1px solid #1a2540; background:#060a10; transition:all 0.15s; font-size:12px; font-weight:500; user-select:none; }
    .team-chip:hover { border-color:#2a3a5a; background:#0d1424; }
    .team-chip.selected { border-color:#c8a951; background:rgba(200,169,81,0.1); }
    .team-chip.assigned { opacity:0.3; cursor:not-allowed; pointer-events:none; }
    .team-pill { display:flex; align-items:center; gap:5px; padding:5px 10px; border-radius:20px; font-size:12px; font-weight:500; border:1px solid #1a2540; background:#060a10; cursor:pointer; transition:all 0.15s; }
    .team-pill:hover { border-color:#c8a951; }
    .team-pill.open { border-color:#c8a951; background:rgba(200,169,81,0.1); }
    .draggable-team { display:flex; align-items:center; gap:5px; padding:5px 10px; border-radius:20px; font-size:12px; font-weight:500; border:1px solid #1a2540; background:#060a10; cursor:grab; transition:all 0.15s; user-select:none; }
    .draggable-team:hover { border-color:#c8a951; background:rgba(200,169,81,0.06); }
    .draggable-team:active { cursor:grabbing; opacity:0.7; }
    .drop-zone { transition:all 0.2s; }
    .drop-zone.drag-over { border-color:#c8a951 !important; background:rgba(200,169,81,0.05) !important; }
    .edit-pill { display:flex; align-items:center; gap:5px; padding:5px 10px; border-radius:20px; font-size:11px; font-weight:600; border:1px dashed #2a3a5a; cursor:pointer; transition:all 0.15s; color:#4a5880; }
    .edit-pill:hover { border-color:#7ec8e3; color:#7ec8e3; }
    ::-webkit-scrollbar{width:4px} ::-webkit-scrollbar-track{background:#060a10} ::-webkit-scrollbar-thumb{background:#1a2540;border-radius:4px}
  `;

  return (
    <>
      <style>{css}</style>
      <ManualEditModal />
      <div style={{ minHeight:"100vh" }}>

        {/* HEADER */}
        <div style={{ background:"linear-gradient(180deg,#0d1424,#080c14)", borderBottom:"1px solid #1a2540", padding:"28px 20px 0", textAlign:"center" }}>
          <div style={{ fontSize:10, letterSpacing:4, textTransform:"uppercase", color:"#8b4513", background:"#3d1a00", border:"1px solid #8b4513", display:"inline-block", padding:"3px 12px", borderRadius:20, marginBottom:8 }}>
            Qatar · Nov–Dec 2022 · Sample Draw
          </div>
          <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:"clamp(36px,8vw,64px)", fontWeight:900, letterSpacing:2, lineHeight:1, color:"#fff" }}>
            World Cup <span style={{ color:"#c8a951" }}>2022</span>
          </div>
          <div style={{ fontSize:11, color:"#4a5880", letterSpacing:2, marginTop:4, marginBottom:14 }}>
            Fantasy Draw · 8 Players · 32 Teams · 4 Pots
          </div>
          <div style={{ display:"flex", justifyContent:"center", borderBottom:"1px solid #1a2540", overflowX:"auto" }}>
            {[["draw","🎲 Live Draw"],["leaderboard","🏆 Leaderboard"],["scoring","⚙️ Scoring"],["teams","🌍 Teams"]].map(([id,lbl]) => (
              <button key={id} className={`tab ${tab===id?"active":""}`} onClick={()=>setTab(id)}>{lbl}</button>
            ))}
          </div>
        </div>

        <div style={{ maxWidth:960, margin:"0 auto", padding:"24px 16px" }}>

          {/* ── DRAW TAB ── */}
          {tab === "draw" && (
            <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))", gap:20 }}>

              {/* Add player */}
              <div style={{ background:"#0d1424", border:"1px solid #1a2540", borderRadius:14, overflow:"hidden" }}>
                <div style={{ padding:"14px 18px", borderBottom:"1px solid #1a2540", fontFamily:"'Barlow Condensed',sans-serif", fontSize:16, fontWeight:700, letterSpacing:2, textTransform:"uppercase", color:"#c8a951" }}>➕ Add Player</div>
                <div style={{ padding:16 }}>
                  <div style={{ marginBottom:12 }}>
                    <div style={{ fontSize:11, fontWeight:600, letterSpacing:"1.5px", textTransform:"uppercase", color:"#4a5880", marginBottom:8 }}>Player Name</div>
                    <input
                      style={{ background:"#060a10", border:"1px solid #1a2540", borderRadius:8, color:"#e8eaf0", fontFamily:"'Mulish',sans-serif", fontSize:14, padding:"10px 14px", outline:"none", width:"100%" }}
                      placeholder="e.g. Christian"
                      value={draftName}
                      onChange={e => setDraftName(e.target.value)}
                      onKeyDown={e => e.key==="Enter" && addPlayer()}
                    />
                  </div>
                  <div style={{ fontSize:11, fontWeight:600, letterSpacing:"1.5px", textTransform:"uppercase", color:"#4a5880", marginBottom:8 }}>
                    Select Teams · <span style={{ color:"#c8a951" }}>{draftTeams.length} selected</span>
                  </div>
                  {["pot1","pot2","pot3","pot4"].map(pot => (
                    <div key={pot} style={{ marginBottom:10 }}>
                      <div style={{ fontSize:10, fontWeight:700, letterSpacing:2, textTransform:"uppercase", color:POT_META[pot].color, marginBottom:5 }}>{POT_META[pot].label}</div>
                      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:5 }}>
                        {WC2022_TEAMS.filter(t => t.pot===pot).map(t => {
                          const isAssigned = assignedTeams.has(t.name);
                          const isSelected = draftTeams.includes(t.name);
                          return (
                            <div key={t.name} className={`team-chip ${isSelected?"selected":""} ${isAssigned?"assigned":""}`} onClick={() => toggleTeam(t.name)}>
                              <span style={{ fontSize:15 }}>{t.flag}</span>
                              <span style={{ flex:1, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{t.name}</span>
                              <span style={{ width:6, height:6, borderRadius:"50%", background:POT_META[pot].color, flexShrink:0 }} />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                  <button onClick={addPlayer} disabled={!draftName.trim()||draftTeams.length===0}
                    style={{ display:"block", width:"100%", marginTop:14, background:"#c8a951", border:"none", borderRadius:8, color:"#080c14", fontFamily:"'Barlow Condensed',sans-serif", fontSize:17, fontWeight:700, letterSpacing:2, padding:12, cursor:"pointer", opacity:(!draftName.trim()||draftTeams.length===0)?0.3:1 }}>
                    ADD TO DRAW
                  </button>
                </div>
              </div>

              {/* Players list — drag & drop targets */}
              <div style={{ background:"#0d1424", border:"1px solid #1a2540", borderRadius:14, overflow:"hidden" }}>
                <div style={{ padding:"14px 18px", borderBottom:"1px solid #1a2540", fontFamily:"'Barlow Condensed',sans-serif", fontSize:16, fontWeight:700, letterSpacing:2, textTransform:"uppercase", color:"#c8a951" }}>
                  👥 Players · {players.length}/8
                </div>
                <div style={{ padding:16 }}>
                  <div style={{ fontSize:11, color:"#4a5880", marginBottom:12 }}>💡 Drag any team badge to swap it between players</div>
                  {players.length === 0 ? (
                    <div style={{ textAlign:"center", padding:"32px 16px", color:"#2a3550", fontSize:13 }}>No players yet.</div>
                  ) : (
                    <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                      {players.map((p, i) => (
                        <div
                          key={i}
                          className="drop-zone"
                          style={{ background:"#060a10", border:"1px solid #1a2540", borderRadius:10, overflow:"hidden", animation:"slideIn 0.3s ease both" }}
                          onDragOver={onDragOver}
                          onDrop={e => onDrop(e, i)}
                          onDragEnter={e => e.currentTarget.classList.add("drag-over")}
                          onDragLeave={e => e.currentTarget.classList.remove("drag-over")}
                        >
                          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"10px 14px", background:"#0d1424", borderBottom:"1px solid #1a2540" }}>
                            <span style={{ fontWeight:600, fontSize:14 }}>{p.name}</span>
                            <span style={{ fontSize:11, color:"#4a5880" }}>{p.teams.length} teams</span>
                            <button onClick={() => removePlayer(i)} style={{ background:"none", border:"none", color:"#4a5880", cursor:"pointer", fontSize:16, padding:"2px 6px" }}>✕</button>
                          </div>
                          <div style={{ padding:"10px 14px", display:"flex", flexWrap:"wrap", gap:6 }}>
                            {p.teams.map(tname => {
                              const t = getTeam(tname);
                              return t ? (
                                <div
                                  key={tname}
                                  className="draggable-team"
                                  draggable
                                  onDragStart={e => onDragStart(e, i, tname)}
                                  title="Drag to move to another player"
                                >
                                  <span style={{ fontSize:10, fontWeight:700, padding:"1px 5px", borderRadius:6, background:POT_META[t.pot].color+"22", color:POT_META[t.pot].color }}>{POT_META[t.pot].badge}</span>
                                  {t.flag} {tname}
                                </div>
                              ) : null;
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ── LEADERBOARD TAB ── */}
          {tab === "leaderboard" && (
            <>
              <p style={{ fontSize:12, color:"#4a5880", marginBottom:16 }}>Tap any team to see their point breakdown. Tap ✏️ to manually edit results.</p>
              {leaderboard.length === 0 ? (
                <div style={{ textAlign:"center", padding:"60px 20px", color:"#2a3550" }}>Add players in the Draw tab first.</div>
              ) : (
                <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
                  {leaderboard.map((p, i) => {
                    const bc = medalColor(i);
                    const isEditingResults = editingResultsFor === p.origIdx;
                    return (
                      <div key={p.origIdx} style={{ background:"#0d1424", border:`1px solid ${bc}`, borderRadius:14, overflow:"hidden" }}>
                        <div style={{ display:"flex", alignItems:"center", gap:14, padding:"14px 18px", borderBottom:"1px solid #1a2540" }}>
                          <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:30, fontWeight:900, color:bc, minWidth:36 }}>#{i+1}</span>
                          <span style={{ flex:1, fontSize:16, fontWeight:700 }}>{i===0?"👑 ":""}{p.name}</span>
                          <div style={{ textAlign:"right" }}>
                            <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:34, fontWeight:900, color:"#c8a951" }}>{p.total}</div>
                            <div style={{ fontSize:10, color:"#4a5880", letterSpacing:1, textTransform:"uppercase" }}>total pts</div>
                          </div>
                        </div>

                        <div style={{ padding:"10px 18px 12px", display:"flex", flexWrap:"wrap", gap:6 }}>
                          {p.teams.map(tname => {
                            const t     = getTeam(tname);
                            const pts   = calcTeamPts(tname, gameResults);
                            const color = STAGE_COLOR[pts.stage] || "#6b7a99";
                            const potColor = t ? POT_META[t.pot].color : "#fff";
                            const isOpen = openBreakdown?.pi===p.origIdx && openBreakdown?.tname===tname;
                            return t ? (
                              <div key={tname} className={`team-pill ${isOpen?"open":""}`} onClick={() => toggleBreakdown(p.origIdx, tname)}>
                                <span style={{ fontSize:10, fontWeight:700, padding:"1px 5px", borderRadius:6, background:potColor+"22", color:potColor }}>{POT_META[t.pot].badge}</span>
                                {t.flag} {tname}
                                <span style={{ fontSize:10, fontWeight:700, padding:"1px 5px", borderRadius:8, background:color+"22", color }}>{pts.stage}</span>
                                <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:14, color:"#c8a951", fontWeight:800 }}>{pts.total}pt</span>
                              </div>
                            ) : null;
                          })}
                          <div className="edit-pill" onClick={() => setEditingResultsFor(isEditingResults ? null : p.origIdx)}>✏️ Quick Edit</div>
                        </div>

                        {/* Journey breakdown */}
                        {openBreakdown?.pi===p.origIdx && openBreakdown?.tname && renderJourney(openBreakdown.tname)}

                        {/* Quick stage dropdown editor */}
                        {isEditingResults && (
                          <div style={{ background:"#060a10", borderTop:"1px solid #1a2540", padding:"14px 18px", animation:"fadeDown 0.2s ease" }}>
                            <div style={{ fontSize:11, fontWeight:600, letterSpacing:"1.5px", textTransform:"uppercase", color:"#4a5880", marginBottom:10 }}>
                              Quick Edit — or tap a team above for full manual entry
                            </div>
                            <div style={{ display:"flex", flexDirection:"column", gap:8 }}>
                              {p.teams.map(tname => {
                                const t   = getTeam(tname);
                                const pts = calcTeamPts(tname, gameResults);
                                return t ? (
                                  <div key={tname} style={{ display:"flex", alignItems:"center", gap:10 }}>
                                    <span style={{ fontSize:16 }}>{t.flag}</span>
                                    <span style={{ flex:1, fontSize:13, fontWeight:500 }}>{tname}</span>
                                    <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:14, color:"#c8a951", minWidth:32 }}>{pts.total}pt</span>
                                    <button onClick={() => openManualEdit(p.origIdx, tname)}
                                      style={{ background:"#1a2540", border:"1px solid #2a3a5a", borderRadius:6, color:"#7ec8e3", fontFamily:"'Mulish',sans-serif", fontSize:11, fontWeight:600, padding:"4px 10px", cursor:"pointer" }}>
                                      Edit
                                    </button>
                                  </div>
                                ) : null;
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* ── SCORING TAB ── */}
          {tab === "scoring" && (
            <>
              <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:20, fontWeight:700, letterSpacing:2, textTransform:"uppercase", marginBottom:16 }}>⚙️ Point System</div>

              <div style={{ background:"#0d1424", border:"1px solid #c8a95133", borderRadius:12, padding:"16px 18px", marginBottom:20, fontSize:13, color:"#4a5880", lineHeight:2 }}>
                <strong style={{ color:"#e8eaf0", fontSize:14 }}>Simple rule:</strong> Every win your team gets = <strong style={{ color:"#34d399" }}>+3 pts</strong>. Every draw = <strong style={{ color:"#facc15" }}>+1 pt</strong>. Doesn't matter if it's a group stage game or the final — a win is always +3.<br/>
                Win the World Cup = <strong style={{ color:"#f0c040" }}>+6 bonus pts</strong> on top of everything else.
              </div>

              <div style={{ display:"flex", flexDirection:"column", gap:8, marginBottom:24 }}>
                {[
                  ["Win any match (group or knockout)", "+3 pts", "#34d399", "Same value whether it's Matchday 1 or the Final"],
                  ["Draw any match", "+1 pt", "#facc15", "Only in group stage — knockout has no draws"],
                  ["Lose any match", "0 pts", "#6b7a99", "No points for losing"],
                  ["Win the World Cup 🏆", "+6 bonus", "#f0c040", "Added on top of all your match points"],
                ].map(([label, pts, color, note]) => (
                  <div key={label} style={{ display:"flex", alignItems:"center", gap:14, background:"#0d1424", border:`1px solid ${color}33`, borderRadius:10, padding:"12px 16px" }}>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:14, fontWeight:600 }}>{label}</div>
                      <div style={{ fontSize:11, color:"#4a5880", marginTop:2 }}>{note}</div>
                    </div>
                    <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:28, fontWeight:800, color }}>{pts}</div>
                  </div>
                ))}
              </div>

              <div style={{ background:"#0a0e1a", border:"1px solid #c8a95133", borderRadius:12, padding:"16px 18px" }}>
                <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:14, fontWeight:700, letterSpacing:2, color:"#c8a951", marginBottom:12, textTransform:"uppercase" }}>🏆 Example — Argentina (2022 Champions)</div>
                {[
                  ["Group Stage — 2 wins, 1 loss", "+6 pts", "#6b7a99"],
                  ["Won Round of 16 (vs Australia)", "+3 pts", "#60a5fa"],
                  ["Won Quarter-Final (vs Netherlands)", "+3 pts", "#a3e635"],
                  ["Won Semi-Final (vs Croatia)", "+3 pts", "#fb923c"],
                  ["Won the Final (vs France)", "+3 pts", "#f87171"],
                  ["Champion Bonus 🏆", "+6 pts", "#f0c040"],
                ].map(([label, pts, color]) => (
                  <div key={label} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"6px 0", borderBottom:"1px solid #141e30" }}>
                    <span style={{ fontSize:13, color }}>{label}</span>
                    <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:16, fontWeight:800, color }}>{pts}</span>
                  </div>
                ))}
                <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", paddingTop:10, marginTop:4 }}>
                  <span style={{ fontSize:14, fontWeight:600, color:"#e8eaf0" }}>Total</span>
                  <span style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:24, fontWeight:900, color:"#c8a951" }}>24 pts</span>
                </div>
              </div>
            </>
          )}

          {/* ── TEAMS TAB ── */}
          {tab === "teams" && (
            <>
              {["pot1","pot2","pot3","pot4"].map(pot => (
                <div key={pot} style={{ marginBottom:20 }}>
                  <div style={{ fontFamily:"'Barlow Condensed',sans-serif", fontSize:14, fontWeight:700, letterSpacing:3, textTransform:"uppercase", color:POT_META[pot].color, marginBottom:10 }}>{POT_META[pot].label}</div>
                  <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(160px,1fr))", gap:8 }}>
                    {WC2022_TEAMS.filter(t => t.pot===pot).map(t => (
                      <div key={t.name} style={{ background:"#0d1424", border:`1px solid ${POT_META[pot].color}33`, borderRadius:10, padding:"10px 14px", display:"flex", alignItems:"center", gap:10 }}>
                        <span style={{ fontSize:22 }}>{t.flag}</span>
                        <span style={{ fontSize:13, fontWeight:600, flex:1 }}>{t.name}</span>
                        <span style={{ fontSize:10, fontWeight:700, padding:"2px 7px", borderRadius:10, background:POT_META[pot].bg, color:POT_META[pot].color }}>{POT_META[pot].badge}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </>
          )}

        </div>
      </div>
    </>
  );
}
