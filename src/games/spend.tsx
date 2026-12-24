import { memo, useRef, useState } from "react";
import { Draw, Pic, type Picture } from "../art";
import { rupees, short } from "../logic/money";
import { canBuy, copies, fortune, interest, items, type Basket, type Item } from "../logic/spend";
import { End, useFrames } from "../ui";

type Spot = [x: number, y: number, size: number];
/** Where each thing stands in the field, back to front. */
const places: [Picture, Spot[]][] = [
  ["moon", [[1080, 6, 0.9], [1000, 40, 0.55], [930, 14, 0.4]]],
  ["jet", [[90, 14, 0.8], [330, 44, 0.6], [560, 10, 0.7], [760, 56, 0.5], [220, 74, 0.45]]],
  ["airport", [[20, 118, 1.25], [165, 134, 1.1]]],
  ["flat", [[330, 118, 1.25], [405, 104, 1.4], [500, 124, 1.2], [575, 98, 1.45], [670, 118, 1.25], [745, 108, 1.35], [840, 126, 1.15]]],
  ["stadium", [[960, 118, 1.5], [1090, 138, 1.2]]],
  ["metro", [[0, 208, 0.85], [84, 208, 0.85], [168, 208, 0.85], [252, 208, 0.85], [336, 208, 0.85], [420, 208, 0.85], [504, 208, 0.85]]],
  ["train", [[1100, 226, 0.75], [1020, 226, 0.75], [940, 226, 0.75], [860, 226, 0.75], [780, 226, 0.75], [700, 226, 0.75]]],
  ["bus", [[60, 300, 0.95], [420, 300, 0.95], [860, 300, 0.95], [1060, 300, 0.95]]],
  ["car", [[190, 316, 0.8], [300, 312, 0.8], [560, 316, 0.8], [690, 312, 0.8], [980, 316, 0.8]]],
  ["lunch", [[760, 378, 0.95]]],
  ["scooter", [[40, 396, 0.55], [330, 402, 0.55], [640, 396, 0.55], [1090, 400, 0.55]]],
  ["year", [[120, 392, 0.62], [450, 390, 0.62], [900, 392, 0.62], [1010, 390, 0.62], [240, 396, 0.6]]],
  ["cycle", [[200, 404, 0.5], [530, 402, 0.5], [860, 408, 0.48], [1130, 412, 0.48]]],
  ["ticket", [[400, 420, 0.32], [610, 428, 0.32], [990, 428, 0.32]]],
  ["chai", [[300, 426, 0.34], [580, 420, 0.34], [720, 430, 0.32], [90, 432, 0.32], [1070, 432, 0.32]]],
  ["toffee", [[20, 448, 0.24], [180, 452, 0.24], [350, 456, 0.24], [500, 450, 0.24], [690, 456, 0.24], [830, 454, 0.24], [960, 458, 0.24], [1160, 456, 0.24]]],
];

const City = memo(function City({ basket }: { basket: Basket }) {
  const roads = basket.road ?? 0;
  const own = Object.values(basket).some(Boolean);
  return (
    <svg className="city" viewBox="0 0 1200 480" preserveAspectRatio="xMidYMax slice" role="img" aria-label={own ? "Everything you've bought so far, standing in a field" : "An empty field"}>
      <path className="air" d="M0 0h1200v480H0z" />
      <path className="hill" d="M0 210c160-70 330-60 520-14s420 30 680-26v310H0z" />
      <path className="field" d="M0 262c300-30 800-30 1200 0v218H0z" />
      {(basket.train ?? 0) > 0 && <path className="rail" d="M690 300h510" />}
      {roads > 0 && <><path className="tar" d={`M0 340h${Math.max(260, Math.min(1200, roads * 12 + 248))}v54H0z`} /><path className="paint" d={`M20 367h${Math.max(220, Math.min(1160, roads * 12 + 208))}`} /></>}
      {places.map(([name, spots]) => spots.slice(0, copies(basket[name] ?? 0, spots.length)).map(([x, y, size]) => <g key={`${name}-${x}`} className="arrive" style={{ transformOrigin: `${x + size * 50}px ${y + size * 92}px` }}><g transform={`translate(${x} ${y}) scale(${size})`}><Draw name={name} /></g></g>))}
      {!own && <text x="600" y="370" textAnchor="middle">This is your field. It's empty.</text>}
    </svg>
  );
});

const amounts = [1, 10, 100, 1000];
export function Spend() {
  const [balance, setBalance] = useState(fortune);
  const [basket, setBasket] = useState<Basket>({});
  const [many, setMany] = useState(1);
  const [time, setTime] = useState(0);
  const [earned, setEarned] = useState(0);
  const [on, setOn] = useState(false);
  const part = useRef(0);
  const done = Math.floor(balance) === 0;
  useFrames(on && !done, (seconds) => {
    setTime((t) => t + seconds);
    part.current += interest(balance, seconds);
    const whole = Math.floor(part.current);
    if (!whole) return;
    part.current -= whole;
    setBalance((b) => b + whole);
    setEarned((e) => e + whole);
  });
  const own = (item: Item) => basket[item.id] ?? 0;
  const trade = (item: Item, count: number) => {
    const n = count > 0 ? Math.min(count, canBuy(item, basket, balance)) : -Math.min(-count, own(item));
    if (!n) return;
    setOn(true);
    setBalance((b) => b - n * item.price);
    setBasket({ ...basket, [item.id]: own(item) + n });
  };
  const again = () => {
    setBalance(fortune);
    setBasket({});
    setTime(0);
    setEarned(0);
    setOn(false);
    part.current = 0;
  };
  const bought = items.filter(own);
  const receipt = (
    <ul className="receipt">
      {bought.map((item) => <li key={item.id}><span>{own(item).toLocaleString("en-IN")} × {item.name}</span><b>{short(own(item) * item.price)}</b></li>)}
      {earned > 0 && <li><span>Interest that turned up meanwhile</span><b>+{short(earned)}</b></li>}
    </ul>
  );
  const clock = `${Math.floor(time / 60)}:${String(Math.floor(time % 60)).padStart(2, "0")}`;
  if (done)
    return (
      <div className="stack wide">
        <City basket={basket} />
        <End slug="spend" score={-time} text={clock} title="You're broke. She'd be proud." share={`I spent ₹1,00,000 crore down to nothing in ${clock}.`} again={again}>
          <p>It took you {clock} to spend {short(fortune)}, plus {short(earned)} in interest.</p>
          {receipt}
        </End>
      </div>
    );
  return (
    <div className="stack spree">
      <div className="purse" data-on={on || undefined}>
        {!on && <div className="will"><Pic name="aunt" /><p>“To my favourite, I leave <b>₹1,00,000 crore</b>. There is one condition. Spend all of it, down to the last rupee. It earns interest, so don't dawdle.”</p></div>}
        <City basket={basket} />
        <p className="big">{rupees(balance)} left</p>
        <div className="line spread">
          <p>{on ? `${short(fortune - balance + earned)} spent. Earning ${rupees(interest(balance, 1))} a second.` : "Buy something to begin."}</p>
          <div className="line tight" role="group" aria-label="How many at a time">{amounts.map((n) => <button type="button" key={n} aria-pressed={many === n} onClick={() => setMany(n)}>×{n.toLocaleString("en-IN")}</button>)}</div>
        </div>
      </div>
      <div className="stack aisle">
      <ul className="shop">
        {items.map((item) => {
          const can = canBuy(item, basket, balance);
          return (
            <li key={item.id}>
              <Pic name={item.id} />
              <h3>{item.name}</h3>
              <p>{short(item.price)}</p>
              <div>
                <button type="button" disabled={!own(item)} aria-label={`Sell ${item.name}`} onClick={() => trade(item, -many)}>Sell</button>
                <b aria-label={`You own ${own(item)}`}>{own(item).toLocaleString("en-IN")}</b>
                <button type="button" className="main" disabled={!can} aria-label={`Buy ${item.name}`} onClick={() => trade(item, many)}>{own(item) >= item.stock ? "Gone" : "Buy"}</button>
              </div>
            </li>
          );
        })}
      </ul>
      {bought.length > 0 && <><h2>Your receipt</h2>{receipt}<button type="button" onClick={again}>Start again</button></>}
      </div>
    </div>
  );
}
