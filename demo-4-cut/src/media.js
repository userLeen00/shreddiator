// Every picture and film on the page, in the order you scroll through them.
// I = photo, S = a cut-out on a light sheet, V = film (file, start second, end second).
// blur: boxes [left, top, right, bottom] from 0 to 1. They hide a logo that must not be on the page. Never put one on a face.
const V = (file, start, end, cap = '', o = {}) => ({file, start, end, cap, ...o}), I = (file, cap = '', o = {}) => ({file, cap, ...o});
const LIFT = 'eq=contrast=1.2:brightness=0.03:saturation=1.3', PHONE = 'crop=iw*0.872:ih:0:0'; // PHONE cuts off the like-button of a screen recording

// The fight that shows through the letters at the start
export const OPEN = V('IMG_4011.MP4', 33.3, 37.6, '', {look: LIFT});

// THE STORY: each chapter has big words, one short line, and its pictures
export const STORY = [
  {title: ['BUILT', 'BY HAND.'], line: 'Cut it. Bolt it. Take it apart. Again.', pics: [
    I('cutting-plate.jpg', 'Cutting a plate by hand'), I('assembly-2.jpg', 'Both arms, waiting for their place'), I('assembly-3.jpg', 'The body on the table'), I('IMG_3934.jpg', 'It starts to look dangerous'), V('IMG_3966.MOV', 12.5, 21.5, 'Open on top, already driving', {slot: 'tunnel-2a'})]},
  {title: ['ONE TEAM.'], line: 'One robot. All these people behind it.', pics: [
    I('IMG_4052.jpg', 'Under a tree, the robot in the middle'), I('team-gloves-robot.jpg', 'Gloves on, around the robot', {blur: [[0.37, 0.245, 1, 0.34]]})]},
  {title: ['THE FIRST', 'HIT.'], line: 'Everybody stops. Nobody talks.', pics: [
    V('IMG_3936.MOV', 7.6, 12.6, 'One block. One hit.', {slot: 'tunnel-3a'}), I('box-red-green.jpg', 'Inside the test box'), V('IMG_3944.MOV', 0.4, 9.4, 'The weapon test, at night', {slot: 'tunnel-4'}), V('IMG_3943.MOV', 0.55, 3.45, 'And then, this'), V('IMG_3973.MOV', 3.8, 8.8, 'Driving it outside', {slot: 'tunnel-4b'})]},
  {title: ['ON THE', 'ROAD.'], line: 'The robot goes in the boot. The team fits in around it.', pics: [
    I('IMG_3979.jpg', 'The robot in the car boot'), I('IMG_4049.jpg', 'In the car'), I('night-lights.jpg', 'Red lights in the dark'), V('IMG_4057.MOV', 0, 3.7, 'Cases in hand, out of the door')]},
  {title: ['INTO', 'THE HALL.'], line: 'No way back now.', pics: [
    V('IMG_4005.MOV', 0, 3.4, 'Two people, one robot', {slot: 'tunnel-6b'}), I('hall-seats.jpg', 'From the seats'), V('IMG_4006.MOV', 0.2, 3.6, 'Hands on the robot, one last time', {slot: 'tunnel-5b', blur: [[0, 0.68, 0.42, 0.97]]}), V('IMG_4073.MP4', 0.3, 7.3, 'The hall turns red')]},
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
