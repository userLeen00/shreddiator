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

export const OPENING = {slot: 'opening', file: 'IMG_4076.MP4', start: 1.45, end: 7.0, hide: 'right'};

export const CLIPS = [
  {slot: 'stage-1', caption: 'THE STAGE AND THE CAGE.', group: 'stage'},

  {slot: 'five-1', caption: 'FIVE GO IN. ONE DRIVES OUT.', group: 'five', big: true, hide: 'right'},
  {slot: 'five-2', caption: 'SEEN FROM ABOVE.', group: 'five', hide: 'right'},
  {slot: 'five-3', file: 'IMG_4076.MP4', start: 52.25, end: 57.4, caption: 'STILL MOVING.', group: 'five', hide: 'right'},
  {slot: 'five-4', caption: 'SEEN FROM THE SIDE.', group: 'five', hide: 'right'},
  {slot: 'five-5', file: 'IMG_4076.MP4', start: 99.8, end: 105.4, caption: 'ONE MORE RUN.', group: 'five', hide: 'right'},
  {slot: 'crowd-1', caption: 'HANDS UP.', group: 'five'},

  {slot: 'duel-1', caption: 'ONE AGAINST ONE.', group: 'one', big: true},
  {slot: 'duel-2', caption: 'AT THE FENCE.', group: 'one'},
  {slot: 'duel-3', caption: 'UP CLOSE.', group: 'one'},
];

// Only for Leen's own films, if one needs it. Example:  'five-2': {caption: 'NEW WORDS.', hide: 'right'}
export const HERS = {
};
