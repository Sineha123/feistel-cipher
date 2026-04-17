
// ════════════════════════════════════════════════════════════════════
// DES LOOKUP TABLES — verbatim from FIPS 46-3
// ════════════════════════════════════════════════════════════════════

const PC1 = [
  57,49,41,33,25,17, 9, 1,58,50,42,34,26,18,
  10, 2,59,51,43,35,27,19,11, 3,60,52,44,36,
  63,55,47,39,31,23,15, 7,62,54,46,38,30,22,
  14, 6,61,53,45,37,29,21,13, 5,28,20,12, 4
];

const PC2 = [
  14,17,11,24, 1, 5, 3,28,15, 6,21,10,
  23,19,12, 4,26, 8,16, 7,27,20,13, 2,
  41,52,31,37,47,55,30,40,51,45,33,48,
  44,49,39,56,34,53,46,42,50,36,29,32
];

const IP = [
  58,50,42,34,26,18,10, 2,60,52,44,36,28,20,12, 4,
  62,54,46,38,30,22,14, 6,64,56,48,40,32,24,16, 8,
  57,49,41,33,25,17, 9, 1,59,51,43,35,27,19,11, 3,
  61,53,45,37,29,21,13, 5,63,55,47,39,31,23,15, 7
];

const FP = [
  40, 8,48,16,56,24,64,32,39, 7,47,15,55,23,63,31,
  38, 6,46,14,54,22,62,30,37, 5,45,13,53,21,61,29,
  36, 4,44,12,52,20,60,28,35, 3,43,11,51,19,59,27,
  34, 2,42,10,50,18,58,26,33, 1,41, 9,49,17,57,25
];

const E = [
  32, 1, 2, 3, 4, 5, 4, 5, 6, 7, 8, 9,
   8, 9,10,11,12,13,12,13,14,15,16,17,
  16,17,18,19,20,21,20,21,22,23,24,25,
  24,25,26,27,28,29,28,29,30,31,32, 1
];

const P_BOX = [
  16, 7,20,21,29,12,28,17, 1,15,23,26, 5,18,31,10,
   2, 8,24,14,32,27, 3, 9,19,13,30, 6,22,11, 4,25
];

const SHIFT_SCHEDULE = [1,1,2,2,2,2,2,2,1,2,2,2,2,2,2,1];

const SBOXES = [
  // S1
  [14,4,13,1,2,15,11,8,3,10,6,12,5,9,0,7,
    0,15,7,4,14,2,13,1,10,6,12,11,9,5,3,8,
    4,1,14,8,13,6,2,11,15,12,9,7,3,10,5,0,
   15,12,8,2,4,9,1,7,5,11,3,14,10,0,6,13],
  // S2
  [15,1,8,14,6,11,3,4,9,7,2,13,12,0,5,10,
    3,13,4,7,15,2,8,14,12,0,1,10,6,9,11,5,
    0,14,7,11,10,4,13,1,5,8,12,6,9,3,2,15,
   13,8,10,1,3,15,4,2,11,6,7,12,0,5,14,9],
  // S3
  [10,0,9,14,6,3,15,5,1,13,12,7,11,4,2,8,
   13,7,0,9,3,4,6,10,2,8,5,14,12,11,15,1,
   13,6,4,9,8,15,3,0,11,1,2,12,5,10,14,7,
    1,10,13,0,6,9,8,7,4,15,14,3,11,5,2,12],
  // S4
  [ 7,13,14,3,0,6,9,10,1,2,8,5,11,12,4,15,
   13,8,11,5,6,15,0,3,4,7,2,12,1,10,14,9,
   10,6,9,0,12,11,7,13,15,1,3,14,5,2,8,4,
    3,15,0,6,10,1,13,8,9,4,5,11,12,7,2,14],
  // S5
  [ 2,12,4,1,7,10,11,6,8,5,3,15,13,0,14,9,
   14,11,2,12,4,7,13,1,5,0,15,10,3,9,8,6,
    4,2,1,11,10,13,7,8,15,9,12,5,6,3,0,14,
   11,8,12,7,1,14,2,13,6,15,0,9,10,4,5,3],
  // S6
  [12,1,10,15,9,2,6,8,0,13,3,4,14,7,5,11,
   10,15,4,2,7,12,9,5,6,1,13,14,0,11,3,8,
    9,14,15,5,2,8,12,3,7,0,4,10,1,13,11,6,
    4,3,2,12,9,5,15,10,11,14,1,7,6,0,8,13],
  // S7
  [ 4,11,2,14,15,0,8,13,3,12,9,7,5,10,6,1,
   13,0,11,7,4,9,1,10,14,3,5,12,2,15,8,6,
    1,4,11,13,12,3,7,14,10,15,6,8,0,5,9,2,
    6,11,13,8,1,4,10,7,9,5,0,15,14,2,3,12],
  // S8
  [13,2,8,4,6,15,11,1,10,9,3,14,5,0,12,7,
    1,15,13,8,10,3,7,4,12,5,6,11,0,14,9,2,
    7,11,4,1,9,12,14,2,0,6,10,13,15,3,5,8,
    2,1,14,7,4,10,8,13,15,12,9,0,3,5,6,11]
];

// ════════════════════════════════════════════════════════════════════
// UTILITY FUNCTIONS
// ════════════════════════════════════════════════════════════════════

function hexToBin(hex) {
  return hex.split('').map(h => parseInt(h,16).toString(2).padStart(4,'0')).join('');
}

function binToHex(bin) {
  let result = '';
  for(let i=0;i<bin.length;i+=4) result += parseInt(bin.substr(i,4),2).toString(16).toUpperCase();
  return result;
}

function permute(bits, table) {
  return table.map(pos => bits[pos-1]).join('');
}

function xorBin(a, b) {
  return a.split('').map((bit,i) => bit === b[i] ? '0' : '1').join('');
}

function leftShift(bits, n) {
  return bits.slice(n) + bits.slice(0,n);
}

function asciiToHex(str) {
  return str.split('').map(c => c.charCodeAt(0).toString(16).padStart(2,'0')).join('').toUpperCase();
}

// ════════════════════════════════════════════════════════════════════
// FEISTEL CIPHER ENGINE
// ════════════════════════════════════════════════════════════════════

function generateSubkeys(keyHex) {
  const keyBin = hexToBin(keyHex.toUpperCase());
  const permuted = permute(keyBin, PC1);
  let C = permuted.slice(0,28);
  let D = permuted.slice(28);
  const subkeys = [];
  for(let i=0;i<16;i++){
    C = leftShift(C, SHIFT_SCHEDULE[i]);
    D = leftShift(D, SHIFT_SCHEDULE[i]);
    const combined = C + D;
    subkeys.push(permute(combined, PC2));
  }
  return subkeys;
}

function feistelF(R, K) {
  const expanded = permute(R, E);
  const xored = xorBin(expanded, K);
  let sbox_out = '';
  for(let i=0;i<8;i++){
    const group = xored.substr(i*6,6);
    const row = parseInt(group[0]+group[5],2);
    const col = parseInt(group.substr(1,4),2);
    sbox_out += SBOXES[i][row*16+col].toString(2).padStart(4,'0');
  }
  const pbox_out = permute(sbox_out, P_BOX);
  return { expanded, xored, sbox_out, pbox_out };
}

function encryptBlock(plaintextHex, keyHex, decrypt=false) {
  const subkeys = generateSubkeys(keyHex);
  const keys = decrypt ? [...subkeys].reverse() : subkeys;
  const ptBin = hexToBin(plaintextHex.toUpperCase());
  const ipBin = permute(ptBin, IP);
  let L = ipBin.slice(0,32);
  let R = ipBin.slice(32);
  const snapshots = [];
  for(let round=0;round<16;round++){
    const K = keys[round];
    const { expanded, xored, sbox_out, pbox_out } = feistelF(R, K);
    const newR = xorBin(L, pbox_out);
    const newL = R;
    snapshots.push({
      round: round+1,
      L_in: binToHex(L), R_in: binToHex(R),
      expanded, xored_with_key: xored,
      sbox_out, pbox_out,
      subkey: K,
      subkey_hex: binToHex(K),
      L_out: binToHex(newL), R_out: binToHex(newR),
      L_in_bin: L, R_in_bin: R,
      pbox_out_bin: pbox_out,
      newR_bin: newR, newL_bin: newL
    });
    L = newL;
    R = newR;
  }
  const combined = R + L; // final swap built into FP
  const cipherBin = permute(combined, FP);
  const cipherHex = binToHex(cipherBin);
  const ipHex = binToHex(ipBin);
  return { snapshots, cipherHex, ipBin, ipHex };
}

// ════════════════════════════════════════════════════════════════════
// ANIMATION STATES
// ════════════════════════════════════════════════════════════════════

const STATES = {
  IDLE:'IDLE', INIT:'INIT', SPLITTING:'SPLITTING',
  ROUND_START:'ROUND_START', EXPAND:'EXPAND', XOR_KEY:'XOR_KEY',
  SBOX:'SBOX', PBOX:'PBOX', XOR_MERGE:'XOR_MERGE', SWAP:'SWAP',
  ROUND_DONE:'ROUND_DONE', FINAL:'FINAL', COMPLETE:'COMPLETE'
};

const STATE_ORDER = [
  STATES.SPLITTING, STATES.ROUND_START, STATES.EXPAND, STATES.XOR_KEY,
  STATES.SBOX, STATES.PBOX, STATES.XOR_MERGE, STATES.SWAP, STATES.ROUND_DONE
];

// ════════════════════════════════════════════════════════════════════
// CONTEXT
// ════════════════════════════════════════════════════════════════════

const { createContext, useContext, useState, useEffect, useRef, useCallback, useMemo } = React;

const EncCtx = createContext(null);
function useEnc() { return useContext(EncCtx); }

// ════════════════════════════════════════════════════════════════════
// ANIMATION CONTROLLER HOOK
// ════════════════════════════════════════════════════════════════════

function useAnimationController(snapshots, speed) {
  const SPEEDS = { slow:1200, normal:600, fast:200 };
  const [animState, setAnimState] = useState(STATES.IDLE);
  const [currentRound, setCurrentRound] = useState(0);
  const [currentStepIdx, setCurrentStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeSbox, setActiveSbox] = useState(-1);
  const timerRef = useRef(null);

  const totalRoundSteps = STATE_ORDER.length; // per round

  const clearTimer = useCallback(() => {
    if(timerRef.current) { clearTimeout(timerRef.current); timerRef.current=null; }
  }, []);

  const getStepDelay = useCallback((state) => {
    if(state===STATES.SBOX) return SPEEDS[speed] * 0.6;
    return SPEEDS[speed];
  }, [speed]);

  const advance = useCallback(() => {
    if(!snapshots||snapshots.length===0) return;
    setAnimState(prev => {
      if(prev===STATES.IDLE||prev===STATES.INIT) {
        setCurrentRound(0); setCurrentStepIdx(0);
        return STATES.SPLITTING;
      }
      if(prev===STATES.SPLITTING) { return STATES.ROUND_START; }
      if(prev===STATES.ROUND_START) { return STATES.EXPAND; }
      if(prev===STATES.EXPAND) { return STATES.XOR_KEY; }
      if(prev===STATES.XOR_KEY) { setActiveSbox(0); return STATES.SBOX; }
      if(prev===STATES.SBOX) {
        setActiveSbox(s => {
          if(s<7) return s+1;
          return -1;
        });
        if(activeSbox < 7) return STATES.SBOX;
        return STATES.PBOX;
      }
      if(prev===STATES.PBOX) { return STATES.XOR_MERGE; }
      if(prev===STATES.XOR_MERGE) { return STATES.SWAP; }
      if(prev===STATES.SWAP) { return STATES.ROUND_DONE; }
      if(prev===STATES.ROUND_DONE) {
        setCurrentRound(r => {
          if(r<15) { return r+1; }
          return r;
        });
        if(currentRound>=15) { setIsPlaying(false); return STATES.FINAL; }
        return STATES.ROUND_START;
      }
      if(prev===STATES.FINAL) { setIsPlaying(false); return STATES.COMPLETE; }
      return prev;
    });
  }, [snapshots, currentRound, activeSbox]);

  const stepForward = useCallback(() => {
    clearTimer();
    advance();
  }, [advance, clearTimer]);

  const stepBack = useCallback(() => {
    clearTimer();
    setIsPlaying(false);
    setAnimState(prev => {
      if(prev===STATES.SPLITTING||prev===STATES.INIT) { return STATES.IDLE; }
      if(prev===STATES.ROUND_START) {
        if(currentRound===0) return STATES.SPLITTING;
        setCurrentRound(r=>r-1);
        return STATES.ROUND_DONE;
      }
      if(prev===STATES.EXPAND) return STATES.ROUND_START;
      if(prev===STATES.XOR_KEY) return STATES.EXPAND;
      if(prev===STATES.SBOX) {
        if(activeSbox>0) { setActiveSbox(s=>s-1); return STATES.SBOX; }
        return STATES.XOR_KEY;
      }
      if(prev===STATES.PBOX) { setActiveSbox(7); return STATES.SBOX; }
      if(prev===STATES.XOR_MERGE) return STATES.PBOX;
      if(prev===STATES.SWAP) return STATES.XOR_MERGE;
      if(prev===STATES.ROUND_DONE) return STATES.SWAP;
      if(prev===STATES.FINAL||prev===STATES.COMPLETE) return STATES.ROUND_DONE;
      return STATES.IDLE;
    });
  }, [currentRound, activeSbox, clearTimer]);

  const seekToRound = useCallback((n) => {
    clearTimer();
    setIsPlaying(false);
    setCurrentRound(n);
    setAnimState(STATES.ROUND_START);
    setActiveSbox(-1);
  }, [clearTimer]);

  const play = useCallback(() => { setIsPlaying(true); }, []);
  const pause = useCallback(() => { setIsPlaying(false); clearTimer(); }, [clearTimer]);

  const reset = useCallback(() => {
    clearTimer();
    setIsPlaying(false);
    setAnimState(STATES.IDLE);
    setCurrentRound(0);
    setCurrentStepIdx(0);
    setActiveSbox(-1);
  }, [clearTimer]);

  useEffect(() => {
    if(!isPlaying||animState===STATES.COMPLETE||animState===STATES.IDLE) {
      clearTimer(); return;
    }
    const delay = animState===STATES.SBOX && activeSbox>=0 && activeSbox<7 ? SPEEDS[speed]*0.5 : SPEEDS[speed];
    timerRef.current = setTimeout(() => { advance(); }, delay);
    return () => clearTimer();
  }, [isPlaying, animState, speed, advance, clearTimer, activeSbox, currentRound]);

  const snapshot = useMemo(() => {
    if(!snapshots||snapshots.length===0||currentRound>=snapshots.length) return null;
    return snapshots[currentRound];
  }, [snapshots, currentRound]);

  return {
    animState, currentRound, activeSbox, snapshot, isPlaying,
    play, pause, stepForward, stepBack, seekToRound, reset
  };
}

// ════════════════════════════════════════════════════════════════════
// CSS KEYFRAMES — injected once
// ════════════════════════════════════════════════════════════════════

function useCSSInjection() {
  useEffect(() => {
    if(document.getElementById('des-vis-styles')) return;
    const style = document.createElement('style');
    style.id = 'des-vis-styles';
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap');
      * { box-sizing: border-box; }
      body { font-family: 'Inter', sans-serif; }
      .mono { font-family: 'JetBrains Mono', monospace; }

      @media (prefers-reduced-motion: no-preference) {
        @keyframes pulse-glow-purple {
          0%,100% { box-shadow: 0 0 0px #6c63ff; }
          50% { box-shadow: 0 0 16px 4px #6c63ff88; }
        }
        @keyframes pulse-glow-teal {
          0%,100% { box-shadow: 0 0 0px #00d4aa; }
          50% { box-shadow: 0 0 16px 4px #00d4aa88; }
        }
        @keyframes pulse-glow-amber {
          0%,100% { box-shadow: 0 0 0px #ffd166; }
          50% { box-shadow: 0 0 16px 4px #ffd16688; }
        }
        @keyframes pulse-glow-coral {
          0%,100% { box-shadow: 0 0 0px #ff6b6b; }
          50% { box-shadow: 0 0 16px 4px #ff6b6b88; }
        }
        @keyframes pulse-glow-lime {
          0%,100% { box-shadow: 0 0 0px #a8ff78; }
          50% { box-shadow: 0 0 16px 4px #a8ff7888; }
        }
        @keyframes pop-in {
          0% { transform: scale(0); opacity:0; }
          70% { transform: scale(1.1); }
          100% { transform: scale(1); opacity:1; }
        }
        @keyframes slide-down {
          0% { transform: translateY(-20px); opacity:0; }
          100% { transform: translateY(0); opacity:1; }
        }
        @keyframes flow-dash {
          0% { stroke-dashoffset: 200; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes wire-flow {
          0% { stroke-dashoffset: 300; }
          100% { stroke-dashoffset: 0; }
        }
        @keyframes bit-flash {
          0%,100% { background-color: transparent; }
          30% { background-color: #6c63ff44; }
        }
        @keyframes bit-flash-teal {
          0%,100% { background-color: transparent; }
          30% { background-color: #00d4aa44; }
        }
        @keyframes bit-flash-coral {
          0%,100% { background-color: transparent; }
          30% { background-color: #ff6b6b55; }
        }
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes badge-pop {
          0% { transform: scale(0) rotate(-10deg); opacity:0; }
          60% { transform: scale(1.2) rotate(2deg); opacity:1; }
          100% { transform: scale(1) rotate(0deg); opacity:1; }
        }
        @keyframes sbox-activate {
          0% { opacity:0.3; transform: scale(0.95); }
          50% { opacity:1; transform: scale(1.05); box-shadow: 0 0 18px #a8ff7899; }
          100% { opacity:1; transform: scale(1); }
        }
        @keyframes char-blink {
          0%,100% { color: #e8eaf0; }
          50% { color: #6c63ff; }
        }
        @keyframes ring-pulse {
          0% { box-shadow: 0 0 0 0 #6c63ff88; }
          100% { box-shadow: 0 0 0 8px transparent; }
        }
        @keyframes split-left {
          0% { transform: translateX(0); }
          100% { transform: translateX(-20px); }
        }
        @keyframes split-right {
          0% { transform: translateX(0); }
          100% { transform: translateX(20px); }
        }
      }

      .animate-pulse-purple { animation: pulse-glow-purple 1.2s ease-in-out infinite; }
      .animate-pulse-teal { animation: pulse-glow-teal 1.2s ease-in-out infinite; }
      .animate-pulse-amber { animation: pulse-glow-amber 1.2s ease-in-out infinite; }
      .animate-pulse-coral { animation: pulse-glow-coral 1.2s ease-in-out infinite; }
      .animate-pulse-lime { animation: pulse-glow-lime 1.2s ease-in-out infinite; }
      .animate-pop-in { animation: pop-in 0.4s ease-out forwards; }
      .animate-slide-down { animation: slide-down 0.3s ease-out forwards; }
      .animate-badge-pop { animation: badge-pop 0.5s cubic-bezier(0.34,1.56,0.64,1) forwards; }
      .animate-sbox { animation: sbox-activate 0.5s ease-out forwards; }
      .animate-spin { animation: spin-slow 1s linear infinite; }
      .animate-ring { animation: ring-pulse 1s ease-out infinite; }
      .bit-changed { animation: bit-flash 0.8s ease; }
      .bit-changed-teal { animation: bit-flash-teal 0.8s ease; }
      .bit-changed-coral { animation: bit-flash-coral 0.8s ease; }
      .wire-active path, .wire-active line {
        stroke-dasharray: 8 4;
        animation: wire-flow 1.5s linear infinite;
      }
      .flow-line {
        stroke-dasharray: 200;
        stroke-dashoffset: 200;
      }
      .flow-line.flowing {
        animation: flow-dash 0.8s ease-out forwards;
      }
      ::-webkit-scrollbar { width: 4px; }
      ::-webkit-scrollbar-track { background: transparent; }
      ::-webkit-scrollbar-thumb { background: rgba(108,99,255,0.4); border-radius:2px; }

      .transition-all-smooth {
        transition: all 0.4s ease;
      }
      .btn-hover:hover {
        filter: brightness(1.15);
        cursor: pointer;
      }
    `;
    document.head.appendChild(style);
    return () => { const el = document.getElementById('des-vis-styles'); if(el) el.remove(); };
  }, []);
}

// ════════════════════════════════════════════════════════════════════
// UTILS for rendering
// ════════════════════════════════════════════════════════════════════

function groupBits(bin, groupSize=4) {
  const groups = [];
  for(let i=0;i<bin.length;i+=groupSize) groups.push(bin.substr(i,groupSize));
  return groups;
}

function BitDisplay({ bits, prevBits='', color='#e8eaf0', highlight=false, groupSize=4, maxWidth=480, label='' }) {
  if(!bits) return null;
  const groups = groupBits(bits, groupSize);
  const prevGroups = prevBits ? groupBits(prevBits, groupSize) : [];
  return (
    <div style={{maxWidth}}>
      {label && <span style={{color:'#8b8fa8',fontSize:'0.7rem',marginBottom:'2px',display:'block'}}>{label}</span>}
      <div className="mono" style={{
        fontSize:'0.65rem', lineHeight:'1.6', wordBreak:'break-all',
        color, display:'flex', flexWrap:'wrap', gap:'2px'
      }}>
        {groups.map((g,i) => {
          const changed = prevGroups[i] && prevGroups[i]!==g;
          return (
            <span key={i} className={changed ? (highlight?'bit-changed-teal':'bit-changed') : ''} style={{
              background: changed ? (highlight ? '#00d4aa22':'#6c63ff22') : 'transparent',
              borderRadius:'2px', padding:'1px 2px', transition:'background 0.4s'
            }}>{g}</span>
          );
        })}
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// HEADER
// ════════════════════════════════════════════════════════════════════

function Header({ mode, setMode, currentRound, animState, snapshots }) {
  return (
    <div style={{
      background:'#1a1d2e', borderBottom:'1px solid rgba(255,255,255,0.08)',
      padding:'12px 20px', display:'flex', alignItems:'center', gap:'16px', flexWrap:'wrap'
    }}>
      <div style={{display:'flex', alignItems:'center', gap:'10px'}}>
        <div style={{
          width:'32px', height:'32px', borderRadius:'8px',
          background:'linear-gradient(135deg,#6c63ff,#00d4aa)',
          display:'flex', alignItems:'center', justifyContent:'center',
          fontSize:'16px'
        }}>🔐</div>
        <div>
          <div style={{color:'#e8eaf0', fontWeight:700, fontSize:'1rem', letterSpacing:'0.02em'}}>
            Feistel DES Visualizer
          </div>
          <div style={{color:'#8b8fa8', fontSize:'0.7rem'}}>16-Round Animated Cipher</div>
        </div>
      </div>

      <div style={{marginLeft:'auto', display:'flex', alignItems:'center', gap:'12px', flexWrap:'wrap'}}>
        {/* Mode toggle */}
        <div style={{
          display:'flex', background:'#0f1117', borderRadius:'8px', padding:'3px', gap:'3px',
          border:'1px solid rgba(255,255,255,0.08)'
        }}>
          {['encrypt','decrypt'].map(m => (
            <button key={m} onClick={()=>setMode(m)} style={{
              padding:'5px 14px', borderRadius:'6px', border:'none', cursor:'pointer',
              background: mode===m ? (m==='encrypt'?'#6c63ff':'#00d4aa') : 'transparent',
              color: mode===m ? '#fff' : '#8b8fa8',
              fontSize:'0.75rem', fontWeight:600, transition:'all 0.3s',
              textTransform:'capitalize'
            }}>{m==='encrypt'?'🔒 Encrypt':'🔓 Decrypt'}</button>
          ))}
        </div>

        {/* Round progress */}
        {animState!==STATES.IDLE && snapshots.length>0 && (
          <div style={{display:'flex', alignItems:'center', gap:'6px'}}>
            <span style={{color:'#8b8fa8', fontSize:'0.7rem'}}>Round</span>
            <span style={{
              color:'#6c63ff', fontWeight:700, fontSize:'0.9rem', minWidth:'40px',
              textAlign:'center'
            }}>{currentRound+1}/16</span>
            <div style={{
              width:'80px', height:'5px', background:'rgba(255,255,255,0.08)',
              borderRadius:'3px', overflow:'hidden'
            }}>
              <div style={{
                height:'100%', borderRadius:'3px',
                width:`${((currentRound+1)/16)*100}%`,
                background:'linear-gradient(90deg,#6c63ff,#00d4aa)',
                transition:'width 0.5s ease'
              }} />
            </div>
          </div>
        )}

        <div style={{
          padding:'4px 10px', borderRadius:'6px', fontSize:'0.7rem',
          background: animState===STATES.IDLE||animState===STATES.COMPLETE ? 'rgba(255,255,255,0.06)' : 'rgba(108,99,255,0.2)',
          color: animState===STATES.IDLE ? '#8b8fa8' : '#6c63ff',
          border: '1px solid rgba(108,99,255,0.3)', fontWeight:500
        }}>{animState}</div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// LEFT PANEL
// ════════════════════════════════════════════════════════════════════

function LeftPanel({
  plaintext, setPlaintext, isHex, setIsHex,
  keyHex, setKeyHex,
  onEncrypt, onDecrypt, isRunning,
  speed, setSpeed, animCtrl, mode,
  ciphertext, snapshots
}) {
  const { animState, currentRound, isPlaying, play, pause, stepForward, stepBack, seekToRound, reset } = animCtrl;
  const [ptError, setPtError] = useState('');
  const [keyError, setKeyError] = useState('');
  const [copied, setCopied] = useState(false);

  const validHex = s => /^[0-9A-Fa-f]*$/.test(s);

  const handlePT = v => {
    setPlaintext(v);
    if(isHex) {
      if(!validHex(v)) setPtError('Invalid hex characters');
      else if(v.length>16) setPtError('Max 16 hex chars (64 bits)');
      else { setPtError(''); }
    } else { setPtError(''); }
  };

  const handleKey = v => {
    setKeyHex(v);
    if(!validHex(v)) setKeyError('Invalid hex characters');
    else setKeyError('');
  };

  const copy = () => {
    if(ciphertext) {
      navigator.clipboard.writeText(ciphertext).then(()=>{setCopied(true);setTimeout(()=>setCopied(false),2000);});
    }
  };

  const ptHex = isHex ? plaintext : asciiToHex(plaintext).slice(0,16).padEnd(16,'0');

  return (
    <div style={{
      background:'#1a1d2e', borderRadius:'12px', padding:'16px',
      display:'flex', flexDirection:'column', gap:'14px',
      border:'1px solid rgba(255,255,255,0.08)', height:'100%'
    }}>
      <div style={{color:'#e8eaf0', fontWeight:600, fontSize:'0.85rem', borderBottom:'1px solid rgba(255,255,255,0.06)', paddingBottom:'8px'}}>
        Input
      </div>

      {/* Plaintext */}
      <div>
        <div style={{display:'flex', justifyContent:'space-between', marginBottom:'5px'}}>
          <label style={{color:'#8b8fa8', fontSize:'0.72rem', fontWeight:500}}>Plaintext</label>
          <button onClick={()=>{setIsHex(!isHex); setPtError('');}} style={{
            background:'transparent', border:'1px solid rgba(255,255,255,0.1)',
            color:'#8b8fa8', borderRadius:'4px', padding:'2px 7px', cursor:'pointer', fontSize:'0.65rem'
          }}>{isHex?'→ ASCII':'→ HEX'}</button>
        </div>
        <input value={plaintext} onChange={e=>handlePT(e.target.value)}
          placeholder={isHex ? '48656c6c6f212121' : 'Hello!!!'}
          style={{
            width:'100%', background:'#0f1117', border:`1px solid ${ptError?'#ff6b6b':'rgba(255,255,255,0.1)'}`,
            borderRadius:'7px', padding:'8px 10px', color:'#e8eaf0',
            fontFamily:'JetBrains Mono', fontSize:'0.75rem', outline:'none',
            transition:'border-color 0.2s'
          }} />
        {ptError && <div style={{color:'#ff6b6b', fontSize:'0.65rem', marginTop:'3px'}}>{ptError}</div>}
        {!isHex && plaintext && (
          <div style={{color:'#8b8fa8', fontSize:'0.62rem', marginTop:'3px', fontFamily:'JetBrains Mono'}}>
            Hex: {ptHex}
          </div>
        )}
      </div>

      {/* Key */}
      <div>
        <div style={{display:'flex', justifyContent:'space-between', marginBottom:'5px'}}>
          <label style={{color:'#8b8fa8', fontSize:'0.72rem', fontWeight:500}}>Key (64-bit)</label>
          <span style={{
            background:'rgba(255,209,102,0.15)', color:'#ffd166',
            borderRadius:'4px', padding:'2px 6px', fontSize:'0.62rem', fontWeight:600
          }}>64 bits</span>
        </div>
        <input value={keyHex} onChange={e=>handleKey(e.target.value.toUpperCase())}
          placeholder="133457799BBCDFF1" maxLength={16}
          style={{
            width:'100%', background:'#0f1117', border:`1px solid ${keyError?'#ff6b6b':'rgba(255,209,102,0.2)'}`,
            borderRadius:'7px', padding:'8px 10px', color:'#ffd166',
            fontFamily:'JetBrains Mono', fontSize:'0.75rem', outline:'none',
            transition:'border-color 0.2s'
          }} />
        {keyError && <div style={{color:'#ff6b6b', fontSize:'0.65rem', marginTop:'3px'}}>{keyError}</div>}
        {keyHex.length<16 && keyHex.length>0 && !keyError && (
          <div style={{color:'#ffd166', fontSize:'0.62rem', marginTop:'3px'}}>Will right-pad with zeros to 16 chars</div>
        )}
      </div>

      {/* Encrypt/Decrypt buttons */}
      <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'8px'}}>
        {[['encrypt','🔒 Encrypt','#6c63ff'],['decrypt','🔓 Decrypt','#00d4aa']].map(([m, label, color]) => (
          <button key={m} onClick={()=>m==='encrypt'?onEncrypt():onDecrypt()}
            disabled={isRunning||!!ptError||!!keyError}
            style={{
              background:`linear-gradient(135deg,${color}cc,${color}88)`,
              border:'none', borderRadius:'8px', padding:'9px',
              color:'#fff', fontWeight:600, fontSize:'0.78rem', cursor:'pointer',
              opacity: isRunning||ptError||keyError?0.5:1,
              transition:'all 0.2s', display:'flex', alignItems:'center', justifyContent:'center', gap:'5px'
            }}>
            {isRunning && mode===m ? <span className="animate-spin" style={{display:'inline-block'}}>⟳</span> : null}
            {label}
          </button>
        ))}
      </div>

      {/* Speed */}
      <div>
        <div style={{color:'#8b8fa8', fontSize:'0.72rem', fontWeight:500, marginBottom:'6px'}}>Speed</div>
        <div style={{display:'flex', gap:'6px'}}>
          {[['slow','🐢'],['normal','▶'],['fast','⚡']].map(([s,icon]) => (
            <button key={s} onClick={()=>setSpeed(s)} style={{
              flex:1, padding:'6px', borderRadius:'7px', border:'none', cursor:'pointer',
              background: speed===s ? 'rgba(108,99,255,0.35)' : 'rgba(255,255,255,0.05)',
              color: speed===s ? '#6c63ff' : '#8b8fa8',
              fontSize:'0.7rem', fontWeight:600, transition:'all 0.2s',
              boxShadow: speed===s ? '0 0 10px rgba(108,99,255,0.4)' : 'none',
              textTransform:'capitalize'
            }}>{icon} {s}</button>
          ))}
        </div>
      </div>

      {/* Playback controls */}
      <div style={{display:'flex', gap:'6px', alignItems:'center'}}>
        {[
          ['◀', stepBack, '#8b8fa8', 'Prev step'],
          [isPlaying?'⏸':'▶', isPlaying?pause:play, '#6c63ff', isPlaying?'Pause':'Play'],
          ['▶', stepForward, '#8b8fa8', 'Next step'],
          ['↺', reset, '#ff6b6b66', 'Reset'],
        ].map(([icon, fn, color, title], i) => (
          <button key={i} onClick={fn} title={title}
            disabled={animState===STATES.IDLE && (icon==='◀'||icon==='▶'||icon==='⏸') && snapshots.length===0}
            style={{
              flex:1, padding:'8px', borderRadius:'7px', cursor:'pointer',
              background:'rgba(255,255,255,0.04)', border:`1px solid ${color}`,
              color, fontSize:'0.85rem', fontWeight:700, transition:'all 0.2s'
            }}>{icon}</button>
        ))}
      </div>

      {/* Round scrubber */}
      {snapshots.length>0 && (
        <div>
          <div style={{color:'#8b8fa8', fontSize:'0.7rem', marginBottom:'6px'}}>Rounds</div>
          <div style={{display:'flex', flexWrap:'wrap', gap:'4px'}}>
            {Array.from({length:16},(_,i) => {
              const done = i < currentRound;
              const active = i === currentRound && animState!==STATES.IDLE;
              const snap = snapshots[i];
              return (
                <button key={i} onClick={()=>seekToRound(i)}
                  title={snap ? `L:${snap.L_in} R:${snap.R_in}` : `Round ${i+1}`}
                  className={active ? 'animate-ring' : ''}
                  style={{
                    width:'26px', height:'26px', borderRadius:'50%', border:'none',
                    cursor:'pointer', fontSize:'0.6rem', fontWeight:700,
                    background: done ? 'linear-gradient(135deg,#6c63ff,#00d4aa)' :
                                active ? '#6c63ff' : 'transparent',
                    color: done||active ? '#fff' : '#8b8fa8',
                    boxShadow: active ? '0 0 10px #6c63ff88' : 'none',
                    border: done||active ? 'none' : '1px solid rgba(255,255,255,0.2)',
                    transition:'all 0.3s'
                  }}>{i+1}</button>
              );
            })}
          </div>
        </div>
      )}

      {/* Output */}
      <div style={{marginTop:'auto'}}>
        <div style={{color:'#8b8fa8', fontSize:'0.72rem', fontWeight:500, marginBottom:'5px'}}>Output (Ciphertext)</div>
        <div style={{
          background:'#0f1117', borderRadius:'7px', padding:'10px 12px',
          border:'1px solid rgba(255,255,255,0.08)', display:'flex', alignItems:'center', gap:'8px'
        }}>
          <span className="mono" style={{
            color: ciphertext ? '#a8ff78' : '#8b8fa8',
            fontSize:'0.75rem', flex:1, wordBreak:'break-all', letterSpacing:'0.05em'
          }}>{ciphertext || '—'}</span>
          {ciphertext && (
            <button onClick={copy} style={{
              background:'transparent', border:'none', cursor:'pointer',
              color: copied ? '#a8ff78' : '#8b8fa8', fontSize:'0.8rem'
            }}>{copied ? '✓' : '📋'}</button>
          )}
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// FEISTEL SVG DIAGRAM (Center)
// ════════════════════════════════════════════════════════════════════

function FeistelDiagram({ snapshot, animState, onFBoxClick, fDetailOpen, mode }) {
  if(!snapshot) return (
    <div style={{
      display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center',
      height:'100%', gap:'16px', color:'#8b8fa8'
    }}>
      <div style={{fontSize:'3rem', opacity:0.3}}>🔐</div>
      <div style={{fontSize:'0.85rem', opacity:0.5}}>Enter plaintext & key, then Encrypt/Decrypt</div>
    </div>
  );

  const {L_in,R_in,L_out,R_out,subkey_hex,round} = snapshot;

  const isExpand = animState===STATES.EXPAND;
  const isXorKey = animState===STATES.XOR_KEY;
  const isFActive = [STATES.EXPAND,STATES.XOR_KEY,STATES.SBOX,STATES.PBOX].includes(animState);
  const isXorMerge = animState===STATES.XOR_MERGE;
  const isSwap = animState===STATES.SWAP;
  const showOutput = [STATES.SWAP,STATES.ROUND_DONE,STATES.FINAL,STATES.COMPLETE].includes(animState);

  const W=360, H=420;
  const Lx=60, Rx=280, topY=40, botY=370;
  const fBoxX=200, fBoxY=170, fBoxW=110, fBoxH=50;
  const xorX=100, xorY=270;

  return (
    <div style={{display:'flex', flexDirection:'column', alignItems:'center', gap:'8px', height:'100%'}}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{overflow:'visible'}}>
        <defs>
          <filter id="glow-purple"><feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <filter id="glow-teal"><feGaussianBlur stdDeviation="3" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <filter id="glow-coral"><feGaussianBlur stdDeviation="4" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
          <marker id="arrow" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M1,1 L7,4 L1,7 Z" fill="rgba(255,255,255,0.3)"/>
          </marker>
          <marker id="arrow-purple" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M1,1 L7,4 L1,7 Z" fill="#6c63ff"/>
          </marker>
          <marker id="arrow-teal" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M1,1 L7,4 L1,7 Z" fill="#00d4aa"/>
          </marker>
          <marker id="arrow-coral" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M1,1 L7,4 L1,7 Z" fill="#ff6b6b"/>
          </marker>
        </defs>

        {/* ── L input box ── */}
        <rect x={Lx-40} y={topY-20} width={80} height={36} rx="8"
          fill="#1a1d2e" stroke="#6c63ff" strokeWidth="1.5"
          filter={animState===STATES.SPLITTING||animState===STATES.ROUND_START?'url(#glow-purple)':undefined}
          style={{transition:'all 0.4s'}} />
        <text x={Lx} y={topY-8} textAnchor="middle" fill="#6c63ff" fontSize="10" fontWeight="700">L{round-1}</text>
        <text x={Lx} y={topY+7} textAnchor="middle" fill="#e8eaf0" fontSize="9" fontFamily="JetBrains Mono">{L_in}</text>

        {/* ── R input box ── */}
        <rect x={Rx-40} y={topY-20} width={80} height={36} rx="8"
          fill="#1a1d2e" stroke="#00d4aa" strokeWidth="1.5"
          filter={animState===STATES.SPLITTING||animState===STATES.ROUND_START?'url(#glow-teal)':undefined}
          style={{transition:'all 0.4s'}} />
        <text x={Rx} y={topY-8} textAnchor="middle" fill="#00d4aa" fontSize="10" fontWeight="700">R{round-1}</text>
        <text x={Rx} y={topY+7} textAnchor="middle" fill="#e8eaf0" fontSize="9" fontFamily="JetBrains Mono">{R_in}</text>

        {/* ── Wire: R down to F-box ── */}
        <line x1={Rx} y1={topY+16} x2={Rx} y2={fBoxY}
          stroke={isFActive?'#00d4aa':'rgba(0,212,170,0.3)'}
          strokeWidth={isFActive?2:1.2} markerEnd={isFActive?"url(#arrow-teal)":undefined}
          className={isExpand||isXorKey?'wire-active':''} style={{transition:'all 0.4s'}} />

        {/* ── F-box ── */}
        <rect x={fBoxX} y={fBoxY} width={fBoxW} height={fBoxH} rx="10"
          fill={isFActive?'rgba(108,99,255,0.25)':'rgba(26,29,46,0.8)'}
          stroke={isFActive?'#6c63ff':'rgba(108,99,255,0.4)'} strokeWidth={isFActive?2:1.2}
          filter={isFActive?'url(#glow-purple)':undefined}
          onClick={onFBoxClick} style={{cursor:'pointer', transition:'all 0.4s'}} />
        <text x={fBoxX+fBoxW/2} y={fBoxY+18} textAnchor="middle" fill="#6c63ff" fontSize="13" fontWeight="700">F</text>
        <text x={fBoxX+fBoxW/2} y={fBoxY+30} textAnchor="middle" fill="#ffd166" fontSize="8" fontFamily="JetBrains Mono">K{round}: {subkey_hex?.slice(0,8)}…</text>
        <text x={fBoxX+fBoxW-8} y={fBoxY+8} textAnchor="middle" fill="#6c63ff" fontSize="9">
          {fDetailOpen?'▲':'▼'}
        </text>

        {/* ── Wire: R (copy) across to F-box ── */}
        <path d={`M${Rx},${fBoxY+fBoxH/2} L${fBoxX+fBoxW},${fBoxY+fBoxH/2}`}
          fill="none" stroke={isExpand?'#00d4aa':'rgba(0,212,170,0.25)'}
          strokeWidth={isExpand?2:1} markerEnd={isExpand?"url(#arrow-teal)":undefined}
          className={isExpand?'wire-active':''} style={{transition:'all 0.4s'}} />

        {/* ── Wire: F-box down to XOR ── */}
        <path d={`M${fBoxX},${fBoxY+fBoxH/2} L${xorX+16},${xorY}`}
          fill="none" stroke={isXorMerge?'#6c63ff':'rgba(108,99,255,0.3)'}
          strokeWidth={isXorMerge?2:1.2} markerEnd={isXorMerge?"url(#arrow-purple)":undefined}
          className={[STATES.PBOX,STATES.XOR_MERGE].includes(animState)?'wire-active':''}
          style={{transition:'all 0.4s'}} />

        {/* ── Wire: L across to XOR ── */}
        <path d={`M${Lx},${topY+16} L${Lx},${xorY} L${xorX-16},${xorY}`}
          fill="none" stroke={isXorMerge?'#6c63ff':'rgba(108,99,255,0.3)'}
          strokeWidth={isXorMerge?2:1.2} markerEnd={isXorMerge?"url(#arrow-purple)":undefined}
          className={isXorMerge?'wire-active':''} style={{transition:'all 0.4s'}} />

        {/* ── XOR Gate ── */}
        <circle cx={xorX} cy={xorY} r={16}
          fill={isXorMerge?'rgba(255,107,107,0.25)':'rgba(26,29,46,0.9)'}
          stroke={isXorMerge?'#ff6b6b':'rgba(255,107,107,0.4)'}
          strokeWidth={isXorMerge?2.5:1.2}
          filter={isXorMerge?'url(#glow-coral)':undefined}
          style={{transition:'all 0.4s'}} />
        <text x={xorX} y={xorY+5} textAnchor="middle" fill={isXorMerge?'#ff6b6b':'#8b8fa8'} fontSize="14" fontWeight="700">⊕</text>

        {/* ── Wire: XOR down to R_out ── */}
        <line x1={xorX} y1={xorY+16} x2={xorX} y2={botY}
          stroke={isXorMerge||isSwap?'#ff6b6b':'rgba(255,107,107,0.25)'}
          strokeWidth={isXorMerge||isSwap?2:1} markerEnd={(isXorMerge||isSwap)?"url(#arrow-coral)":undefined}
          className={isXorMerge||isSwap?'wire-active':''} style={{transition:'all 0.4s'}} />

        {/* ── Swap wire: R_in → L_out ── */}
        <path d={`M${Rx},${topY+16} C${Rx},${topY+120} ${Lx+20},${botY-100} ${Lx},${botY}`}
          fill="none" stroke={isSwap?'#00d4aa':'rgba(0,212,170,0.2)'}
          strokeWidth={isSwap?2:1} markerEnd={isSwap?"url(#arrow-teal)":undefined}
          strokeDasharray={isSwap?"8 4":"none"}
          className={isSwap?'wire-active':''} style={{transition:'all 0.4s'}} />

        {/* ── L output box ── */}
        {showOutput && (
          <>
            <rect x={Lx-40} y={botY} width={80} height={36} rx="8"
              fill="#1a1d2e" stroke="#6c63ff" strokeWidth="1.5"
              filter={isSwap?'url(#glow-purple)':undefined}
              className={isSwap?'animate-pop-in':''} />
            <text x={Lx} y={botY+12} textAnchor="middle" fill="#6c63ff" fontSize="10" fontWeight="700">L{round}</text>
            <text x={Lx} y={botY+27} textAnchor="middle" fill="#e8eaf0" fontSize="9" fontFamily="JetBrains Mono">{L_out}</text>
          </>
        )}

        {/* ── R output box ── */}
        {showOutput && (
          <>
            <rect x={xorX-40} y={botY} width={80} height={36} rx="8"
              fill="#1a1d2e" stroke="#ff6b6b" strokeWidth="1.5"
              filter={isXorMerge||isSwap?'url(#glow-coral)':undefined}
              className={isSwap?'animate-pop-in':''} />
            <text x={xorX} y={botY+12} textAnchor="middle" fill="#ff6b6b" fontSize="10" fontWeight="700">R{round}</text>
            <text x={xorX} y={botY+27} textAnchor="middle" fill="#e8eaf0" fontSize="9" fontFamily="JetBrains Mono">{L_out && R_out ? R_out : '…'}</text>
          </>
        )}

        {/* ── Round Badge ── */}
        <circle cx={W-30} cy={30} r={22}
          fill="rgba(108,99,255,0.15)" stroke="#6c63ff" strokeWidth="1.5"
          className={animState===STATES.ROUND_START?'animate-pulse-purple':''} />
        <text x={W-30} y={26} textAnchor="middle" fill="#8b8fa8" fontSize="7">Round</text>
        <text x={W-30} y={38} textAnchor="middle" fill="#6c63ff" fontSize="12" fontWeight="700">{round}</text>
      </svg>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// F-FUNCTION DETAIL PANEL
// ════════════════════════════════════════════════════════════════════

function FFunctionDetail({ snapshot, animState, activeSbox, open, onToggle, onSeekStep }) {
  if(!snapshot) return null;
  const { expanded, xored_with_key, sbox_out, pbox_out } = snapshot;

  const stages = [
    { key:'expand', label:'Expand 32→48', color:'#00d4aa', state:STATES.EXPAND, bits:expanded, bitsPerLine:12 },
    { key:'xor', label:'XOR w/Key 48b', color:'#ffd166', state:STATES.XOR_KEY, bits:xored_with_key, bitsPerLine:12 },
    { key:'sbox', label:'S-Boxes ×8', color:'#a8ff78', state:STATES.SBOX, bits:sbox_out, bitsPerLine:8 },
    { key:'pbox', label:'P-Box 32b', color:'#6c63ff', state:STATES.PBOX, bits:pbox_out, bitsPerLine:8 },
  ];

  const isActive = s => {
    if(s===STATES.EXPAND) return animState===STATES.EXPAND;
    if(s===STATES.XOR_KEY) return animState===STATES.XOR_KEY;
    if(s===STATES.SBOX) return animState===STATES.SBOX;
    if(s===STATES.PBOX) return animState===STATES.PBOX;
    return false;
  };

  return (
    <div style={{
      background:'#1a1d2e', borderRadius:'12px',
      border:'1px solid rgba(108,99,255,0.25)',
      overflow:'hidden', transition:'all 0.4s ease'
    }}>
      <button onClick={onToggle} style={{
        width:'100%', padding:'12px 16px', background:'transparent', border:'none',
        cursor:'pointer', display:'flex', alignItems:'center', gap:'10px'
      }}>
        <span style={{color:'#6c63ff', fontSize:'0.8rem', fontWeight:700}}>⚙ F-Function Detail</span>
        <div style={{flex:1, height:'1px', background:'rgba(255,255,255,0.06)'}} />
        <span style={{color:'#8b8fa8', fontSize:'0.7rem', transform:open?'rotate(180deg)':'rotate(0)', transition:'transform 0.3s'}}>▼</span>
      </button>

      {open && (
        <div style={{padding:'0 16px 16px', display:'flex', flexDirection:'column', gap:'12px'}}>
          {/* Stage pipeline */}
          <div style={{display:'flex', gap:'8px', flexWrap:'wrap', alignItems:'stretch'}}>
            {stages.map((stage, i) => {
              const active = isActive(stage.state);
              const groups = stage.bits ? groupBits(stage.bits, stage.bitsPerLine) : [];
              return (
                <React.Fragment key={stage.key}>
                  <div onClick={()=>onSeekStep&&onSeekStep(stage.state)}
                    style={{
                      flex:'1', minWidth:'140px', background: active?`${stage.color}15`:'rgba(255,255,255,0.02)',
                      borderRadius:'8px', padding:'10px',
                      border:`1px solid ${active?stage.color:'rgba(255,255,255,0.06)'}`,
                      boxShadow: active ? `0 0 14px ${stage.color}44` : 'none',
                      transition:'all 0.4s', cursor:'pointer'
                    }}>
                    <div style={{color:stage.color, fontWeight:700, fontSize:'0.72rem', marginBottom:'6px'}}>{stage.label}</div>
                    <div className="mono" style={{
                      fontSize:'0.6rem', color:'#e8eaf0',
                      lineHeight:'1.7', wordBreak:'break-all'
                    }}>
                      {groups.map((g,gi) => <span key={gi} style={{display:'block'}}>{g}</span>)}
                    </div>
                  </div>
                  {i<stages.length-1 && (
                    <div style={{display:'flex', alignItems:'center', color:'#8b8fa8', fontSize:'1rem'}}>►</div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* S-Box grid */}
          {(animState===STATES.SBOX||animState===STATES.PBOX) && (
            <div>
              <div style={{color:'#8b8fa8', fontSize:'0.7rem', marginBottom:'6px'}}>S-Box Groups</div>
              <div style={{display:'flex', gap:'5px', flexWrap:'wrap'}}>
                {Array.from({length:8},(_,i) => {
                  const input6 = snapshot.xored_with_key?.substr(i*6,6)||'------';
                  const row = parseInt(input6[0]+(input6[5]||'0'),2);
                  const col = parseInt(input6.substr(1,4),2);
                  const out4 = SBOXES[i][row*16+col].toString(2).padStart(4,'0');
                  const isActiveBox = animState===STATES.SBOX && activeSbox===i;
                  return (
                    <div key={i} className={isActiveBox?'animate-sbox':''}
                      style={{
                        animationDelay:`${i*80}ms`,
                        background: isActiveBox?'rgba(168,255,120,0.15)':'rgba(255,255,255,0.03)',
                        borderRadius:'7px', padding:'7px 9px',
                        border:`1px solid ${isActiveBox?'#a8ff78':'rgba(255,255,255,0.06)'}`,
                        boxShadow: isActiveBox?'0 0 14px #a8ff7866':'none',
                        minWidth:'70px', transition:'all 0.3s'
                      }}>
                      <div style={{color:'#a8ff78', fontSize:'0.62rem', fontWeight:700}}>S{i+1}</div>
                      <div className="mono" style={{fontSize:'0.58rem', color:'#ffd166'}}>{input6}</div>
                      <div style={{fontSize:'0.55rem', color:'#8b8fa8'}}>r={row} c={col}</div>
                      <div className="mono" style={{fontSize:'0.62rem', color:isActiveBox?'#a8ff78':'#e8eaf0', fontWeight:700}}>→{out4}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// RIGHT PANEL — Bit Stream + Step Log
// ════════════════════════════════════════════════════════════════════

function RightPanel({ snapshot, prevSnapshot, animState, stepLog }) {
  const logRef = useRef(null);
  useEffect(() => {
    if(logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [stepLog]);

  const stateLabels = {
    [STATES.IDLE]:'Idle', [STATES.SPLITTING]:'Splitting plaintext',
    [STATES.ROUND_START]:'Round start', [STATES.EXPAND]:'Expanding R → 48 bits',
    [STATES.XOR_KEY]:'XOR with subkey', [STATES.SBOX]:'S-Box substitution',
    [STATES.PBOX]:'P-Box permutation', [STATES.XOR_MERGE]:'XOR merge → new R',
    [STATES.SWAP]:'Swap L↔R', [STATES.ROUND_DONE]:'Round complete',
    [STATES.FINAL]:'Final permutation', [STATES.COMPLETE]:'Encryption complete'
  };

  return (
    <div style={{
      background:'#1a1d2e', borderRadius:'12px', padding:'16px',
      display:'flex', flexDirection:'column', gap:'14px',
      border:'1px solid rgba(255,255,255,0.08)', height:'100%'
    }}>
      <div style={{color:'#e8eaf0', fontWeight:600, fontSize:'0.85rem', borderBottom:'1px solid rgba(255,255,255,0.06)', paddingBottom:'8px'}}>
        Bit Stream
      </div>

      {/* L value */}
      <div style={{background:'rgba(108,99,255,0.08)', borderRadius:'8px', padding:'10px', border:'1px solid rgba(108,99,255,0.2)'}}>
        <div style={{display:'flex', alignItems:'center', gap:'6px', marginBottom:'6px'}}>
          <div style={{width:'8px',height:'8px',borderRadius:'50%',background:'#6c63ff'}} />
          <span style={{color:'#6c63ff', fontSize:'0.72rem', fontWeight:700}}>L{snapshot?.round||0}</span>
          <span className="mono" style={{color:'#8b8fa8', fontSize:'0.65rem', marginLeft:'auto'}}>{snapshot?.L_in||'00000000'}</span>
        </div>
        <BitDisplay
          bits={snapshot?.L_in_bin||'0'.repeat(32)}
          prevBits={prevSnapshot?.L_in_bin}
          color='#e8eaf0' groupSize={4}
        />
      </div>

      {/* R value */}
      <div style={{background:'rgba(0,212,170,0.08)', borderRadius:'8px', padding:'10px', border:'1px solid rgba(0,212,170,0.2)'}}>
        <div style={{display:'flex', alignItems:'center', gap:'6px', marginBottom:'6px'}}>
          <div style={{width:'8px',height:'8px',borderRadius:'50%',background:'#00d4aa'}} />
          <span style={{color:'#00d4aa', fontSize:'0.72rem', fontWeight:700}}>R{snapshot?.round||0}</span>
          <span className="mono" style={{color:'#8b8fa8', fontSize:'0.65rem', marginLeft:'auto'}}>{snapshot?.R_in||'00000000'}</span>
        </div>
        <BitDisplay
          bits={snapshot?.R_in_bin||'0'.repeat(32)}
          prevBits={prevSnapshot?.R_in_bin}
          color='#e8eaf0' highlight groupSize={4}
        />
      </div>

      {/* Subkey display */}
      {snapshot && (
        <div style={{background:'rgba(255,209,102,0.08)', borderRadius:'8px', padding:'10px', border:'1px solid rgba(255,209,102,0.2)'}}>
          <div style={{display:'flex', alignItems:'center', gap:'6px', marginBottom:'4px'}}>
            <span style={{color:'#ffd166', fontSize:'0.72rem', fontWeight:700}}>K{snapshot.round} subkey</span>
          </div>
          <div className="mono" style={{fontSize:'0.6rem', color:'#ffd166', wordBreak:'break-all', lineHeight:'1.7'}}>
            {groupBits(snapshot.subkey||'', 6).map((g,i)=><span key={i} style={{marginRight:'3px'}}>{g}</span>)}
          </div>
        </div>
      )}

      {/* Step log */}
      <div style={{flex:1, display:'flex', flexDirection:'column', minHeight:0}}>
        <div style={{color:'#8b8fa8', fontSize:'0.7rem', marginBottom:'6px', fontWeight:500}}>Step Log</div>
        <div ref={logRef} style={{
          flex:1, overflowY:'auto', display:'flex', flexDirection:'column', gap:'3px',
          maxHeight:'200px'
        }}>
          {stepLog.length===0 && (
            <div style={{color:'rgba(139,143,168,0.4)', fontSize:'0.68rem', textAlign:'center', marginTop:'20px'}}>
              No steps yet
            </div>
          )}
          {stepLog.map((entry, i) => {
            const isLast = i===stepLog.length-1;
            return (
              <div key={i} style={{
                padding:'5px 8px', borderRadius:'6px',
                background: isLast ? 'rgba(108,99,255,0.15)' : 'rgba(255,255,255,0.02)',
                border: isLast ? '1px solid rgba(108,99,255,0.3)' : '1px solid transparent',
                opacity: isLast ? 1 : 0.6, transition:'all 0.3s'
              }}>
                <div style={{display:'flex', gap:'6px', alignItems:'center'}}>
                  <span style={{
                    background:'rgba(108,99,255,0.3)', borderRadius:'3px',
                    padding:'1px 5px', fontSize:'0.6rem', color:'#6c63ff', fontWeight:700
                  }}>R{entry.round}</span>
                  <span style={{color:'#e8eaf0', fontSize:'0.65rem', fontWeight:500}}>{entry.step}</span>
                </div>
                {entry.detail && (
                  <div style={{color:'#8b8fa8', fontSize:'0.6rem', marginTop:'2px'}}>{entry.detail}</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// CENTER PANEL wrapper
// ════════════════════════════════════════════════════════════════════

function CenterPanel({ snapshot, animState, activeSbox, onFBoxClick, fDetailOpen, onToggleFDetail, onSeekStep, mode }) {
  return (
    <div style={{
      background:'#1a1d2e', borderRadius:'12px',
      border:'1px solid rgba(255,255,255,0.08)',
      display:'flex', flexDirection:'column', gap:'0', overflow:'hidden', height:'100%'
    }}>
      <div style={{padding:'12px 16px', borderBottom:'1px solid rgba(255,255,255,0.06)'}}>
        <span style={{color:'#e8eaf0', fontWeight:600, fontSize:'0.85rem'}}>Feistel Structure</span>
      </div>
      <div style={{flex:1, padding:'12px', display:'flex', flexDirection:'column', gap:'8px', overflowY:'auto'}}>
        <FeistelDiagram
          snapshot={snapshot} animState={animState}
          onFBoxClick={onFBoxClick} fDetailOpen={fDetailOpen} mode={mode}
        />
      </div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// COMPLETION TOAST
// ════════════════════════════════════════════════════════════════════

function Toast({ visible, ciphertext }) {
  if(!visible) return null;
  return (
    <div className="animate-slide-down" style={{
      position:'fixed', top:'20px', right:'20px', zIndex:9999,
      background:'linear-gradient(135deg,rgba(168,255,120,0.2),rgba(0,212,170,0.2))',
      border:'1px solid #a8ff78', borderRadius:'12px', padding:'14px 20px',
      boxShadow:'0 8px 30px rgba(168,255,120,0.3)', maxWidth:'320px'
    }}>
      <div style={{color:'#a8ff78', fontWeight:700, fontSize:'0.85rem', marginBottom:'5px'}}>✓ Encryption Complete!</div>
      <div className="mono" style={{color:'#e8eaf0', fontSize:'0.72rem', wordBreak:'break-all'}}>{ciphertext}</div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════
// MAIN APP
// ════════════════════════════════════════════════════════════════════

function App() {
  useCSSInjection();

  // Input state
  const [plaintext, setPlaintext] = useState('Hello!!!');
  const [isHex, setIsHex] = useState(false);
  const [keyHex, setKeyHex] = useState('133457799BBCDFF1');
  const [mode, setMode] = useState('encrypt');
  const [snapshots, setSnapshots] = useState([]);
  const [ciphertext, setCiphertext] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [speed, setSpeed] = useState('normal');
  const [fDetailOpen, setFDetailOpen] = useState(false);
  const [stepLog, setStepLog] = useState([]);
  const [showToast, setShowToast] = useState(false);

  const animCtrl = useAnimationController(snapshots, speed);
  const { animState, currentRound, activeSbox, snapshot, isPlaying, seekToRound } = animCtrl;

  const prevSnapshot = useMemo(() => {
    if(!snapshots||currentRound<=0) return null;
    return snapshots[currentRound-1];
  }, [snapshots, currentRound]);

  // Build step log as animation progresses
  useEffect(() => {
    if(animState===STATES.IDLE) { setStepLog([]); return; }
    if(!snapshot) return;
    const stepNames = {
      [STATES.SPLITTING]: ['Splitting','64-bit block split into L₀ and R₀'],
      [STATES.ROUND_START]: ['Round start',`Subkey K${snapshot.round} loaded`],
      [STATES.EXPAND]: ['Expand','R expanded 32→48 bits via E-table'],
      [STATES.XOR_KEY]: ['XOR Key',`48-bit XOR with K${snapshot.round}`],
      [STATES.SBOX]: ['S-Box',`6-bit groups → 4-bit via S-boxes (active: S${activeSbox+1})`],
      [STATES.PBOX]: ['P-Box','32-bit P-box permutation applied'],
      [STATES.XOR_MERGE]: ['XOR Merge','F(R)⊕L → new R computed'],
      [STATES.SWAP]: ['Swap','Old R → new L, new R settled'],
      [STATES.ROUND_DONE]: ['Round Done',`Round ${snapshot.round} complete`],
      [STATES.FINAL]: ['Final','FP applied, ciphertext assembled'],
      [STATES.COMPLETE]: ['Complete','All 16 rounds finished'],
    };
    if(stepNames[animState]) {
      const [step, detail] = stepNames[animState];
      setStepLog(prev => {
        const last = prev[prev.length-1];
        if(last&&last.step===step&&last.round===snapshot.round&&animState!==STATES.SBOX) return prev;
        return [...prev, {round:snapshot.round, step, detail}];
      });
    }
  }, [animState, snapshot?.round, activeSbox]);

  // Show toast on complete
  useEffect(() => {
    if(animState===STATES.COMPLETE) {
      setShowToast(true);
      setTimeout(()=>setShowToast(false), 3500);
    }
  }, [animState]);

  // Auto-expand F-detail when relevant
  useEffect(() => {
    if([STATES.EXPAND,STATES.XOR_KEY,STATES.SBOX,STATES.PBOX].includes(animState)) {
      setFDetailOpen(true);
    }
  }, [animState]);

  const getPlainHex = () => {
    let raw = isHex ? plaintext : asciiToHex(plaintext);
    raw = raw.replace(/[^0-9A-Fa-f]/g,'');
    return raw.padEnd(16,'0').slice(0,16).toUpperCase();
  };

  const getKeyPadded = () => keyHex.toUpperCase().padEnd(16,'0').slice(0,16);

  const runEncrypt = useCallback(() => {
    setIsRunning(true);
    setStepLog([]);
    setCiphertext('');
    try {
      const ph = getPlainHex();
      const kh = getKeyPadded();
      const { snapshots: snaps, cipherHex } = encryptBlock(ph, kh, mode==='decrypt');
      setSnapshots(snaps);
      setCiphertext(cipherHex);
      animCtrl.reset();
      setTimeout(() => {
        animCtrl.play();
        setFDetailOpen(false);
      }, 100);
    } catch(e) {
      console.error(e);
    } finally {
      setIsRunning(false);
    }
  }, [plaintext, isHex, keyHex, mode]);

  const onSeekStep = useCallback((state) => {
    // Just a hint — animation will handle
  }, []);

  const onFBoxClick = useCallback(() => {
    setFDetailOpen(o=>!o);
  }, []);

  return (
    <div style={{
      minHeight:'100vh', background:'#0f1117', color:'#e8eaf0',
      display:'flex', flexDirection:'column', fontFamily:'Inter, sans-serif'
    }}>
      <Header
        mode={mode} setMode={setMode}
        currentRound={currentRound}
        animState={animState}
        snapshots={snapshots}
      />

      <div style={{
        flex:1, padding:'16px',
        display:'grid',
        gridTemplateColumns:'clamp(240px,22%,300px) 1fr clamp(220px,25%,320px)',
        gridTemplateRows:'1fr auto',
        gap:'14px',
        maxWidth:'1600px', margin:'0 auto', width:'100%',
        minHeight:0
      }}>
        {/* Left panel */}
        <div style={{gridRow:'1/3', minHeight:0}}>
          <LeftPanel
            plaintext={plaintext} setPlaintext={setPlaintext}
            isHex={isHex} setIsHex={setIsHex}
            keyHex={keyHex} setKeyHex={setKeyHex}
            onEncrypt={runEncrypt} onDecrypt={runEncrypt}
            isRunning={isRunning}
            speed={speed} setSpeed={setSpeed}
            animCtrl={animCtrl} mode={mode}
            ciphertext={ciphertext}
            snapshots={snapshots}
          />
        </div>

        {/* Center panel */}
        <div style={{minHeight:0, height:'480px'}}>
          <CenterPanel
            snapshot={snapshot} animState={animState} activeSbox={activeSbox}
            onFBoxClick={onFBoxClick} fDetailOpen={fDetailOpen}
            onToggleFDetail={()=>setFDetailOpen(o=>!o)}
            onSeekStep={onSeekStep} mode={mode}
          />
        </div>

        {/* Right panel */}
        <div style={{minHeight:0, height:'480px'}}>
          <RightPanel
            snapshot={snapshot} prevSnapshot={prevSnapshot}
            animState={animState} stepLog={stepLog}
          />
        </div>

        {/* F-Function detail — spans center+right */}
        <div style={{gridColumn:'2/4'}}>
          <FFunctionDetail
            snapshot={snapshot} animState={animState} activeSbox={activeSbox}
            open={fDetailOpen} onToggle={()=>setFDetailOpen(o=>!o)}
            onSeekStep={onSeekStep}
          />
        </div>
      </div>

      <Toast visible={showToast} ciphertext={ciphertext} />
    </div>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
