# Small Change

**Five tiny browser games for when you should be doing something else.**

Your great-aunt has left you ₹1,00,000 crore, and you have to spend every rupee. An auto-rickshaw has lost its brakes, and you're holding the handle. Someone offers you ₹5 crore, but your phone will be stuck at 11% for ever.

[**Play**](https://abhigyanchaturvedi02.github.io/smallchange/)

![A yellow page where a drawn city fills up with the trains, flats and stadium you have bought](docs/spend.png)

## The games

| | |
| --- | --- |
| [**Spend a lakh crore**](https://abhigyanchaturvedi02.github.io/smallchange/spend/) | Buy toffees, trains and Moon missions until the money's gone. It earns interest while you think. Everything you buy turns up in the picture. |
| [**The auto problem**](https://abhigyanchaturvedi02.github.io/smallchange/auto/) | Sixteen terrible choices with one handle. Property is harmed. People and dogs step out of the way. |
| [**Would you take it?**](https://abhigyanchaturvedi02.github.io/smallchange/offers/) | Fifteen cheques, each with a catch you live with for ever. |
| [**Which costs more?**](https://abhigyanchaturvedi02.github.io/smallchange/costs/) | A thousand scooters or a kilometre of road? Keep going until you're wrong. |
| [**Do nothing**](https://abhigyanchaturvedi02.github.io/smallchange/nothing/) | You own shares for twenty years, squeezed into a minute. There's one button. Don't press it. |

![A runaway auto-rickshaw at a fork, with your mother stepping out of the way](docs/auto.png)

## Play against a friend

At the end of **The auto problem** and **Would you take it?**, copy your score. The link carries your answers, and your friend sees where they disagree with you.

The games don't say what percentage of people agreed with you. There's no server counting, so any number would be made up.

## Where the prices come from

Prices are rounded, and most are sensible guesses. These follow published figures:

| Item | Based on |
| --- | --- |
| Express train, ₹115 crore | Reported cost of a 16-coach Vande Bharat |
| Kilometre of expressway, ₹79 crore | Reported cost of the Samruddhi expressway, divided by its length |
| Kilometre of metro, ₹327 crore | ₹3.44 lakh crore sanctioned for 1,051 km (PIB, March 2026) |
| A year of one city person's spending, ₹84,000 | ₹6,996 a month, Household Consumption Expenditure Survey 2023–24 |

The market in **Do nothing** is invented, and isn't advice.

## How it's made

- Every picture is drawn in code as SVG, in one file. There are no image downloads.
- The spending game's balance only ever moves in whole rupees, so it can reach exactly zero.
- Each game has its own page and loads only when opened.
- Light and dark themes, keyboard play, phone layouts, and no movement if your device asks for less.
- No accounts. Best scores stay in your browser. There are no adverts until an AdSense ID is set in `src/ads.ts`, and the [privacy page](https://abhigyanchaturvedi02.github.io/smallchange/privacy/) changes to match.

The idea of small, single-joke web games owes a lot to [neal.fun](https://neal.fun). The drawings, writing and code here are original.

```
src/
  art.tsx     every picture
  logic/      rules and content for each game, with 12 tests
  games/      the screens
  games.ts    the list that builds the home page and each game's page
  ads.ts      AdSense settings, empty until the site is approved
```

## Run it

```bash
npm install
npm run dev
npm run check   # lint, tests and build
```

React, TypeScript and Vite. MIT licence.
