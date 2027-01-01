// Demo 6. Every word of the new parts, in one place, so that it is easy to change.
// "check" next to a line means: Leen or Osama still has to say yes to it.
export const MAIL = 'leenshannak00@gmail.com', LEEN = 'https://userleen00.github.io';
export const SPONSORS = [['htu', 'Al Hussein Technical University'], ['joddb', 'JODDB, Jordan Design and Development Bureau'], ['ebtikar', 'Ebtikar AI']];

// THE WEAPON, in slow motion
export const BEATS = {
  open: {title: ['THE WEAPON.'], lead: 'The strongest weapon RoboFight has ever seen.'},                                            // check: Leen's words
  long: {title: ['LONG. THIN.'], lead: 'This side reaches out and lands the hit first.'},
  short: {title: ['SHORT. THICK.'], lead: 'This side carries the weight.'},
  balance: {title: ['PERFECT BALANCE.'], lead: 'Two different sides, one centre.', text: 'Long and thin weighs the same as short and thick. So the centre of mass stays in the middle, and the bar can spin fast without shaking the robot.'},
  energy: {title: ['KINETIC ENERGY.'], lead: 'Spin twice as fast, hit with four times the energy.', text: 'The bar collects energy with every turn. It keeps all of it, until it touches something.', unit: 'turns a minute', top: 8064}, // check: Osama, 8,064
  hit: {title: ['ONE HIT.'], lead: 'It comes up from below.', text: 'The long side comes up under the roof of the other robot, and throws it off the floor.'},
  wide: {title: ['TRY TO FLIP IT.'], lead: 'The base is wide, and the weight sits low.', text: 'Push it, lift it, tip it. It drops back onto its wheels.'},
  king: {title: ['THE KING.'], lead: 'The centre of everything.'},
};

// THE STORY: a pile of pictures, and what they mean. p = names of pictures, in made.json or plus.json
export const STORY = [
  {title: ['IT STARTED WITH', 'ANOTHER ROBOT.'], lead: 'We saw it, and we could not stop thinking about it.', text: 'So we took the idea and made it our own. New wheels, new chains, a stronger body, and a weapon that nobody expected.', p: ['IMG_4107.jpg', 'robot-front-right.png', 'robot-flipped.png']},
  {title: ['ONE BAR.', 'TWO SIDES.'], lead: 'The hard part was the weapon.', text: 'Make one side long, and it pulls the whole robot off balance. So the other side had to be short and thick. It was drawn, changed, and drawn again until both sides agreed.', p: ['plan-bar.png', 'image35.png', 'image44.png', 'image36.png']},
  {title: ['PLATES', 'BECAME A BODY.'], lead: 'Cut it. Slot it. Bolt it.', text: 'Every plate has teeth that lock into the next one. The triangles take weight away, and keep the strength.', p: ['cutting-plate.jpg', 'assembly-1.jpg', 'assembly-2.jpg', 'assembly-3.jpg', 'IMG_3934.jpg']},
  {title: ['TAKE THE', 'TOP OFF.'], lead: 'Steel chains do the hard work.', text: 'Chains carry the power to the wheels, so all four of them push. The big black motor turns the weapon through a chain of its own.', p: ['inside-top', 'inside-front', 'inside-side', 'inside-plate']},
  {title: ['THEN IT MET', 'A STONE.'], lead: 'Everybody stopped to watch.', text: 'A spinning bar stores kinetic energy. The moment it touches the stone, that energy has nowhere to go but out.', p: ['IMG_3936.MOV', 'IMG_3944.MOV', 'one-hit-test.mp4', 'IMG_3943.MOV']},
  {title: ['ONE ROBOT.', 'ONE TEAM.'], lead: 'The robot goes in the boot. The team fits in around it.', text: 'Late nights, red lights, full cars. Nobody built this alone.', p: ['IMG_3979.jpg', 'IMG_4049.jpg', 'night-lights.jpg', 'IMG_4052.jpg']},
  {title: ['THE SLAYER', 'IS HERE.'], lead: 'They were all afraid of it.', text: 'When it rolls into the hall, every other robot has the same problem: how do you get close to that?', p: ['IMG_4005.MOV', 'IMG_4071.jpg', 'IMG_4073.MP4', 'IMG_4006.MOV']}, // check: Leen's words
];

// THE CREDITS, like the end of a film. h = big line
export const CREDITS = [
  {h: ['ROBOFIGHT'], s: 'Amman, Jordan. 3 April 2026.'},
  ['Starring', 'Shreddiator'],
  ['The big fight', 'Five robots, one cage'], ['The duel', 'One on one'],
  {h: ['WINNER OF']}, ['', 'Last Stand'], ['', 'Best Mechanical Design'], ['', 'Highest Combined Score'],
  {h: ['BUILT BY']}, ['Supervisor', 'Eng. Ezz Al-Din'], ['Team head', 'Osama Bdour'], ['The team', 'Mareya Kh.', 'Yanal Mehyar', 'Adam Dweik', 'Omar Al-Ashhab', 'Liya Emad'], ['Support team', 'Eng. Ameen Yousef', 'Aybak Al-Daamsa'], ['Marketing and media', 'Leen Shannak'],
  {h: ['DIRECTED BY'], s: 'Leen Shannak'}, ['Next fight', 'Coming soon'],
];

// THE MAP
export const STOPS = [
  {id: 'home', label: 'HTU Hackerspace', place: 'Al Hussein Technical University, Amman', when: 'Where it was built', text: 'Drawn, cut, bolted and tested here.', pic: 'assembly-2.jpg'},
  {id: 'rf', label: 'RoboFight 2026', place: 'Amman, Jordan', when: '3 April 2026', text: 'Last Stand. Best Mechanical Design. Highest Combined Score.', pic: 'IMG_4079.jpg'},
  {id: 'next', label: 'Next fight', place: 'To be announced', when: 'Coming soon', text: 'The next step is on its way. Come with us.'},
];

export const JOIN = {title: ['PUT YOUR NAME', 'ON THE STEEL.'], lead: 'Sponsor Shreddiator.', text: 'We are students, and we build robots that fight. Parts, machining, travel or funding: all of it brings the next fight closer. Your name goes where everybody looks.'};
// put together on Leen's request: the whole support team in one picture. Ameen and Aybak: roles from Leen, 31 December 2026
export const SUPPORT = [['ameen', ['ENG. AMEEN', 'YOUSEF'], 'Support team'], ['leen', ['LEEN', 'SHANNAK'], 'Marketing and media'], ['aybak', ['AYBAK', 'AL-DAAMSA'], 'Support team']];
