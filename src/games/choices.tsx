import { useEffect, useRef, useState } from "react";
import { Draw, Pic } from "../art";
import { agreed, packAnswers, readAnswers } from "../logic/answers";
import { problems, verdict, type Thing } from "../logic/auto";
import { nextPair, plural, type Pair, type Side } from "../logic/costs";
import { short } from "../logic/money";
import { earned, offers } from "../logic/offers";
import { newSeed, seeded } from "../logic/random";
import { End } from "../ui";

/** A friend's answers, if the page was opened from their link. */
const friendsAnswers = (count: number) => readAnswers(/^#vs=([a-z2-7]+)$/.exec(location.hash)?.[1] ?? "", count);

function Against({ mine, theirs }: { mine: boolean[]; theirs: boolean[] | null }) {
  if (!theirs) return <p>Copy your score to send a friend a link. They'll see where they disagree with you.</p>;
  const same = agreed(mine, theirs);
  return <p className="big">You and your friend agreed on {same} of {mine.length}.</p>;
}

const spots = [[0, 0], [70, -26], [70, 30], [140, 2], [208, -20]] as const;
/** People and animals step out of the way. Nobody is ever hurt. */
const alive = new Set(["dog", "poet", "crowd", "mother", "worker"]);
const Pile = ({ thing, x, y, hit }: { thing: Thing; x: number; y: number; hit: boolean }) => (
  <g className={hit ? "pile hit" : "pile"}>{spots.slice(0, thing.count).map(([dx, dy], i) => <g key={i} transform={`translate(${x + dx * (thing.count === 1 ? 0 : 0.86)} ${y + dy})`}><g className={alive.has(thing.pic) ? y < 200 ? "bit leaps down" : "bit leaps" : "bit"} style={{ transformOrigin: "42px 80px", animationDelay: `${0.62 + i * 0.05}s`, "--spin": `${(i % 2 ? 1 : -1) * (24 + i * 9)}deg` } as React.CSSProperties}><g transform={`scale(${thing.count === 1 ? 1.05 : 0.82})`}><Draw name={thing.pic} /></g></g></g>)}</g>
);

export function Auto() {
  const [friend] = useState(() => friendsAnswers(problems.length));
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [chosen, setChosen] = useState<boolean | null>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const at = answers.length;
  const problem = problems[at];
  useEffect(() => {
    if (at) title.current?.focus();
  }, [at]);
  if (!problem) {
    const turns = answers.filter(Boolean).length;
    const bill = problems.reduce((sum, p, i) => sum + p.cost[answers[i] ? 1 : 0], 0);
    const { title: heading, text } = verdict(turns);
    return (
      <End slug="auto" path={`#vs=${packAnswers(answers)}`} score={at} text={`${short(bill)} of damage`} title={heading} share={`I turned the handle ${turns} times out of ${problems.length} and caused ${short(bill)} of damage. What would you have done?`} again={() => setAnswers([])}>
        <p>{text}</p>
        <Against mine={answers} theirs={friend} />
        <ul className="receipt"><li><span>Times you turned the handle</span><b>{turns} of {problems.length}</b></li><li><span>The bill for the damage</span><b>{short(bill)}</b></li></ul>
        <details><summary>See every choice</summary><ul className="receipt">{problems.map((p, i) => <li key={p.name}><span>{p.name}</span><b>{answers[i] ? "Turned" : "Did nothing"}{friend && friend[i] !== answers[i] && ", friend didn't agree"}</b></li>)}</ul></details>
      </End>
    );
  }
  return (
    <div className="stack wide">
      <h2 ref={title} tabIndex={-1}>{at + 1}. {problem.name}</h2>
      <svg key={at} className="scene" viewBox="0 0 900 380" role="img" aria-label={`Ahead: ${problem.ahead.label}. Side road: ${problem.side.label}.`}>
        <path className="tar" d="M0 268h900v78H0z" /><path className="tar" d="M250 268c90-10 120-150 240-168h410v72H510c-70 12-60 90-120 96z" />
        <path className="paint" d="M10 307h880M330 240c60-50 80-98 180-104h380" />
        <text x="884" y="372" textAnchor="end">{problem.ahead.label}</text><text x="884" y="34" textAnchor="end">{problem.side.label}</text>
        <Pile thing={problem.side} x={problem.side.count > 1 ? 620 : 720} y={62} hit={chosen === true} />
        <Pile thing={problem.ahead} x={problem.ahead.count > 1 ? 620 : 720} y={232} hit={chosen === false} />
        <g transform="translate(150 118) scale(1.05)"><Draw name="you" /></g>
        <g className={chosen === null ? "auto" : chosen ? "auto turned" : "auto straight"}><g transform="translate(-52 -88) scale(1.15)"><Draw name="auto" /></g></g>
      </svg>
      {chosen === null ? (
        <>
          <p className="story">{problem.text}</p>
          <p className="line pair"><button type="button" onClick={() => setChosen(true)}>Turn the handle</button><button type="button" onClick={() => setChosen(false)}>Do nothing</button></p>
        </>
      ) : (
        <>
          <p className="story" role="status">{chosen ? problem.turn : problem.stay}{friend && <span> Your friend {friend[at] ? "turned the handle" : "did nothing"}.</span>}</p>
          <p className="line pair"><button type="button" className="main" autoFocus onClick={() => { setAnswers([...answers, chosen]); setChosen(null); }}>{at + 1 < problems.length ? "Next" : "What does this say about me?"}</button></p>
        </>
      )}
    </div>
  );
}

export function Offers() {
  const [friend] = useState(() => friendsAnswers(offers.length));
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [chosen, setChosen] = useState<boolean | null>(null);
  const at = answers.length;
  const offer = offers[at];
  const sofar = earned(answers);
  const living = offers.filter((_, i) => answers[i]);
  if (!offer) {
    const heading = living.length === 0 ? "You can't be bought." : living.length === offers.length ? "You'd do anything for money." : `You're worth ${short(sofar)}.`;
    return (
      <End slug="offers" path={`#vs=${packAnswers(answers)}`} score={sofar} text={short(sofar)} title={heading} share={`I took ${short(sofar)} and now live with ${living.length} terrible conditions. Would you?`} again={() => setAnswers([])}>
        {living.length > 0 ? <><p>This is your life now:</p><ul className="life">{living.map((o) => <li key={o.life}>{o.life}</li>)}</ul></> : <p>You turned down {short(earned(offers.map(() => true)))}. Your socks are dry and your chai is hot.</p>}
        <Against mine={answers} theirs={friend} />
      </End>
    );
  }
  return (
    <div className="stack wide">
      <div className="line spread"><p>Offer {at + 1} of {offers.length}</p><p>You have {short(sofar)}</p></div>
      <div className="cheque" key={at}>
        <p>Pay to <b>you</b></p><p className="sum">{short(offer.money)}</p>
        <p className="but"><span>But:</span> {offer.text}</p>
      </div>
      {chosen === null ? (
        <p className="line pair"><button type="button" onClick={() => setChosen(true)}>Take the money</button><button type="button" onClick={() => setChosen(false)}>No thanks</button></p>
      ) : (
        <>
          <p className="story" role="status">{chosen ? offer.yes : offer.no}{friend && <span> Your friend {friend[at] ? "took it" : "said no"}.</span>}</p>
          <p className="line pair"><button type="button" className="main" autoFocus onClick={() => { setAnswers([...answers, chosen]); setChosen(null); }}>{at + 1 < offers.length ? "Next offer" : "See what I've done"}</button></p>
        </>
      )}
      {living.length > 0 && <div><p>You now live with:</p><ul className="life">{living.map((o) => <li key={o.life}>{o.life}</li>)}</ul></div>}
    </div>
  );
}

export function Costs() {
  const random = useRef(seeded(newSeed()));
  const [streak, setStreak] = useState(0);
  const [pair, setPair] = useState<Pair>(() => nextPair(0, random.current));
  const [pickd, setPicked] = useState<0 | 1 | null>(null);
  const [over, setOver] = useState(false);
  const dear = pair[0].total > pair[1].total ? 0 : 1;
  const right = pickd === dear;
  const say = (side: Side) => plural(side);
  const again = () => {
    setStreak(0);
    setPair(nextPair(0, random.current));
    setPicked(null);
    setOver(false);
  };
  if (over)
    return (
      <End slug="costs" score={streak} text={`${streak} in a row`} title={streak === 0 ? "Straight in the bin." : `${streak} in a row.`} share={`I got ${streak} in a row at Which costs more?`} again={again}>
        <p>{start(pair[dear])} would cost {short(pair[dear].total)}. {start(pair[dear ? 0 : 1])} would cost {short(pair[dear ? 0 : 1].total)}.</p>
      </End>
    );
  return (
    <div className="stack wide">
      <div className="line spread"><p>{streak} in a row</p><p>Prices are rounded</p></div>
      <div className="versus">
        {pair.map((side, i) => (
          <button type="button" key={i} disabled={pickd !== null} data-answer={pickd === null ? undefined : i === dear ? "dear" : "cheap"} data-mine={pickd === i || undefined} onClick={() => setPicked(i as 0 | 1)}>
            <Pic name={side.item.id} />
            <strong>{say(side)}</strong>
            <span>{pickd === null ? "Costs more?" : short(side.total)}</span>
          </button>
        ))}
      </div>
      {pickd === null ? <p className="story">Which one costs more?</p> : (
        <>
          <p className="story" role="status">{right ? `Yes. It's about ${times(pair[dear].total / pair[dear ? 0 : 1].total)} as much.` : `No. ${start(pair[dear])} ${pair[dear].count === 1 ? "costs" : "cost"} about ${times(pair[dear].total / pair[dear ? 0 : 1].total)} as much.`}</p>
          <p className="line pair"><button type="button" className="main" autoFocus onClick={() => { if (!right) return setOver(true); setStreak(streak + 1); setPair(nextPair(streak + 1, random.current)); setPicked(null); }}>{right ? "Next pair" : "Oh no"}</button></p>
        </>
      )}
    </div>
  );
}
/** The same words, ready to begin a sentence. */
const start = (side: Side) => (side.count === 1 ? `One ${side.item.name[0]!.toLowerCase()}${side.item.name.slice(1)}` : plural(side));
const times = (n: number) => (n < 1.75 ? "one and a half times" : n < 2.5 ? "twice" : `${Math.round(n)} times`);
