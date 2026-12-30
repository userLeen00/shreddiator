// The eight parts of the robot. The facts come from the team's own files. Osama still has to confirm 160 KV, 8,064 and 500 RPM.
// off: where the part floats when the robot is taken apart (x sideways, y up, z front). at: where its dot sits. [title, words] twice.
export const PARTS = [
  {name: 'BASE PLATES', off: [0.05, -0.2, 0], at: [0.2, 0.0, 0.05], facts: [['Hard to tip', 'The heavy parts sit close to the floor.'], ['Same on both sides', 'The mass is spread evenly, so the drive stays steady.']]},
  {name: 'SIDE FRAMES', off: [0.24, -0.03, 0], at: [0.31, 0.06, -0.06], facts: [['Finger joints', 'The plates carry teeth that lock into each other. They line up by themselves and come apart fast for repairs.'], ['Less metal, same strength', 'The triangle windows follow the direction of the stress.']]},
  {name: 'WHEELS', off: [0.42, 0.02, 0], at: [0.23, 0.053, 0.178], facts: [['Flip it over. It still drives.', 'The wheels reach past the body on both faces.'], ['Polyurethane', 'Run by 500 RPM drive motors with programmable controllers.']]},
  {name: 'A FRAME', off: [0.09, 0.2, -0.05], at: [0.078, 0.34, 0.14], facts: [['Two arms, one bar', 'They carry the spinning weapon between them.'], ['Cut like bone', 'The holes save weight up high, where it matters for balance.']]},
  {name: 'THE WEAPON', off: [0, 0.1, 0.36], at: [0, 0.172, 0.222], facts: [['H13 tool steel', 'Chosen to take a hit and give a harder one.'], ['17% of the robot', 'That much of the whole weight is in this one bar.'], ['One hit per turn', 'One striking side, balanced so it spins without shaking.']]},
  {name: 'CHAIN DRIVE', off: [0, -0.02, -0.26], at: [0.036, 0.14, 0.03], facts: [['Weapon motor, 160 KV', 'It has its own speed controller. Top speed: 8,064 turns a minute.'], ['12S LiPo battery', 'Sized to what the robot really uses.']]},
  {name: 'WAFFLE DECK', off: [0.1, 0.17, -0.14], at: [0.2, 0.106, -0.1], facts: [['Thin, but stiff', 'Square pockets are cut into the deck. The ribs between them hold it stiff.'], ['Aluminium', 'With extra armour over the sensitive areas.']]},
  {name: 'WEDGES', off: [0.05, -0.05, 0.34], at: [0.19, 0.03, 0.38], facts: [['Get underneath', 'They are hinged, and slide under the other robot.'], ['Take control', 'Once it is lifted, it is much harder to steer.']]},
];
