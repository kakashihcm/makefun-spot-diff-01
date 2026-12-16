// levels.js — the three paintings and where their twins differ.
// Coordinates live in scene space (560 x 600); r is the click radius that
// counts as a find, generous enough to feel fair on small details.

import { paintHarbor } from './scene-harbor.js';
import { paintMarket } from './scene-market.js';
import { paintCamp } from './scene-camp.js';

export const LEVELS = [
  {
    id: 'harbor',
    name: 'Harbor at Dawn',
    sub: 'Seven differences wait in the morning light',
    paint: paintHarbor,
    parSeconds: 150,
    diffs: [
      { id: 'sail', x: 230, y: 360, r: 48, label: 'the sail was repainted teal' },
      { id: 'beam', x: 86, y: 144, r: 42, label: 'the lighthouse lamp went dark' },
      { id: 'sign', x: 336, y: 500, r: 42, label: 'the pier was renumbered' },
      { id: 'barrel', x: 484, y: 558, r: 42, label: 'a barrel rolled away' },
      { id: 'gull', x: 150, y: 122, r: 32, label: 'a gull has flown off' },
      { id: 'flag', x: 445, y: 368, r: 30, label: 'the fishing boat lost its flag' },
      { id: 'window', x: 499, y: 298, r: 28, label: 'one harbour window went dark' },
    ],
  },
  {
    id: 'market',
    name: 'Old Town Market',
    sub: 'Eight differences hide in the bustle',
    paint: paintMarket,
    parSeconds: 180,
    diffs: [
      { id: 'clock', x: 290, y: 162, r: 36, label: 'the tower clock tells another hour' },
      { id: 'awning', x: 84, y: 310, r: 46, label: 'the bakery awning turned green' },
      { id: 'open', x: 476, y: 362, r: 36, label: 'the cafe sign flipped to CLOSED' },
      { id: 'cat', x: 122, y: 208, r: 32, label: 'the cat left its windowsill' },
      { id: 'fruit', x: 62, y: 462, r: 38, label: 'oranges became green apples' },
      { id: 'balloon', x: 526, y: 462, r: 36, label: 'the balloon changed colour' },
      { id: 'bunting', x: 204, y: 204, r: 28, label: 'one bunting flag turned violet' },
      { id: 'pigeon', x: 342, y: 566, r: 28, label: 'a pigeon wandered off' },
    ],
  },
  {
    id: 'camp',
    name: 'Pinewood Camp at Dusk',
    sub: 'Nine differences, and the light is fading',
    paint: paintCamp,
    parSeconds: 210,
    diffs: [
      { id: 'tent', x: 176, y: 456, r: 54, label: 'the tent changed colour' },
      { id: 'moon', x: 92, y: 84, r: 40, label: 'the crescent moon grew full' },
      { id: 'owl', x: 470, y: 292, r: 44, label: 'the owl left its branch' },
      { id: 'deer', x: 464, y: 374, r: 46, label: 'the deer lost its antlers' },
      { id: 'kettle', x: 330, y: 474, r: 34, label: 'the kettle came off the fire' },
      { id: 'sign', x: 120, y: 492, r: 40, label: 'the signpost now points to a cave' },
      { id: 'star', x: 430, y: 100, r: 38, label: 'a shooting star streaked by' },
      { id: 'lantern', x: 288, y: 454, r: 32, label: 'the lantern blew out' },
      { id: 'mushroom', x: 128, y: 558, r: 32, label: 'the big red mushroom vanished' },
    ],
  },
];
