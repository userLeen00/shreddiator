// THE FIGHT LIST. The page builds one steel screen for each line, in this order.
//
// Leen's finished films replace these by themselves. Put them in
//   Desktop / Shreddiator Videos for Leen / 3 Finished by Leen
// with the slot's name (five-1, duel-2, opening ...) and double-click "build.command".
// Extra ones (five-6, duel-4 ...) join their group by themselves.
//
// slot     the name of the place
// caption  short words under the screen. Say only what the film shows.
// group    "stage" (the hall), "five" (all robots together) or "one" (one against one)
// big      a huge screen that the robot crashes into
// hide     'right': the steel frame covers the right edge (phone icons in a screen recording)
// file, start, end, turn ('left' or 'right'), slow (2 = half speed): only for our draft cut

// The opening film is made by tools/intro.py (fight, fast cuts of the people, rewind): one wide, one tall for phones.
export const OPENING = [{slot: 'opening', file: 'intro-wide.mp4', snd: 'intro.m4a'}, {slot: 'opening-tall', file: 'intro-tall.mp4', snd: 'intro.m4a'}];

const LIFT = 'eq=contrast=1.2:brightness=0.03:saturation=1.3';
// THE COMMENTATORS: one long piece of the original sound that fills the hall. Change start and end (seconds in the film) here, on this one line.
export const COMMENTATOR = {file: 'IMG_4076.MP4', start: 37.5, end: 93.5};

export const CLIPS = [
  {slot: 'five-1', caption: 'FIVE GO IN. ONE DRIVES OUT.', group: 'five', big: true, hide: 'right', snd: {file: 'IMG_4076.MP4', start: 9.4}},
  {slot: 'five-2', caption: 'SEEN FROM ABOVE.', group: 'five', hide: 'right', snd: {file: 'IMG_4076.MP4', start: 15.7}},
  {slot: 'five-3', file: 'IMG_4076.MP4', start: 52.25, end: 57.4, caption: 'STILL MOVING.', group: 'five', hide: 'right'},
  {slot: 'five-4', caption: 'SEEN FROM THE SIDE.', group: 'five', hide: 'right', snd: {file: 'IMG_4076.MP4', start: 45.5}},
  {slot: 'five-5', file: 'IMG_4076.MP4', start: 99.8, end: 105.4, caption: 'ONE MORE RUN.', group: 'five', hide: 'right'},
  {slot: 'crowd-1', file: 'IMG_4078.MOV', start: 1.7, end: 6.6, caption: 'HANDS UP.', group: 'five'},

  // look: these films are grey, so contrast and colour are lifted a little. Nothing else is changed
  {slot: 'duel-1', caption: 'ONE AGAINST ONE.', group: 'one', big: true, look: LIFT, snd: {file: 'IMG_4011.MP4', start: 11}},
  {slot: 'duel-2', caption: 'AT THE FENCE.', group: 'one', look: LIFT, snd: {file: 'IMG_4011.MP4', start: 17}},
  {slot: 'duel-3', file: 'IMG_4011.MP4', start: 21.9, end: 25.4, turn: 'left', caption: 'FACE TO FACE.', group: 'one', look: LIFT}, // the UP CLOSE shot opens the site
];

// Only for Leen's own films, if one needs it. Example:  'five-2': {caption: 'NEW WORDS.', hide: 'right'}
export const HERS = {
};
