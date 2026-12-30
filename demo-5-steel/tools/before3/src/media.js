// Pictures and films for the workshop, the tunnel and the team. The opening and the fights live in ../clips.js.
// Leen's film names: build-1 to build-8 are the steps, tunnel-1a and tunnel-1b the two pictures of story 1, team-1 the group.
const V = (file, start, end, cap = '', o = {}) => ({file, start, end, cap, ...o}), I = (file, cap = '', o = {}) => ({file, cap, ...o}), S = (file, cap = '') => I(file, cap, {sheet: 1});
export const SHOP = [ // per step: top left, bottom right, and which one a phone shows
  [I('assembly-3.jpg', 'The body on the table'), S('image29.png', 'The whole robot, drawn'), 1],
  [I('assembly-1.jpg', 'Side plates in place'), S('image35.png', 'Side plates, drawn'), 1],
  [S('robot-flipped.png', 'Flipped over'), V('IMG_3973.MOV', 0.3, 3.3, 'Driving outside'), 0],
  [I('assembly-2.jpg', 'Both arms, still loose'), S('image44.png', 'The arms, in blue'), 1],
  [S('image31.png', 'The weapon, drawn'), V('one-hit-test.mp4', 4.6, 7.6, 'One hit on a block'), 1],
  [I('IMG_3934.JPG', 'The robot on the table'), V('IMG_3935.MOV', 63, 66, 'Weapon test in the box'), 0],
  [S('image36.png', 'The deck, in blue'), V('IMG_4006.MOV', 0.2, 2.3, 'Hands on the deck'), 0],
  [S('cad-new-wedges.png', 'The wedges, in red'), V('IMG_3935.MOV', 7.5, 10.5, 'Driving in the test box'), 0],
];
export const STORY = [ // one large picture at each stop. The words are in facts.js, in the same order.
  I('assembly-1.jpg'),
  I('assembly-3.jpg'),
  I('IMG_3934.JPG'),
  V('IMG_3966.MOV', 10, 13, '', {slot: 'tunnel-2a'}),
  V('IMG_3967.MOV', 2.4, 4.1, '', {slot: 'tunnel-4a'}), // stops before a car's number plate can be read
  V('IMG_3936.MOV', 8.3, 10.6, '', {slot: 'tunnel-3a'}),
  V('IMG_4006.MOV', 4.4, 6.2, '', {slot: 'tunnel-5b'}),
  V('robofight-reel.mp4', 6.47, 7.7, '', {slow: 2, slot: 'tunnel-6a'}),
];
export const COUNT = [V('countdown-1.mp4'), V('countdown-2.mp4')]; // wide, and tall for phones
export const PEOPLE = [ // to swap a figure for a photo, see new-people/READ-ME.txt
  ['osama', ['OSAMA', 'BDOUR'], 'Team head'], ['adam', ['ADAM', 'DWEIK'], ''], ['mareya', ['MAREYA', 'KH.'], ''], ['yanal', ['YANAL', 'MEHYAR'], ''], ['omar', ['OMAR', 'ASHHAB'], ''], ['liya', ['LIYA', 'EMAD'], 'Media'], ['ezz', ['ENG. EZZ'], 'Supervisor'],
  ['abedalrahman', ['ENG. ABEDALRAHMAN', 'AMEEN YOUSEF'], 'Support team'], ['leen', ['LEEN', 'SHANNAK'], 'Support team, Media'],
];
export const GROUP = V('IMG_3994.MOV', 1.5, 3.85, 'On the stage, beside the cage');
