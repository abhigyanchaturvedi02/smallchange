import type { ReactNode } from "react";

// Every picture in the games, drawn by hand in code. Each fits a 100 by 100 square and stands on y = 92.
const red = "#ef4b3f", yellow = "#ffc928", green = "#3fae62", blue = "#3b82e0", sky = "#a9dcf5", brown = "#a8683a", skin = "#c98a5b", grey = "#b8c0c7", dark = "#3a434b", pink = "#ff9cc0", cream = "#fff3d6", white = "#fff", orange = "#f58a33", purple = "#8b63d9";
const wheel = (x: number, y = 84, r = 8) => <><circle cx={x} cy={y} r={r} fill={dark} /><circle cx={x} cy={y} r={r / 3} fill={white} /></>;
const person = (x: number, shirt: string, hair = "#222") => <g><path d={`M${x - 13} 92c0-26 4-34 13-34s13 8 13 34z`} fill={shirt} /><circle cx={x} cy={44} r={12} fill={skin} /><path d={`M${x - 12} 43c0-16 24-16 24 0-6-6-18-6-24 0z`} fill={hair} /></g>;
const windows = (xs: number[], ys: number[], w = 9, h = 9, fill = sky) => xs.flatMap((x) => ys.map((y) => <rect key={`${x}-${y}`} x={x} y={y} width={w} height={h} fill={fill} />));

export const art = {
  toffee: <><path d="M32 58 12 46v28zM68 58l20-12v28z" fill={pink} /><rect x="30" y="44" width="40" height="30" rx="12" fill={red} /><path d="M42 45v28M56 45v28" /></>,
  chai: <><path d="M36 34c-6-8 6-10 0-20M52 34c-6-8 6-10 0-20" fill="none" /><path d="M24 40h42l-6 50H30z" fill={cream} /><path d="M26 54h38l-4 34H31z" fill={brown} /></>,
  ticket: <path d="M10 40h80v14a8 8 0 0 0 0 16v14H10V70a8 8 0 0 0 0-16zM66 42v40" fill={yellow} strokeDasharray="none" />,
  cycle: <><circle cx="25" cy="74" r="17" fill="none" /><circle cx="76" cy="74" r="17" fill="none" /><path d="M25 74 40 46h26l10 28M40 46l12 28H25M52 74l14-28-3-10h9M34 42h13" fill="none" stroke={red} /><path d="M34 42h13M62 36h11" fill="none" /></>,
  year: <>{person(30, blue)}{person(68, orange, "#5b3a22")}<path d="M44 92c0-17 3-22 7-22s7 5 7 22z" fill={green} /><circle cx="51" cy="62" r="8" fill={skin} /></>,
  scooter: <><path d="M20 80h44l10-34-6-14h-9M68 32h12" fill="none" /><path d="M16 78c0-20 10-26 30-26l6 14h14l6-22 10 4-9 32z" fill={sky} /><path d="M18 50h30v7H18z" fill={dark} />{wheel(24)}{wheel(78)}</>,
  car: <><path d="M6 80V60l16-4 12-18h32l14 18 14 5v19z" fill={red} /><path d="M29 56l9-13h11v13zM54 43h10l10 13H54z" fill={sky} />{wheel(26)}{wheel(76)}</>,
  bus: <><rect x="6" y="28" width="88" height="54" rx="7" fill={green} />{windows([13, 30, 47], [37], 13, 17)}<rect x="67" y="37" width="19" height="17" fill={sky} /><path d="M6 63h88" />{wheel(26)}{wheel(74)}</>,
  flat: <><rect x="22" y="8" width="56" height="84" fill={cream} />{windows([31, 46, 61], [17, 34, 51])}<rect x="43" y="70" width="15" height="22" fill={brown} /></>,
  road: <><path d="M36 10h28l32 82H4z" fill={dark} /><path d="M50 16v12M50 38v14M50 64v22" stroke={yellow} strokeWidth="6" /></>,
  train: <><path d="M4 40h62c18 0 28 20 30 40H4z" fill={white} /><path d="M4 64h89" stroke={blue} strokeWidth="7" />{windows([12, 28, 44], [46], 10, 10)}<path d="M66 46c9 0 15 6 18 12H66z" fill={dark} /><path d="M0 88h100" /></>,
  metro: <><path d="M20 66h12v26H20zM68 66h12v26H68zM0 58h100v10H0z" fill={grey} /><rect x="8" y="22" width="84" height="36" rx="9" fill={purple} />{windows([17, 36, 55], [30], 12, 13)}<rect x="74" y="30" width="11" height="13" fill={yellow} /></>,
  jet: <><path d="M6 52 20 30h9l3 18h38c14 0 24 6 24 11s-8 9-24 9H20c-10 0-14-8-14-16z" fill={white} /><path d="M38 60h22L44 86h-8zM16 50h14" fill={red} /><circle cx="68" cy="56" r="3" fill={sky} /><circle cx="56" cy="56" r="3" fill={sky} /></>,
  moon: <><path d="M36 74V38c0-18 10-28 14-32 4 4 14 14 14 32v36z" fill={white} /><path d="M36 54 22 76v8l14-6zM64 54l14 22v8l-14-6z" fill={red} /><circle cx="50" cy="38" r="7" fill={sky} /><path d="M42 76h16l-3 10-5 8-5-8z" fill={yellow} /></>,
  stadium: <><path d="M4 52c0-28 92-28 92 0v32c-8 12-84 12-92 0z" fill={grey} /><ellipse cx="50" cy="52" rx="46" ry="20" fill={cream} /><ellipse cx="50" cy="53" rx="31" ry="12" fill={green} /><path d="M45 53h10" stroke={yellow} strokeWidth="5" /><path d="M10 34V10M90 34V10" /><path d="M4 6h13v8H4zM83 6h13v8H83z" fill={yellow} /></>,
  airport: <><path d="M4 92V70c20-14 48-14 66 0v22z" fill={sky} /><path d="M76 92V34h12v58z" fill={cream} /><path d="M68 34 72 16h20l4 18z" fill={blue} /><path d="M4 78h66M22 62v30M38 60v32M54 62v30" /></>,
  lunch: <><ellipse cx="50" cy="70" rx="44" ry="17" fill={grey} /><ellipse cx="50" cy="66" rx="35" ry="12" fill={white} /><circle cx="32" cy="62" r="9" fill={orange} /><circle cx="68" cy="62" r="9" fill={green} /><path d="M38 64c0-15 24-15 24 0z" fill={cream} /><path d="M42 40c-5-7 5-9 0-17M58 40c-5-7 5-9 0-17" fill="none" /></>,
  auto: <><path d="M10 78V54h8l8-26h44l12 26 10 6v18z" fill={green} /><path d="M12 54h12l8-26h38l4 9H36l-6 17z" fill={yellow} /><path d="M66 42h8l6 13H66z" fill={sky} /><rect x="34" y="44" width="24" height="22" fill={dark} />{wheel(24)}{wheel(80)}</>,
  cake: <><path d="M24 92V68h52v24z" fill={pink} /><path d="M32 68V48h36v20z" fill={white} /><path d="M40 48V32h20v16z" fill={pink} /><path d="M50 32V20" /><circle cx="50" cy="16" r="4" fill={yellow} /><path d="M24 78c9 8 17-8 26 0s17-8 26 0" fill="none" /></>,
  dog: <><path d="M10 88c0-24 22-28 46-26 8-10 28-8 32 6l-6 20z" fill={brown} /><path d="M68 60c-8 2-10 12-6 18M12 86c-8-2-8-12-2-14" fill="none" /><path d="M76 74h7" /><circle cx="90" cy="70" r="3" fill="#111" /><path d="M66 38h9l-9 9h9M82 22h11L82 33h11" fill="none" /></>,
  papers: <><path d="M20 34h48v56H20z" fill={cream} /><path d="M32 24h48v56H32z" fill={white} /><path d="M41 38h30M41 50h30M41 62h18" /><path d="m62 66 5 6 12-14" stroke={green} fill="none" /></>,
  cash: <><path d="M8 62h64v28H8z" fill={green} /><path d="M16 50h64v28H16z" fill={green} /><path d="M24 38h64v28H24z" fill="#8edba4" /><circle cx="56" cy="52" r="9" fill={cream} /></>,
  umbrella: <><path d="M50 14C24 14 10 34 8 52c10-8 18-8 26 0 10-8 22-8 32 0 8-8 16-8 26 0-2-18-16-38-42-38z" fill={purple} /><path d="M50 14V8M50 46v36c0 12-16 12-16 0" fill="none" /></>,
  phone: <><rect x="28" y="12" width="44" height="80" rx="8" fill={dark} /><rect x="33" y="20" width="34" height="60" fill={sky} /><path d="M40 34h20M40 44h20M40 54h12" /></>,
  mangoes: <><circle cx="32" cy="50" r="13" fill={yellow} /><circle cx="54" cy="46" r="14" fill={orange} /><circle cx="72" cy="52" r="12" fill={yellow} /><path d="M10 58h80v34H10zM10 70h80M10 81h80" fill={brown} /></>,
  poet: <>{person(40, purple)}<path d="M56 54h28v24H56z" fill={white} /><path d="M61 62h18M61 70h12" /><path d="M66 20c10-10 24 0 14 12l-14 10-14-10c-8-12 6-20 14-12z" fill={red} transform="translate(26 4) scale(.7)" /></>,
  statue: <><path d="M24 92V74h52v18z" fill={grey} /><path d="M37 74c0-26 4-32 13-32s13 6 13 32z" fill={yellow} /><path d="M61 50 80 26" stroke={yellow} strokeWidth="9" /><circle cx="50" cy="30" r="11" fill={yellow} /></>,
  bench: <path d="M10 42h80v9H10zM10 56h80v9H10zM8 69h84v8H8zM18 77v15M82 77v15M18 42v34M82 42v34" fill={brown} />,
  crowd: <>{person(22, red)}{person(78, blue)}{person(50, green, "#5b3a22")}<path d="M41 38l6 3M59 38l-6 3" /></>,
  mother: <><path d="M26 92c0-34 8-42 24-42s24 8 24 42z" fill={red} /><path d="M40 52c4 14 22 22 34 34" stroke={yellow} strokeWidth="6" fill="none" /><circle cx="50" cy="36" r="15" fill={skin} /><path d="M35 36c0-22 30-22 30 0-8-9-22-9-30 0z" fill="#222" /><circle cx="50" cy="13" r="7" fill="#222" /><path d="M41 34l6 3M59 34l-6 3M45 45c3-3 7-3 10 0" fill="none" /></>,
  wall: <path d="M8 32h84v60H8zM8 52h84M8 72h84M36 32v20M64 32v20M22 52v20M50 52v20M78 52v20M36 72v20M64 72v20" fill={red} />,
  worker: <>{person(42, orange)}<path d="M29 40c0-20 26-20 26 0z" fill={yellow} /><path d="M62 88 82 44" strokeWidth="6" /><path d="M70 36l24 10-5 12-24-10z" fill={grey} /></>,
  box: <><path d="M14 40h72v52H14z" fill={brown} /><path d="M14 40l10-14h52l10 14zM44 26h12v28H44z" fill={yellow} /></>,
  meeting: <><circle cx="26" cy="42" r="10" fill={skin} /><circle cx="50" cy="36" r="10" fill={skin} /><circle cx="74" cy="42" r="10" fill={skin} /><path d="M14 70c0-24 24-24 24 0zM38 70c0-30 24-30 24 0zM62 70c0-24 24-24 24 0z" fill={blue} /><path d="M4 68h92v10H4zM16 78v14M84 78v14" fill={brown} /></>,
  email: <><path d="M8 32h84v54H8z" fill={white} /><path d="m8 34 42 32 42-32M8 86l30-28M92 86 62 58" fill="none" /><circle cx="86" cy="30" r="13" fill={red} /><path d="M86 23v8M86 36v1" stroke={white} strokeWidth="5" /></>,
  shop: <><path d="M14 44h72v48H14z" fill={cream} /><path d="M8 44 18 20h64l10 24z" fill={red} /><path d="M29 44l5-24M50 44V20M71 44l-5-24" /><path d="M24 56h24v18H24zM58 56h18v36H58z" fill={sky} /></>,
  machine: <><path d="M20 92V40c0-34 60-34 60 0v52z" fill={purple} /><circle cx="50" cy="42" r="17" fill={white} /><path d="M50 31v11l9 6" fill="none" /><path d="M36 92V70h28v22z" fill={yellow} /><path d="M50 14V4M34 18l-6-9M66 18l6-9" /></>,
  button: <><path d="M14 92V74h72v18z" fill={dark} /><path d="M22 74V54h56v20z" fill={red} /><ellipse cx="50" cy="54" rx="28" ry="11" fill="#ff8a80" /><path d="M50 38V12M42 30l8 9 8-9" fill="none" /></>,
  nothing: <path d="M30 86h40M42 78l-3-10M52 78V64M60 78l5-9" stroke={green} fill="none" />,
  scootersmall: <><path d="M20 80h44l10-34-6-14h-9M68 32h12" fill="none" /><path d="M16 78c0-20 10-26 30-26l6 14h14l6-22 10 4-9 32z" fill={grey} /><path d="M18 50h30v7H18z" fill={brown} />{wheel(24)}{wheel(78)}<path d="M28 60l8 8M36 60l-8 8" /></>,
  you: <>{person(40, "#ffffff")}<path d="M53 66 76 52" stroke={skin} strokeWidth="8" /><path d="M76 92V50" strokeWidth="7" /><circle cx="76" cy="44" r="8" fill={red} /></>,
  aunt: <><path d="M12 6h76v88H12z" fill={yellow} /><path d="M22 16h56v68H22z" fill={sky} /><path d="M28 84c0-26 8-32 22-32s22 6 22 32z" fill={purple} /><circle cx="50" cy="42" r="13" fill={skin} /><path d="M37 42c-4-26 30-26 26 0-7-8-19-8-26 0z" fill="#e9e9ee" /><path d="M40 41h8v7h-8zM52 41h8v7h-8zM48 44h4M46 52c3 2 6 2 8 0" fill="none" /></>,
} satisfies Record<string, ReactNode>;
export type Picture = keyof typeof art;

export const Draw = ({ name }: { name: Picture }) => <g stroke="#111" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">{art[name]}</g>;
/** A picture on its own. Leave the label out when the words next to it already say what it is. */
export const Pic = ({ name, label }: { name: Picture; label?: string }) => (
  <svg className="pic" viewBox="-4 0 108 100" role={label ? "img" : undefined} aria-label={label} aria-hidden={label ? undefined : true}><Draw name={name} /></svg>
);
