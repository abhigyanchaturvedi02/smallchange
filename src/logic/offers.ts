export interface Offer {
  money: number;
  text: string;
  /** How it reads in the list of things you now live with. */
  life: string;
  yes: string;
  no: string;
}
const lakh = 100_000;
const crore = 10_000_000;

export const offers: Offer[] = [
  { money: 10 * lakh, text: "Every chai you drink for the rest of your life will be slightly too cold.", life: "Your chai is always slightly too cold", yes: "You've bought a kettle. It won't help.", no: "You take a hot sip. Worth it." },
  { money: 50 * lakh, text: "One of your socks is always a little bit wet. You never know which.", life: "One sock is a little bit wet", yes: "It's the left. No. The right.", no: "Dry feet. A quiet kind of wealth." },
  { money: 1 * crore, text: "Whenever you enter a room, someone claps once. Slowly.", life: "Someone claps once when you walk in", yes: "Clap.", no: "You walk in. Nobody notices. Lovely." },
  { money: 25 * lakh, text: "You can never again be sure whether you locked the door.", life: "You're not sure you locked the door", yes: "Did you lock it, though?", no: "You locked it. You remember locking it." },
  { money: 5 * crore, text: "Your phone is stuck at 11% battery for ever. It never dies, and it never charges.", life: "Your phone is at 11%", yes: "Everyone you meet offers you a charger.", no: "You're at 64%. You feel nothing." },
  { money: 2 * crore, text: "All your messages are read by your school principal, who corrects the spelling.", life: "Your old principal corrects your messages", yes: "“Its” should be “it's”. See me.", no: "lol ok, you type, freely." },
  { money: 75 * lakh, text: "You must announce “I am arriving” every time you arrive.", life: "You announce your arrivals", yes: "You are arriving. Everyone knows.", no: "You slip in at the back, as nature intended." },
  { money: 10 * crore, text: "A pigeon knows your secrets. It hasn't said anything yet.", life: "A pigeon knows", yes: "It's outside. It's looking at you.", no: "The pigeon goes to find someone else." },
  { money: 3 * crore, text: "You can only sit in the middle seat. Cinema, train, sofa, everywhere.", life: "You always get the middle seat", yes: "Both armrests are taken.", no: "Window seat. You could cry." },
  { money: 40 * lakh, text: "Every biscuit you dunk falls in.", life: "Every biscuit falls in", yes: "There's a layer at the bottom now.", no: "Perfectly soft. Perfectly whole." },
  { money: 20 * crore, text: "You're famous, but only for falling down one flight of stairs, once, in 2019.", life: "You're the stairs person", yes: "They'd like you to do it at a wedding.", no: "Nobody has seen the video. There is a video." },
  { money: 8 * crore, text: "Your ringtone is your own voice saying “pick up, it's me”. It can't be silenced.", life: "Your phone shouts at you in your own voice", yes: "Pick up. It's you.", no: "Silent mode. Bliss." },
  { money: 50 * crore, text: "A small band follows you around. They're quite good. They never stop.", life: "A small band follows you", yes: "They've noticed you're sad and changed key.", no: "They nod, pack up, and follow someone else." },
  { money: 100 * crore, text: "You forget the ending of every film, every time.", life: "You never remember how films end", yes: "You've seen this eleven times. What a twist.", no: "You remember it was all a dream. Pity." },
  { money: 500 * crore, text: "Everyone you owe a reply to gets a map showing where you are.", life: "People you haven't replied to can find you", yes: "There are 212 people outside.", no: "“Sorry, only just saw this!” you type." },
];

export const earned = (answers: boolean[]) => offers.reduce((sum, offer, i) => sum + (answers[i] ? offer.money : 0), 0);
