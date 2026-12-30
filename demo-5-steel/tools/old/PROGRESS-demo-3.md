# Demo 3, state on 25 December 2026, 13:40

## Works (checked in a browser, desktop and phone size)
- Builds with `build.sh` / `build.command`. Opens from a double-click in about 1.2 s.
- One full scroll down and back up: no page errors, no missing files, no sideways overflow.
- `tools/cut.mjs` made 64 media packs (13 MB) from the drafts.

## Written, but NOBODY HAS LOOKED AT IT YET (no screenshots taken)
- Opening film, steel drop, cut name: `src/places.js` part 0, `src/main.js` `opening()`, `born`, `cutting()`
- BUILDING plate and pictures in 8 steps: `places.js` part 2, `framed()`, `phase()`
- Tunnel story, 6 beats, ASSEMBLY AND TESTING plate: `places.js` part 3, `main.js` `plan()` (`tun`), `drive`
- Arena ring of 10 screens, built from `clips.js`: `places.js` part 4, `main.js` `plan()` (`fight`), `drive`, `impacts()`
- Team: group poster, 7 empty name tags, group film, support team, last plate: `places.js` part 5, `main.js` `walk`, `teamCam()`
- Plain page without 3D: `index.html`, `main.js` `plain()`

## Left, in order
1. Look at every place on desktop and phone (scripts in the session scratchpad: `s2c.mjs` pictures, `test2c.mjs` full test, `q3.mjs` quick error check). Fix what is hidden, unreadable or false.
2. five-3 and five-5: choose stronger moments from IMG_4076, then check their captions in `clips.js`.
3. Check every caption against its frame. Is the number plate in tunnel-4a (IMG_3967, left edge, about 4.4 s in the source) unreadable?
4. Test the film replacement: `FINISHED=/some/temp/folder ./build.sh` with a copied draft (written, not tested; do not use Leen's folder).
5. Frame times, nav buttons, reduced motion, drag at the end, plain page: `test2c.mjs`.
6. New `assets/still.jpg` (still the picture from demo 2): `still2c.mjs`.
7. Screenshots d-sheet, m-sheet, d-open, d-build, d-tunnel, d-arena, d-team.
8. Stage 2 after Leen has seen stage 1: sound (`incoming/sound/list.json`), achievements, fights so far, battle damage, README.

## Known or likely problems
- On a phone the opening film is turned sideways so it fills the screen whole. It needs a look.
- five-2: a robot is partly behind the steel edge that hides the heart icon.
- Unused old pictures: `src/tex/cap1, cap2, team, name`.

## Update, 25 December, 14:00 (steps 1, 2 and 4 done)
- Looked at everywhere on desktop and phone. Fixed: five-3 and five-5 (new moments); menu covered the tagline; flying parts and plates covered the photos (parts now drop in late, bays are wider apart, `STEP` 9.2); tunnel plate glare; THE TEAM hidden behind heads; edge name tags cut; "Website by" too dark; tight support plate.
- Old versions of the edited files: `tools/before/`.
- Step 3: five-3 (52.25-57.4) and five-5 (99.8-105.4, "ONE MORE RUN.") now come from IMG_4076.
- Tests clean before the sound was added (errors, overflow, menu, up, frame times about 60 fps, reduced motion, plain page).
- Step 5: `src/sound.js` + cue list in `main.js` (`hear`), clips in `assets/sound`. Off until "Sound on". Each cue fires once going forward, nothing going back. Nobody has LISTENED to it yet.
- tunnel-4a now ends at 4.1 s: a car's number plate was readable after that. The draft in Leen's folder still has it. New assets/still.jpg made.
- Left: achievements, fights so far, battle damage, README, film replacement test (FINISHED=), someone listening to the sound.

## Round 2 (after Leen looked), 25 December, afternoon
- Item 1a done: the grey films. Cause: the material kept the photo shader when the film started, so its colours were converted twice (`put()` in `reel.js`).
- First version of items 1 to 6 built and running (about 15:35). Now checking. Old files: `tools/before2/`. New files: `src/facts.js` (words of the bars), `src/bars.js`, `new-people/`. Countdown: `countdown()` in `main.js`, `cnt` in `places.js`. Team: `PEOPLE` in `media.js`.
- Checked 15:37: hover, keyboard and tap on the bars; countdown timing (within 0.02 s), with and without sound, replay, skipping; film colours match the source files.
- Later the same afternoon: on phones the arena films hang higher, so the robot no longer covers them; the Enter buttons also go away in reduced motion. Full test run again on the final build. A photo in `new-people/` replaces a figure (tested with a temporary folder: `PEOPLE=/some/folder ./build.sh`).
- To confirm: 160 KV, 8,064 turns, 12S and 500 RPM came from the coordinator's list. Only 12S was found in the PowerPoint copy.
- Not tested: Safari, a real phone, and nobody has listened to the sound.

## Round 3 (after Leen looked again), 25 December, from 16:20. Old files: `tools/before3/` and `../demo-3-story-v2-backup`
- Step 1 done: new opening. `tools/intro.py` makes the film (fight, people, rewind) and its sound; `play()` and `opening()` in `main.js` run the letters on the film's own clock. Next: step 3, the tunnel story.
- Step 3 done: the tunnel is the people, 7 chapters (`STORY` in `src/media.js`), 7 big and 25 smaller pictures and films. Any picture comes forward with hover, tap or Enter (`forth`, `carry` in `main.js`).
- Step 5 done: countdown is sound only (`countdown()` in `main.js`), the gate opens on "go", the scroll stays free. Next: 4 (check film sound), 2 (building), 6, 7, 8.
- Step 4 done: every film plays its own original sound, one at a time (`film()` in `src/sound.js`). IMG_4020 is silent. Three clips with commercial music are not used.
- Step 2 done: the building is the robot, 8 steps, large picture beside the part and its bar always open under the title.
- Step 6 done: commentators under the whole hall, `COMMENTATOR` on one line in `clips.js` (start and end in seconds). Bigger phone screens, duel films lifted (`LIFT`).
- Step 7 done: WHAT THEY BROUGHT HOME, 5 pictures (`HOME` in `src/media.js`). Names and portraits on the award screen are blurred (`tools/intro.py`).
- Step 8 done: no bar line is cut off (390, 360, 1440 and 1280 wide).
- Round 3 tested in Chrome only. Nobody has listened to the sound yet. Next: Leen's notes.
