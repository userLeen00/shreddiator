// Every picture and film on the page, in the order you scroll through them.
// I = photo, S = a cut-out on a light sheet, V = film (file, start second, end second).
// blur: boxes [left, top, right, bottom] from 0 to 1. They hide a logo that must not be on the page. Never put one on a face.
const V = (file, start, end, cap = '', o = {}) => ({file, start, end, cap, ...o}), I = (file, cap = '', o = {}) => ({file, cap, ...o});
const LIFT = 'eq=contrast=1.2:brightness=0.03:saturation=1.3', PHONE = 'crop=iw*0.872:ih:0:0'; // PHONE cuts off the like-button of a screen recording

// The fight that shows through the letters at the start
export const OPEN = V('IMG_4011.MP4', 33.3, 37.6, '', {look: LIFT});

const S = (file, cap = '') => I(file, cap, {sheet: 1});
// THE BUILDING: one picture for each of the eight parts, in the order of parts.js
export const SHOP = [
  I('cutting-plate.jpg', 'Cutting a plate by hand'), I('assembly-1.jpg', 'Side plates in place'), V('IMG_3935.MOV', 7.5, 14.5, 'Driving in the test box', {slot: 'build-8'}), I('assembly-2.jpg', 'Both arms, waiting for their place'),
  V('one-hit-test.mp4', 4.15, 7.7, 'One hit on a block', {slot: 'build-5'}), I('IMG_3934.jpg', 'It starts to look dangerous'), I('assembly-3.jpg', 'The body on the table'), I('robot-on-scale.jpg', 'On the scale'),
];

// THE TUNNEL: each chapter has its words, one short line, one large picture that swings down in the middle (hero), and pictures that open out of the walls, two at a time
export const STORY = [
  {title: ['IT ALL STARTED', 'WITH A PLAN.'], line: 'First the ideas. Then the drawings.', hero: I('IMG_4107.jpg', 'The robot as an idea'), wall: [I('plan-bar.png', 'The spinning bar, drawn', {sheet: 1}), S('robot-front-right.png', 'And the robot it became')]},
  {title: ['THE TEAM', 'CAME TOGETHER.'], line: 'One robot. All these people behind it.', hero: I('IMG_4052.jpg', 'Under a tree, the robot in the middle'), wall: [I('team-gloves-robot.jpg', 'Gloves on, around the robot', {blur: [[0.37, 0.245, 1, 0.34]]}), V('IMG_4002.MOV', 0.4, 5.6, 'Sit down, everyone. One photo.')]},
  {title: ['DRAW IT. CHANGE IT.', 'BUILD IT AGAIN.'], line: 'New models, new parts, and back on the floor.', hero: V('IMG_3966.MOV', 12.5, 21.5, 'Open on top, already driving', {slot: 'tunnel-2a'}), wall: [S('image35.png', 'The side plates, drawn'), S('image36.png', 'The deck, in blue'), S('robot-flipped.png', 'Flipped over'), S('image44.png', 'The wedges, in red')]},
  {title: ['THE FIRST', 'HIT.'], line: 'Everybody stops to watch.', hero: V('IMG_3944.MOV', 0.4, 9.4, 'The weapon test, at night', {slot: 'tunnel-4'}), wall: [I('box-red-green.jpg', 'Inside the test box'), V('IMG_3936.MOV', 7.6, 12.6, 'One block. One hit.', {slot: 'tunnel-3a'}), V('IMG_3943.MOV', 0.55, 3.45, 'And then, this'), V('IMG_3973.MOV', 3.8, 8.8, 'Driving it outside', {slot: 'tunnel-4b'})]},
  {title: ['ON THE ROAD.'], line: 'The robot goes in the boot. The team fits in around it.', hero: I('IMG_3979.jpg', 'The robot in the car boot'), wall: [I('IMG_4049.jpg', 'In the car'), I('night-lights.jpg', 'Red lights in the dark'), V('IMG_4057.MOV', 0, 3.7, 'Cases in hand, out of the door'), V('IMG_4020.MOV', 0.2, 3.2, 'The test boxes, seen from the car', {snd: false})]},
  {title: ['INTO THE HALL.'], line: 'No way back now.', hero: V('IMG_4005.MOV', 0, 3.4, 'Two people, one robot', {slot: 'tunnel-6b'}), wall: [I('IMG_4071.jpg', 'In front of the cage'), I('hall-seats.jpg', 'From the seats'), V('IMG_3999.MOV', 0.1, 1.9, 'Hands up'), V('IMG_4073.MP4', 0.3, 7.3, 'The hall turns red')]},
  {title: ['THEY NEVER', 'STOPPED.'], line: 'Hands on the robot, again and again.', hero: V('IMG_4006.MOV', 0.2, 3.6, 'Hands on the robot, one last time', {slot: 'tunnel-5b', blur: [[0, 0.68, 0.42, 0.97]]}), wall: [I('stage-talk.jpg', 'A word on the stage'), V('IMG_4074.MP4', 5, 13, 'On the microphone')]},
];

// THE FIGHTS. The words say only what the film shows.
export const FIGHTS = [
  V('', 0, 0, 'FIVE GO IN.', {file: undefined, slot: 'five-1', look: PHONE, line: 'One drives out.', snd: {file: 'IMG_4076.MP4', start: 9.4}}),
  V('', 0, 0, 'FROM ABOVE.', {file: undefined, slot: 'five-2', look: PHONE, line: 'All five in one cage.', snd: {file: 'IMG_4076.MP4', start: 15.7}}),
  V('IMG_4076.MP4', 52.25, 57.4, 'STILL MOVING.', {slot: 'five-3', look: PHONE, line: 'Hit after hit.'}),
  V('', 0, 0, 'ONE ON ONE.', {file: undefined, slot: 'duel-1', look: LIFT, line: 'Nobody left to hide behind.', snd: {file: 'IMG_4011.MP4', start: 11}}),
  V('', 0, 0, 'AT THE FENCE.', {file: undefined, slot: 'duel-2', look: LIFT, line: 'No room to run.', snd: {file: 'IMG_4011.MP4', start: 17}}),
  V('IMG_4011.MP4', 21.9, 25.4, 'FACE TO FACE.', {slot: 'duel-3', turn: 'left', look: LIFT, line: 'The last run.'}),
];
// The commentators: one long piece of the original sound that fills the hall
export const VOICE = {file: 'IMG_4076.MP4', start: 37.5, end: 93.5};

// THE AWARDS: the names come from the team's own slides, the small line says what the picture shows
export const AWARDS = [
  I('IMG_4079.jpg', "The team's own post. The silver robot wears the crown.", {title: ['LAST STAND']}),
  I('IMG_4067.jpg', 'The flag, the cup, and everyone in one room.', {title: ['BEST MECHANICAL', 'DESIGN'], blur: [[0.417, 0.815, 0.466, 0.868], [0.693, 0.808, 0.712, 0.868], [0.384, 0.965, 0.434, 1], [0.668, 0.95, 0.716, 0.984]]}),
  I('team-stage-flag.jpg', 'On the stage, with the flag.', {title: ['HIGHEST COMBINED', 'SCORE'], small: 'Mechanical and electrical together', blur: [[0, 0, 0.41, 0.155], [0.36, 0.05, 0.445, 0.2], [0.715, 0.06, 0.81, 0.31], [0.785, 0.3, 0.83, 0.56]]}),
  I('award-blurred.jpg', 'On the university stage.', {title: ['HONOURED BY', 'THE UNIVERSITY']}),
];

// THE TEAM, in Leen's order. People in the same [ ] stand together.
// To swap a figure for a real photo, put it in new-people/ with the same short name (see new-people/READ-ME.txt).
export const TEAM = [
  [['ezz', ['ENG. EZZ', 'AL-DIN'], 'Supervisor']],
  [['osama', ['OSAMA', 'BDOUR'], 'Team head']],
  [['mareya', ['MAREYA', 'KH.'], '']],
  [['yanal', ['YANAL', 'MEHYAR'], ''], ['adam', ['ADAM', 'DWEIK'], '']],
  [['omar', ['OMAR', 'AL-ASHHAB'], ''], ['liya', ['LIYA', 'EMAD'], 'Media']],
  [['ameen', ['ENG. AMEEN', 'YOUSEF'], 'Support team']],
  [['leen', ['LEEN', 'SHANNAK'], 'Support team, Media']],
];
export const GROUP = I('IMG_3989.jpg', 'All of them, beside the cage', {blur: [[0.375, 0.19, 1, 0.305], [0.8, 0.56, 0.952, 0.655], [0.045, 0.435, 0.172, 0.55]]});
