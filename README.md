# Nightclub Capacity Tracker

**SWEN 344 · Client4 portfolio edition**

A door attendant can record arrivals and departures, see when a club reaches its warning threshold, and check how many guests it can still admit. The demo opens with four clubs at different occupancy levels. [Open the demo](Demo.html)

![Four block-built clubs at night, with guest counts, status and door controls. The header shows 130 guests inside and 92 spots open.](Preview.png)

## From coursework to portfolio

In Client4, an operator could add, edit, and remove clubs, filter them by city, and track guests against each club’s warning threshold and maximum capacity. The roster started empty. The portfolio edition opens with the four venues from the earlier Client3 assignment. Their names, limits, and warning thresholds come from that assignment. The starting guest counts are examples chosen for the demo.

The city filter now updates all three totals along with the cards. A club keeps its guest count when renamed. The form flags duplicate names within a city and prevents an operator from lowering capacity below the number already inside. Confirming a deletion removes the club and its saved count together.

| Venue | City landmark | Warning at | Capacity | Guests on first open |
| --- | --- | ---: | ---: | ---: |
| Club Arcane | High Falls and the Pont de Rennes, Rochester | 70 | 100 | 68 |
| Club Underground | Oriental Pearl Tower, Shanghai | 30 | 50 | 30 |
| Club Soda | Brooklyn Bridge, New York | 12 | 20 | 20 |
| Studio 52 | Tower Bridge, London | 32 | 52 | 12 |

## Try a shift

[Watch an arrival and departure at Club Arcane](Guest-motion.gif) · [See Shanghai’s Bund Room reach capacity](examples/Bund-Room.gif)

1. At **Club Arcane**, record two arrivals. A guest walks toward the door with each admission. The count moves from 68 to 70 and the warning appears, with 30 places still available.
2. At **Club Soda**, the count starts at its limit of 20. Record one departure, then one arrival. The entry control becomes available at 19 and closes again at 20.
3. Choose **London** in the city filter. Only **Studio 52** is visible. Record an arrival to bring the count to 13, then reload the demo in the same browser and find Studio 52 again. With browser storage available, its count is still 13.

## Inside the implementation

Each of the four cities has a 480 × 160 Minecraft-inspired night scene. Stepped stone towers, slab pavements and lanterns carry the material theme from the landmark to the club entrance. A new club in a featured city inherits that backdrop. Other cities use a block-built entrance. Each arrival or departure sends a round-headed stick figure across the pavement, swinging its thin arms and legs as it walks. Reduced-motion mode keeps the figures still while the count updates. The artwork and custom display font are embedded in the offline demo. [Scene and character code](src/ClubScene.jsx) · [Artwork, references and prompts](src/assets/README.md)

The `App` React class owns the club list and guest counts. The club card receives its club, count, and event handlers through props. When the operator records an arrival, the card calls back to `App`, which updates the count. The card then renders its status from the new count and the club’s two thresholds. Reactstrap provides the cards, inputs, and modals, with Bootstrap handling layout. The portfolio edition saves the club list and counts in the browser’s `localStorage`. [App](src/App.jsx) · [Club card](src/clubs.jsx)

## Run from source

The demo opens by double-clicking `Demo.html` after extracting the project. To work on the source, use Node.js 22.12 or later and run these commands from this directory.

```sh
npm ci --legacy-peer-deps
npm run dev
```

Run `npm test` for the storage regression tests, including empty rosters, damaged data and unavailable storage. `npm run lint` checks the source. `npm run build` produces the web build in `dist/` and regenerates the standalone `Demo.html` from the same code.
