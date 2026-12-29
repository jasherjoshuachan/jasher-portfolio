import "./doors.css";
import type { CSSProperties } from "react";
import { doors, type Attack } from "@/lib/bulig";

type State = "passed" | "warned" | "stopped" | "held" | "idle";

function stateOf(attack: Attack, i: number): State {
  if (i === attack.stop) return attack.warned ? "held" : "stopped";
  if (attack.warned?.includes(i)) return "warned";
  if (attack.overFrom !== undefined ? i <= attack.overFrom : i < attack.stop) return "passed";
  return "idle";
}

/** How long the thread takes: about 2.5 s for the whole line, less when it is caught early. */
const seconds = (attack: Attack) => 0.7 + attack.stop * 0.26;

/** When the thread reaches a door, so the door can answer it. */
function reach(attack: Attack, i: number) {
  const share = i === attack.stop ? 1 : attack.overFrom !== undefined ? 0.06 + i * 0.14 : (i + 0.6) / (attack.stop + 0.8);
  return { "--at": `${(share * seconds(attack)).toFixed(2)}s` } as CSSProperties;
}

function Lock() {
  return (
    <g className="lock">
      <path d="M-6 -2v-5a6 6 0 0 1 12 0v5" fill="none" stroke="currentColor" strokeWidth="3" />
      <rect x="-10" y="-2" width="20" height="16" rx="3" fill="currentColor" />
    </g>
  );
}

function Person() {
  return (
    <g className="person">
      <circle cx="0" cy="-66" r="10" />
      <path d="M-15 0v-34a15 15 0 0 1 30 0V0z" />
    </g>
  );
}

function Ball({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <g className="ball">
        <circle r={r} className="ball-body" />
        <g className="ball-strands" transform={`scale(${r / 18})`}>
          <path d="M-16 -7C-6 -13 8 -11 16 -4M-18 1C-7 -6 9 -4 17 5M-15 9C-7 2 6 4 13 12" />
          <path d="M-5 -17C2 -9 3 6 -3 17M4 -17C11 -8 11 6 6 16" />
        </g>
      </g>
    </g>
  );
}

/** A twisted rope along a path. The mask uncovers it from the start, which is what makes it look pulled through. */
function Rope({ id, d, width, box }: { id: string; d: string; width: number; box: readonly [number, number] }) {
  return (
    <>
      <mask id={id} maskUnits="userSpaceOnUse" x="-20" y="-20" width={box[0] + 40} height={box[1] + 40}>
        <path d={d} pathLength={1} className="pull" strokeWidth={width + 6} />
      </mask>
      <g mask={`url(#${id})`} fill="none" strokeLinecap="round">
        <path d={d} className="rope" strokeWidth={width} />
        <path d={d} className="rope-twist" strokeWidth={width * 0.62} />
      </g>
    </>
  );
}

/* The wide drawing: doors standing one behind the other, seen from the side. */
const W = 1040;
const H = 336;
const FLOOR = 228;
const TALL = 144;
const HAND = 164;
const cx = (i: number) => 86 + i * 124;

function widePath(attack: Attack) {
  const end = `${cx(attack.stop) - 46} ${FLOOR + 8}`;
  let d = `M-14 206C18 226 ${cx(0) - 46} ${HAND} ${cx(0)} ${HAND}`;
  const last = attack.overFrom ?? attack.stop - 1;
  for (let i = 0; i < last; i++) {
    const [a, b] = [cx(i), cx(i + 1)];
    const mid = (a + b) / 2 + 4;
    const low = HAND + [30, 44, 22][i % 3];
    d += `C${a + 26} ${HAND} ${mid - 32} ${low} ${mid} ${low}`;
    // A slack loop here and there: it's a loose thread, not a wire.
    if (i % 3 === 1) d += `c32 0 28 -46 0 -46s-32 46 0 46`;
    d += `C${mid + 32} ${low} ${b - 26} ${HAND} ${b} ${HAND}`;
  }
  const a = cx(last);
  if (attack.overFrom !== undefined) return `${d}C${a + 62} ${HAND} ${a + 44} 34 ${a + 190} 28S${cx(5)} 14 ${cx(6) + 24} 50S${cx(7) - 82} 222 ${end}`;
  return `${d}C${a + 36} ${HAND} ${cx(attack.stop) - 96} ${FLOOR + 10} ${end}`;
}

function Wide({ attack, id, still }: { attack: Attack; id: string; still: boolean }) {
  return (
    <svg viewBox={still ? `0 52 ${W} 262` : `0 0 ${W} ${H}`} className="block h-auto w-full" aria-hidden>
      <path d={`M0 ${FLOOR + 22}H${W}`} className="floor" />
      {doors.map((door, i) => {
        const x = cx(i);
        const [near, far] = [FLOOR + 13, FLOOR - 13];
        return (
          <g key={i} className={`door is-${stateOf(attack, i)} ${door.person ? "by-person" : ""}`} style={reach(attack, i)}>
            <path d={`M${x + 23} ${far}v${-TALL}l36 5v${TALL}z`} className="leaf" />
            <path d={`M${x - 23} ${near}V${near - TALL}L${x + 23} ${far - TALL}V${far}z`} className="panel" />
            <path d={`M${x - 23} ${near - TALL}L${x + 23} ${far - TALL}V${far}`} className="frame" />
            <g transform={`matrix(1 -.56 0 1 ${x} ${HAND - 14})`}><Lock /></g>
          </g>
        );
      })}
      <Rope id={id} d={widePath(attack)} width={8} box={[W, H]} />
      {doors.map((door, i) => {
        const state = stateOf(attack, i);
        return (
          <g key={i} className={`door is-${state} ${door.person ? "by-person" : ""}`} style={reach(attack, i)}>
            <path d={`M${cx(i) - 23} ${FLOOR + 13}v${-TALL}`} className="frame" />
            {door.person && <g transform={`translate(${cx(i) + 16} ${FLOOR + 30})`}><Person /></g>}
            <text x={cx(i)} y={FLOOR + 54} className="name">
              {door.name.map((line, n) => <tspan key={line} x={cx(i)} dy={n ? "1.15em" : 0}>{line}</tspan>)}
            </text>
            <text x={cx(i)} y={FLOOR + 54 + 18 * 2 + 2} className="note">{attack.notes[i]}</text>
          </g>
        );
      })}
      <g style={reach(attack, attack.stop)}><Ball x={cx(attack.stop) - 46} y={FLOOR + 8} r={18} /></g>
    </svg>
  );
}

/* The phone drawing: the same doors laid flat, with the thread dropping through them. */
const STEP = 62;
const TW = 128;
const MID = 66;
const cy = (i: number) => 32 + i * STEP;

function tallPath(attack: Attack) {
  const end = `${MID} ${cy(attack.stop) - 12}`;
  let d = `M${MID - 34} -12C${MID - 30} 12 ${MID} 8 ${MID} ${cy(0)}`;
  const last = attack.overFrom ?? attack.stop - 1;
  for (let i = 0; i < last; i++) {
    const side = i % 2 ? -1 : 1;
    const x = MID + side * 15;
    const mid = cy(i) + STEP / 2;
    d += `C${MID} ${cy(i) + 16} ${x} ${mid - 16} ${x} ${mid}S${MID} ${cy(i + 1) - 16} ${MID} ${cy(i + 1)}`;
  }
  const y = cy(last);
  if (attack.overFrom !== undefined) return `${d}C${MID} ${y + 40} 118 ${y + 14} 118 ${y + 70}S124 ${cy(6) - 60} 118 ${cy(6)}S${MID + 6} ${cy(7) - 44} ${end}`;
  return `${d}C${MID} ${y + 20} ${MID + 24} ${cy(attack.stop) - 40} ${end}`;
}

function Tall({ attack, id }: { attack: Attack; id: string }) {
  const height = doors.length * STEP;
  return (
    <div className="grid grid-cols-[128px_1fr] gap-x-4">
      <svg viewBox={`0 0 ${TW} ${height}`} width={TW} height={height} className="tall block" aria-hidden>
        {doors.map((door, i) => (
          <g key={i} className={`door is-${stateOf(attack, i)} ${door.person ? "by-person" : ""}`} style={reach(attack, i)}>
            <path d={`M${MID - 38} ${cy(i) + 10}L${MID - 22} ${cy(i) - 10}H${MID + 38}L${MID + 22} ${cy(i) + 10}z`} className="panel" />
            <path d={`M${MID - 38} ${cy(i) + 10}L${MID - 22} ${cy(i) - 10}H${MID + 38}L${MID + 22} ${cy(i) + 10}`} className="frame" />
          </g>
        ))}
        <Rope id={id} d={tallPath(attack)} width={7} box={[TW, height]} />
        {doors.map((door, i) => (
          <g key={i} className={`door is-${stateOf(attack, i)} ${door.person ? "by-person" : ""}`} style={reach(attack, i)}>
            <path d={`M${MID - 38} ${cy(i) + 10}H${MID + 22}`} className="frame" />
            {door.person && <g transform={`translate(13 ${cy(i) + 15}) scale(.56)`}><Person /></g>}
          </g>
        ))}
        <g style={reach(attack, attack.stop)}><Ball x={MID} y={cy(attack.stop) - 11} r={13} /></g>
      </svg>
      <ol>
        {doors.map((door, i) => (
          <li key={i} className={`door is-${stateOf(attack, i)} flex flex-col justify-center text-sm leading-tight`} style={{ height: STEP }}>
            <span className="name">{door.name.join(" ")}</span>
            {attack.notes[i] && <span className="note mt-0.5">{attack.notes[i]}</span>}
          </li>
        ))}
      </ol>
    </div>
  );
}

/** One attack drawn as a red thread. `still` is the finished drawing with no motion. */
export default function Doors({ attack, still = false, id = attack.id }: { attack: Attack; still?: boolean; id?: string }) {
  return (
    <div role="img" aria-label={attack.drawing} className={`doors ${still ? "is-still" : "plays"}`} style={{ "--pull": `${seconds(attack).toFixed(2)}s` } as CSSProperties}>
      <div className="wide"><Wide attack={attack} id={`${id}-wide`} still={still} /></div>
      <div className="narrow"><Tall attack={attack} id={`${id}-tall`} /></div>
    </div>
  );
}
