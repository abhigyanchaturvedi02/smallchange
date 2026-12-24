import { useMemo, useRef, useState } from "react";
import { Pic } from "../art";
import { rupees, short } from "../logic/money";
import { begin, market, months, mood } from "../logic/nothing";
import { newSeed, seeded } from "../logic/random";
import { End, useFrames } from "../ui";

export function Nothing() {
  const [seed, setSeed] = useState(newSeed);
  const values = useMemo(() => market(seeded(seed)), [seed]);
  const [month, setMonth] = useState(-1);
  const [sold, setSold] = useState<number | null>(null);
  const clock = useRef(0);
  const running = month >= 0 && month < months;
  const speed = sold === null ? 4 : 24;
  useFrames(running, (seconds) => {
    clock.current = Math.min(months, clock.current + seconds * speed);
    setMonth(Math.floor(clock.current));
  });
  const at = Math.max(0, month);
  const feel = mood(values, at);
  const final = values[months]!;
  const cash = sold === null ? null : values[sold]! * 1.06 ** ((months - sold) / 12);
  const top = Math.max(...values.slice(0, at + 1), begin * 1.5);
  const x = (m: number) => (m / months) * 600;
  const y = (v: number) => 235 - (v / top) * 215;
  const line = values.slice(0, at + 1).map((v, m) => `${m ? "L" : "M"}${x(m).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const again = () => {
    setSeed(newSeed());
    setSold(null);
    clock.current = 0;
    setMonth(0);
  };
  if (month < 0)
    return (
      <div className="stack">
        <div className="intro"><Pic name="button" /></div>
        <p className="big">You've put {rupees(begin)} into shares. Twenty years pass in one minute.</p>
        <p>All you have to do is nothing.</p>
        <button type="button" className="main" onClick={() => setMonth(0)}>Start</button>
      </div>
    );
  if (month >= months) {
    const kept = sold === null;
    const won = kept ? final : cash!;
    return (
      <End
        slug="nothing"
        score={kept ? final : -1}
        text={kept ? short(final) : "sold early"}
        title={kept ? "You did nothing. Well done." : `You sold in year ${Math.floor(sold! / 12) + 1}.`}
        share={kept ? `I did nothing for 20 years and turned ₹1 lakh into ${short(final)}.` : `I lasted ${Math.floor(sold! / 12)} years before I pressed the button. Can you do nothing for longer?`}
        again={again}
      >
        <Market line={line} y={y(begin)} sold={sold === null ? null : { x: x(sold), y: y(values[sold]!) }} fear={0} />
        <p>{kept ? `${rupees(begin)} became ${short(final)}, through every one of those headlines.` : `You took ${short(values[sold!]!)} and put it in the bank at 6%, so you ended with ${short(won)}. Holding on would have given you ${short(final)}.`}{!kept && won > final && " This time you were right to sell. It happens, but nobody can tell you when."}</p>
        <p className="quiet">The market is invented. Real ones fall too, and sometimes take years to recover.</p>
      </End>
    );
  }
  return (
    <div className="stack">
      <div className="ticker" data-fear={sold === null ? feel.fear : 0}><strong>{sold === null ? feel.headline : "You're out. Let's see what happens."}</strong><span>Year {Math.floor(at / 12) + 1} of 20</span></div>
      <Market line={line} y={y(begin)} sold={sold === null ? null : { x: x(sold), y: y(values[sold]!) }} fear={sold === null ? feel.fear : 0} />
      <p className="big" aria-live="off">{short(values[at]!)}</p>
      <button type="button" className="panic" data-fear={feel.fear} disabled={sold !== null} onClick={() => setSold(at)}>{sold === null ? feel.button : "Sold"}</button>
    </div>
  );
}
function Market({ line, y, sold, fear }: { line: string; y: number; sold: { x: number; y: number } | null; fear: number }) {
  return (
    <svg className="chart" viewBox="0 0 600 240" role="img" aria-label="The value of your shares so far" data-fear={fear}>
      <path className="faint" d={`M0 ${y}H600`} />
      <path className="ink" d={line} />
      {sold && <circle cx={sold.x} cy={sold.y} r="8" />}
    </svg>
  );
}
