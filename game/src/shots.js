// shots.js — deterministic staging for the entry screenshots.
// ?shot=1..4&seed=7 freezes the clock and pre-marks some differences so
// each screenshot shows a real mid-hunt moment: markers on finds, several
// differences still hiding, and the remain counter doing its job.

export function shotPlan(name) {
  switch (name) {
    case '1':
      return {
        level: 0, found: ['sail', 'sign', 'gull'],
        seconds: 83, mistakes: 1, hintsLeft: 2, freezeT: 12.4,
      };
    case '2':
      return {
        level: 1, found: ['clock', 'awning', 'cat', 'fruit'],
        seconds: 167, mistakes: 2, hintsLeft: 2, freezeT: 8.2,
      };
    case '3':
      return {
        level: 2, found: ['tent', 'moon'], hintOn: 'owl',
        seconds: 58, mistakes: 0, hintsLeft: 2, freezeT: 20.6,
      };
    case '4':
      return {
        level: 0,
        found: ['sail', 'beam', 'sign', 'barrel', 'gull', 'flag', 'window'],
        seconds: 135, mistakes: 1, hintsLeft: 2, freezeT: 15.0, win: true,
      };
    default:
      return null;
  }
}
