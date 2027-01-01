# Demo 5: steel (demo 3 + demo 4)

Link while the server runs: http://localhost:8793. Built from a copy of demo 4; demos 1 to 4 were not changed.

- Order: start, Building (robot comes apart in the workshop, 8 parts fly home one by one), the tunnel (7 chapters), a long empty road, THE FIGHT gate, the hall (6 fights), WHAT WE BROUGHT HOME title page, awards, team, end.
- `src/world.js`: workshop, tunnel, gate, hall, crowd, 3D pictures (`Shot`, `free()` gives memory back). `src/main.js`: the timeline. `src/media.js`: every picture and caption. `tools/cut.mjs`: prepares media. `tools/old4/`: demo 4 originals.
- Build: `./build.sh fast` (page only) or `./build.sh` (media too).
- Tested 25 Dec 2026 in Chrome at 1440x900 and phone size 390x844: no page errors; one film heard at a time; countdown opens the gate; click to enlarge and close works. Desktop alone, full scroll: about 58 frames a second. Two browsers at once stalled for seconds while the Mac was almost out of memory.
- Not tested: Safari, a real phone, sound by ear.
- Open: crowd in the hall is a guess; consent for names and photos; roles of Adam, Mareya, Yanal, Omar; Osama to confirm 160 KV / 8,064 / 500 RPM; real voice instead of the computer voice.

---

# Older notes, from demo 4

# Shreddiator, demo 4 ("the cut"). 25 December 2026

Local only, not published. The older versions (demo-1, demo-2, demo-3-story and its two backups) were not touched.
Look: double-click `index.html`. Build: `./build.sh` (pictures, films and page) or `./build.sh fast` (page only).

## The journey
Plate cut with fire → robot in the dark, comes apart, 8 parts that explain themselves → story as one straight row → jaws and countdown → 6 fights → 4 awards with the crown → team in Leen's order → "Only one will stand."
The same 3D robot travels through every page.

## Where things are
- `src/media.js`: all pictures, films, captions, awards, team names and order. `src/parts.js`: words about the parts.
- `src/stage.js`: 3D. `src/main.js`: scroll, places, poses. `src/sound.js`: sound. `assets/style.css`: look.
- `tools/music.mjs`: writes the original music. `tools/voice.sh`: the temporary computer voice. `tools/old/`: code of demo 3.
- `new-people/`: real photos of the team go here (see its READ-ME).

## Before it goes public
1. Replace the computer voice (macOS "Daniel") with a real person: `say-name`, `say-five`, `say-stand` in `assets/sound/`.
2. Leen listens to everything once. Loudness was measured, nobody has heard it.
3. Everyone in the photos and on the team page says yes. Real photos instead of the hooded figures.
4. Roles for Mareya, Yanal, Adam and Omar. Mareya's full family name.
5. Osama confirms three numbers in `src/parts.js`: weapon motor 160 KV, 8,064 turns a minute, drive motors 500 RPM. The other session says they come from the Canva style guide, not from the PowerPoint.

## Never show (list from the "Shreddiator rebrand plan" session)
The signed team list, anything about RoboNexus, sponsor and prize amounts, rivals' names or accounts, wiring diagrams, private slides, battery capacity, drive torque, car plates, student names and portraits on the screen in the university award photo, the sound of in-the-cage-reel, robofight-reel and IMG_4051 (commercial music, two with swearing). The deathroll-* pictures show the other robot.
Use the covered copies: `night-lights.jpg` and `award-blurred.jpg` in `incoming/photos`.

## Two sessions share this folder (25 December 2026)
Sessions: "Shreddiator rebrand plan" (made demo 1 to 3) and the Hackerspace session (made demo 4).
- Only one session edits at a time: the one Leen is talking to. Before editing, read this section. If "Editing now" names the other session, ask Leen first.
- After each round, add one line under "Log": date, which session, what changed, what is left.
- Never edit `assets/app.js` or `src/made.json` by hand: the build writes them. Change `src/`, `tools/` or `assets/style.css`, then `./build.sh fast`.
- Before a big change, copy the folder to a new name. Do not publish or upload without Leen's yes.

Editing now: nobody

### Log
- 25 Dec, Hackerspace session: demo 4 built and tested. Waiting for Leen's notes.
- 25 Dec, Hackerspace session: checked demo 4 against the never-show list. Plate, award screen, cheque amounts and rivals' accounts are covered; none of the listed reels, sounds or deathroll pictures is used. Site not changed.
- 31 Dec, cloud session: demo 6 "the King" made from a copy of demo 5 (demo 5 not touched), from Leen's voice note. New: `src/words.js` (all words), `src/scenes6.js`, `src/plus.json`, `tools/add6.py`. Raised steel name at the start, sponsors, weapon film in slow motion, new weapon shape (long and thin, short and thick), story as piles of pictures you hover, RoboFight end credits, map, support team together, sponsor page, robot turning in front of the big name, orange chain. The walking tunnel is gone.
- Left for Leen: name of the robot that inspired it, the next fight (the map says "To be announced"), "strongest weapon RoboFight has ever seen", 8,064 turns a minute (Osama), Aybak's role, the ebtikar ai name and logo (read from the front plate). Photo 3 of 5 was not used whole because a face shows behind the glass.
- 31 Dec, cloud session, round 2 from Leen's notes: RoboFight moved near the start (after the sponsors); Build goes softly into the weapon film (the robot runs, stops, the lights and the shape of the picture change, no cut); the hit is filmed from behind Shreddiator; no crown in "What we brought home", the robot drives in and the lamps come on; all sounds rebuilt (`src/sound.js`, `tools/sounds.py` -> `assets/sounds.js`): they start on the exact moment, wheels and weapon follow the real speed; "made by" small under the name; one Leen Shannak at the end; sponsor page shows the three logos; ebtikar logo redrawn from the front plate (`tools/ebtikar.py`).
- 31 Dec, cloud session, round 3: RoboFight is back after the story (Leen: leave the fight as it was). The long steel road (`road` in src/main.js) is back before the gate and the 5-4-3-2-1 countdown, without pictures on its walls. The one-hit camera starts behind Shreddiator, curves around its side and comes close for the hit. Still to decide with Leen: a better place for the credits (built by, directed by).
- 31 Dec, cloud session, round 4: the hit is believable now. The other robot is tall and its roof sticks out in front. The long tip comes up under that roof, pushes it, the front wheels leave the floor first, then it flies. The long side of the weapon is thicker (0.026 to 0.039, only in the 3D model, not a measured number).
- 1 Jan, cloud session: Osama's real photo (from Leen) replaces the hooded figure, cut out, with a dark shadow behind. Omar Musa and Lina are DeathRoll, so they are only on that site; Omar Al-Ashhab here is another person and keeps the hooded figure.
- 1 Jan, cloud session: Leen's real photo is in the support team, same style as Osama's.
