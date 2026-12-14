# GRAMMAR WAR - learn English by tactics: 72 words, 36 verbs, 48 sentences, 24 maps, 18 punctuation relics, 24 adjectives, 94 grammar rules, 6 lessons

**The sentence is the weapon: word order decides who burns, so grammar is tactics.**

Units are words. Word order decides the action: **Knight burns Bridge** is not **Bridge burns Knight**. Inversion swaps actor and target, passive voice changes who receives the action, a question reveals the forecast, and negation cancels the blow into a shield.

Build a subject-verb-object sentence, add adjectives in English order, end it with punctuation, read the PLAN, then commit. The game teaches vocabulary, adjective order, punctuation, and sentence structure through turn-based tactics.

Play offline from `game/index.html` through any static server. No network requests.

[![make.fun](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)
[![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/septiadini1996-sudo/grammar-war-tactics/rank.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600/leaderboard)
[![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/septiadini1996-sudo/grammar-war-tactics/reward.svg)](https://make.fun/bounty/best-turn-based-tactics-game-20261213-1600)

## Catalogue

72 words · 36 verbs · 48 sentences · 24 maps · 18 punctuation relics ·
24 adjectives (four in each English order slot: opinion, size, age,
color, material, purpose) · 94 named grammar rules scoring every
sentence · 6 grammar lessons. The codex shows all seven catalogue
pages in full; cover, menu and codex print the same counted line.

## What changed in the slim-top and main menu pass

- The three stacked rows above the board are gone. One thin strip now
  carries the small title plus the full catalogue and the run numbers
  (Map, Turn, Ink, Score) on a single line.
- The enemy forecast no longer owns a separate panel: it rides inside
  the dominant PLAN banner as a small dark pill, beside the sentence,
  its inversion and the damage pill.
- A complete main menu lives in its own module,
  `game/src/render/draw-main-menu.js`: title, the inversion stakes,
  the full catalogue, PLAY or CONTINUE, CODEX, LEDGER, HOW TO PLAY
  with the grammar lesson, and the sound toggle. The game boots into
  the gameplay cover; the menu opens from the MENU button on it.
- A visual-extreme finish lives in `game/src/render/visual-extreme.js`:
  golden-hour light from one sun, contour soil, brass studs, a lit gold
  rim trace and a cinematic vignette. The cover stays slim.

## What changed in the slim-side board and ground pass

- Side panels cut down: a thin turn-order strip on the left, one small
  word card on the right with meaning, HP, move, range, power and target,
  small CODEX and LEDGER buttons, and the full catalogue in one line
  across the top strip. Open soil shows around both panels.
- The trapezoid board grew wider and heavier: thick wooden rim with
  grain, plank seams, double gold inlay, brass corner studs, engraved
  coordinates on every rim, a dark board face dropping to the soil, and
  a long soft shadow thrown down-left from the top-right sun.
- Tiles shade from sunlit corner to shaded corner with carved bevels and
  a clean grid, so terrain reads at thumbnail size.
- The ground is a full perspective field: mown contour stripes, three
  dirt paths meeting the board, hundreds of grass blades and foreground
  tufts that grow toward the viewer, stones and blooms with shadows,
  sun glow and a soft vignette. Negative soil stays clean around the
  board so the words own the frame.

## What changed in the extreme visual pass

- Slim cover: one PLAN banner with the four voices, one enemy forecast,
  and a single command strip that shows one palette at a time — VERBS,
  ADJECTIVES or RELICS — beside a large MOVE and COMMIT. No button wall.
- The trapezoid board owns the frame between a slim turn-order roster and
  a word card that teaches the selected word's meaning.
- Extreme ground: soil contour bands, a dirt path, perspective grass,
  stones and blooms, sun rays from one top-right sun, carved tile bevels,
  larger cel-shaded units on plinths with pulsing selection auras.

## What changed in the big polish

- Premium trapezoid board on open ground: wooden rim, one sun, cel-shaded
  units standing on team plinths, detailed meadow, forest, river, hill and
  gate tiles.
- Feel: sentence beams carry the verb across the board, damage bursts,
  floating HP numbers, screen shake, move trails, shield rings, victory
  banner, and layered sentence sounds.
- Catalogue codex with seven full pages: all 72 words, 36 verbs with effect
  and power, 48 sentences, 24 maps with terrain and foe counts, and 18
  punctuation relics with ink costs.
- Six rotating hero squads and fifteen foe words, so maps field different
  armies; six synergy rules reward element, home terrain, textbook order,
  bold wordplay, comebacks and ink economy.
