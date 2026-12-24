import type { Picture } from "../art";

export interface Thing {
  pic: Picture;
  count: number;
  label: string;
}
export interface Problem {
  name: string;
  text: string;
  ahead: Thing;
  side: Thing;
  /** What you hear afterwards. */
  stay: string;
  turn: string;
  /** The damage in rupees, for the bill at the end. */
  cost: [stay: number, turn: number];
}
const thing = (pic: Picture, label: string, count = 1): Thing => ({ pic, label, count });

export const problems: Problem[] = [
  { name: "The first one", text: "An auto-rickshaw has lost its brakes and is rolling towards five wedding cakes. You can turn the handle and send it down the side road, where there is one wedding cake. It's yours.", ahead: thing("cake", "Five cakes, not yours", 5), side: thing("cake", "One cake, yours"), stay: "Five couples would like a word.", turn: "The guests are eating the flowers.", cost: [100_000, 20_000] },
  { name: "The parking problem", text: "Ahead is your boss's new car. On the side road is your old scooter, which you have been meaning to sell.", ahead: thing("car", "Your boss's car"), side: thing("scootersmall", "Your scooter"), stay: "Your boss has asked to see the handle.", turn: "It was worth more than you thought.", cost: [600_000, 25_000] },
  { name: "The sleeping dog", text: "Ahead are 500 cups of hot chai. On the side road a dog is asleep for the first time in three days. It would get out of the way, but it would have to wake up.", ahead: thing("chai", "500 hot chais", 5), side: thing("dog", "A dog, finally asleep"), stay: "The office has been told. Grown men are crying.", turn: "It looked at you. You will think about that look.", cost: [7_500, 0] },
  { name: "The exam", text: "Ahead are the whole class's exam papers. Most of them failed. On the side road is yours. You got full marks.", ahead: thing("papers", "Everyone else's papers", 4), side: thing("papers", "Yours. Full marks."), stay: "Everyone gets to sit it again. They're calling you a hero.", turn: "“I got full marks,” you say, for the rest of your life.", cost: [0, 0] },
  { name: "Other people's money", text: "Ahead is ₹10 lakh in cash that belongs to a stranger. On the side road is ₹500 that belongs to you.", ahead: thing("cash", "₹10 lakh, a stranger's", 4), side: thing("cash", "₹500, yours"), stay: "The stranger was a bank. They have forms.", turn: "Nobody saw. You've told eleven people.", cost: [1_000_000, 500] },
  { name: "The toll", text: "Ahead is a stranger's umbrella. The side road is completely empty, but it's a toll road and you'd have to pay ₹200.", ahead: thing("umbrella", "An umbrella"), side: thing("nothing", "Empty road, ₹200"), stay: "It started raining four minutes later.", turn: "You asked for a receipt.", cost: [350, 200] },
  { name: "The unlocked phone", text: "Ahead are five strangers' phones. On the side road is your phone. It's unlocked, and a crowd is gathering.", ahead: thing("phone", "Five strangers' phones", 5), side: thing("phone", "Yours, unlocked"), stay: "Someone is reading your notes aloud.", turn: "You feel lighter. You also can't get home.", cost: [100_000, 20_000] },
  { name: "The mango season", text: "Ahead are the last mangoes of the year. On the side road is a poet halfway through a very long poem. He'd have to stop.", ahead: thing("mangoes", "The last mangoes", 2), side: thing("poet", "A poet, page 3 of 40"), stay: "Page 4 begins. It's about mangoes.", turn: "He says the interruption will be in the next one.", cost: [4_000, 0] },
  { name: "The statue", text: "Ahead is a statue of you, put up by mistake. On the side road is a bench that people really like.", ahead: thing("statue", "You, in gold"), side: thing("bench", "A nice bench"), stay: "The pigeons have nowhere to go.", turn: "Everyone now stands around looking at your statue.", cost: [300_000, 15_000] },
  { name: "Disappointment", text: "Ahead are five people who will jump clear and be furious with you. On the side road is your mother. She'll jump clear and say she isn't angry.", ahead: thing("crowd", "Five people, furious", 2), side: thing("mother", "Your mother, not angry"), stay: "They shouted for a while and went home.", turn: "She isn't angry. She's just tired. It's fine.", cost: [0, 0] },
  { name: "The wall", text: "Ahead is a wall that's due to be knocked down today. On the side road is the man who's being paid ₹5,000 to do it. He'd step aside, and then he'd have to start work.", ahead: thing("wall", "A wall nobody wants"), side: thing("worker", "A man about to start"), stay: "Finished in one second. He's asked for the full ₹5,000.", turn: "He did it beautifully. It took nine weeks.", cost: [5_000, 5_000] },
  { name: "Two boxes", text: "Ahead is a box marked “Fragile”. On the side road is a box marked “Don't worry about it”.", ahead: thing("box", "“Fragile”"), side: thing("box", "“Don't worry about it”"), stay: "It was full of “Fragile” stickers.", turn: "You're worrying about it.", cost: [40, 0] },
  { name: "The meeting", text: "Ahead is a meeting that could have been an email. On the side road is the computer that sends all the email.", ahead: thing("meeting", "A two-hour meeting"), side: thing("email", "All the email"), stay: "They've booked another meeting to discuss it.", turn: "Without email, everything is now a meeting.", cost: [12_000, 250_000] },
  { name: "The handle shop", text: "Ahead is the only shop that sells these handles. If you turn yours, it will snap off in your hand.", ahead: thing("shop", "The handle shop"), side: thing("nothing", "Nothing at all"), stay: "You own the last working handle in the world.", turn: "Good news. You know a shop.", cost: [800_000, 900] },
  { name: "The time machine", text: "Ahead is a time machine that could take you back to check the brakes. On the side road is the man who checked the brakes.", ahead: thing("machine", "A time machine"), side: thing("worker", "“They looked fine to me”"), stay: "You remember a different answer. Then you don't.", turn: "He jumped clear. “They're loose,” he says.", cost: [40_000_000, 0] },
  { name: "The last one", text: "There's nothing ahead. There's nothing on the side road either. Nobody is watching. Your hand is on the handle.", ahead: thing("nothing", "Nothing"), side: thing("nothing", "Also nothing"), stay: "It rolled to a stop by itself. It would have done that all along.", turn: "You just like turning the handle.", cost: [0, 0] },
];

export function verdict(turns: number): { title: string; text: string } {
  const share = turns / problems.length;
  if (share === 0) return { title: "You never touched the handle.", text: "Were you even there? Three witnesses think you were a bollard." };
  if (share < 0.35) return { title: "You let things happen.", text: "Calm, some would say. The people with the cakes would say something else." };
  if (share <= 0.65) return { title: "You thought about it.", text: "You weighed every case fairly, and nobody involved is happy with you." };
  if (share < 1) return { title: "You can't leave a handle alone.", text: "You see a problem and you get involved. Problems have started avoiding you." };
  return { title: "You turned it every single time.", text: "At some point this stopped being about the auto." };
}
