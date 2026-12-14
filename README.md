# Living NPC

An early-stage, open-source toolkit for independent game developers.

## About

Living NPC is an experimental toolkit designed for solo indie
developers working without sponsors, publisher funding, or
dedicated engineering teams.

The goal is to make game development more accessible by providing
lightweight, reusable, and engine-independent tools.

## Motivation

While developing my own independent game, currently under the
codename "I Am Alive", I encountered challenges in creating
believable NPC routines and dynamic character behaviors.

This project emerged from those challenges, with the intention
of sharing reusable solutions with other independent developers.

## Current Features

- Daily NPC scheduling
- Dynamic weather-based behaviors
- Interactive timeline
- Real-time schedule simulation
- JSON import and export
- Offline functionality
- Zero external dependencies

## Roadmap

- [x] Core scheduling system
- [x] Browser-based routine editor
- [x] Conditional weather behaviors
- [x] Automated testing
- [ ] Drag-and-drop timeline
- [ ] NPC personality system
- [ ] Advanced conditional behaviors
- [ ] Godot integration
- [ ] Unity integration
- [ ] Visual world simulation

## Project Status

Living NPC is currently in its early development stage and
is independently maintained by a solo developer.

The long-term vision is to build a free and accessible collection
of development tools for independent creators worldwide.

Contributions, feedback, and suggestions are welcome.


## Try the shopkeeper demo

1. Open `index.html` in a recent browser. The editor starts with Selim or your last saved project.
2. To restore the demo, use **Export JSON** to back up your work, then **Import JSON** and select `example.json`. Importing replaces all current schedules.
3. At 15:30, switch **Clear** to **Rain**. Selim stays at the shop instead of going to the coffeehouse.
4. Jump to 17:00 on the timeline. Selim starts working at the shop in either weather.
5. Edit an activity or add another NPC. Use **Play** to preview the schedule.

Browser storage may be unavailable for local files. Export your work before moving files or switching browsers. Time and weather are preview settings only.

## Read a schedule from JavaScript

With Node.js 20 or newer, save this as `demo.js` next to `engine.js` and run `node demo.js`.

```js
const { validate, resolve } = require('./engine')
const project = validate(require('./example.json'))
const { events } = project.npcs[0]
const minute = 15 * 60 + 30
console.log(resolve(events, minute, false).activity) // Going to the coffeehouse
console.log(resolve(events, minute, true).activity)  // Staying at the shop
```

Version 1 projects contain a nonempty `npcs` array. Each NPC has a name and at least one event. Sort events by unique integer start minutes from 0 to 1439. Each event lasts until the next begins, including across midnight. An empty `rain` string keeps the regular activity. Names and activity labels are limited to 100 characters.

The resolver returns the scheduled event and the active label. Your game controls movement, animations, and other effects.

## Tests

Run `node test.js` from the project directory to check the example, weather overrides, midnight behavior, and invalid start times.
