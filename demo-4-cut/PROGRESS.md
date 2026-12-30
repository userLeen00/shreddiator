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
