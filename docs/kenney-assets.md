# Kenney asset shopping list

Which free packs from https://kenney.nl/assets to download for each game, and what each pack would replace. Every Kenney asset is CC0 (public domain): no attribution is required, and the game pages will still credit "Art by Kenney".

Pack names are as they appear on kenney.nl. Search for the name on the site. Where this list says **check**, I'm not sure the pack has that item: look at its preview, and if the item isn't there we keep our own version.

## Status (3 December 2026)

**Received** (unzipped in `assets-src/kenney/`, not committed): Animal Pack Remastered, Car Kit, Casino Audio, City Kit (Commercial, Industrial, Roads, Suburban), Furniture Kit, Mini Characters, Nature Kit, Physics Assets, Pirate Kit, Pixel Platformer Farm, Food and Industrial Expansions, Platformer Kit, Playing Cards Pack, Racing Kit, Space Kit, Space Station Kit, Tiny Town, Train Kit, Watercraft Pack.

**Still missing:**
- **The shared set:** UI Pack, Game Icons, Game Icons Expansion, Input Prompts, Kenney Fonts, Interface Sounds, UI Audio, Music Jingles, Particle Pack, Impact Sounds. Without these, menus, buttons, icons and most sounds stay as they are.
- **Pixel Platformer (the base pack):** needed by Trick Floor, Updraft and Past Selves. The expansions alone have no player or ground tiles.
- **Other game packs:** Boardgame Pack (chess pieces, pawns), Puzzle Pack, Tiny Dungeon, Toon Characters 1, Digital Audio, Platformer Pack Redux, Background Elements Redux.

To pack a 3D game's models after changing `game-dev/<slug>/models.json`, run `node tools/pack-models.mjs <slug>`. It needs the packs in `assets-src/kenney/`.

## How to send them

- **Format:** download the full zip. For 3D packs I need the **GLB** files (the zips also have FBX and OBJ). For 2D packs I need the **PNG** files, and sound packs come as **OGG**.
- **Where to put them:** unzip each pack into `assets-src/kenney/<pack name>/` in the repo, or attach the zips here.
- **Size:** I will copy only the files each game actually uses, and shrink them, so the games stay within their download sizes. Don't trim anything yourself.

## 1. Shared by every game (download these first)

One set used everywhere, so all 33 games feel like one site instead of 33 different designs.

| Pack | Used for |
|---|---|
| **UI Pack** | Buttons, panels, sliders, toggles, checkboxes, progress bars: every menu, pause and result screen |
| **Game Icons** and **Game Icons Expansion** | Pause, sound on/off, settings, restart, help, star, trophy, lock, arrows, home |
| **Input Prompts** | Keyboard, mouse, gamepad and touch pictures for the "How to play" screens |
| **Kenney Fonts** | Headings and score numbers in the games (the site keeps its own font) |
| **Interface Sounds** and **UI Audio** | Clicks, hovers, confirm, back, error |
| **Music Jingles** | Short win, lose and level-up tunes |
| **Particle Pack** | Sparks, stars, smoke, flames, magic: hits, pickups and wins in both 2D and 3D games |
| **Impact Sounds** | Hits, thuds, wood, metal and glass for the action games |

## 2. Game by game

### 3D games

| Game | Packs | What they would replace |
|---|---|---|
| **Deep Salvage** | **Pirate Kit**, **Watercraft Kit**, **Nature Kit** | Pirate Kit: shipwrecks, chests, barrels, cannons, coins. Watercraft Kit: the dive boat. Nature Kit: rocks and plants for the reef. Fish, jellyfish, eels, the diver and the glowing cave stay ours (no Kenney 3D sea creatures that I know of: **check**) |
| **Emberfox** | **Nature Kit**, **Platformer Kit** | Trees, rocks, logs, bushes and mushrooms along the trail; coins, platforms and spikes. The fox stays ours (**check** for a fox in Kenney's character packs) |
| **Orbital Salvagers** | **Space Kit**, **Space Station Kit** | The astronaut, cargo crates, station modules, docking bay, rocks and debris. The gas giant stays as our shader |
| **Pinchquake** | Shared UI and **Impact Sounds** only | Its look is voxel, and Kenney's city kits are smooth low-poly, so mixing them would look patchy. Keep the town, replace the UI and smash sounds |
| **Rally Sprint** | **Racing Kit**, **Car Kit**, **Nature Kit** | Racing Kit: barriers, start/finish arch, flags, grandstands, cones. Car Kit: the four cars, which are not real brands, so that's fine. Nature Kit: trees and rocks beside the road |
| **Skyline Transit** | **City Kit (Roads)**, **City Kit (Suburban)**, **City Kit (Commercial)**, **City Kit (Industrial)**, **Train Kit**, **Car Kit** | Every building, road piece, the cars, buses and trains. **The best fit of any game**: these kits are made for exactly this look |
| **Wildfire Command** | **Car Kit**, **Nature Kit**, **City Kit (Suburban)** | Car Kit: fire engines, police cars, buses (**check** for a bulldozer). Nature Kit: forest. City Kit (Suburban): houses. Helicopters and the air tanker stay ours unless a pack has them. Flames from the shared **Particle Pack** |
| **Shadow Protocol** | **Furniture Kit**, **Mini Characters** (or **Blocky Characters**) | Furniture Kit: museum and office rooms (desks, sofas, plants, lamps, shelves, display cases). Characters: the agent and guards. Cameras and lasers stay ours |

### 2D action games

| Game | Packs | What they would replace |
|---|---|---|
| **Mesa Dash** | **Platformer Pack Redux**, **Background Elements Redux** | Sand ground, cacti, rocks and the layered sky. Dusty the dinosaur stays ours |
| **Trick Floor** | **Pixel Platformer**, **Pixel Platformer Industrial Expansion** | Tiles, the flag, spikes, saws, moving and falling blocks |
| **Updraft** | **Pixel Platformer** and its **Farm** and **Industrial** expansions | Tiles, the player, enemies, ladders and hazards, plus backgrounds. The kite stays ours |
| **Past Selves** | **Pixel Platformer**, **Pixel Platformer Industrial Expansion** | Tiles, buttons, levers, doors and lifts. The "ghost" tint on earlier runs stays ours |
| **Hedge Rush** | **Tiny Town**, **Animal Pack Redux** | Tiny Town: hedge, grass and path tiles. Bramble stays ours (no hedgehog). **check** Animal Pack Redux for a fox |
| **Snake** | **Pixel Platformer Food Expansion**, **Animal Pack Redux** | Food to eat; the snake's head (**check** the snake in Animal Pack Redux) |
| **Teacup Waiter** | **Animal Pack Redux** | Percy the penguin (the pack has a penguin). Teacups stay ours |
| **Seesaw Bomb** | **Physics Assets**, **Toon Characters 1** | Wooden plank, supports and the two players. The bomb is in the shared Game Icons |
| **Whack-a-Mole** | **Platformer Pack Redux**, **Impact Sounds** | Grass and dirt holes, bop sounds. The moles stay ours (no mole) |
| **Rock Paper Scissors** | Shared packs only | **check** Game Icons for hand shapes; otherwise ours |

### Board and card games

| Game | Packs | What they would replace |
|---|---|---|
| **Chess** | **Boardgame Pack**, **Casino Audio** | Chess pieces and board, piece-move sounds |
| **Ludo** | **Boardgame Pack**, **Casino Audio** | Pawns, dice, dice-roll sounds |
| **Tilt Four** | **Boardgame Pack**, **Casino Audio** | Discs (chips) and the clack of them landing |
| **Tic-Tac-Toe** | **Boardgame Pack** | X and O pieces |
| **Memory Match** | **Playing Cards Pack**, **Animal Pack Redux** | Card backs and fronts; animals for the pictures |

### Puzzle and word games

| Game | Packs | What they would replace |
|---|---|---|
| **Firebreak** | **Tiny Town** | Trees, houses and burnt ground; flames from the Particle Pack |
| **Rootwork** | **Pixel Platformer Farm Expansion**, **Tiny Dungeon** | Soil, plants and the surface farm; treasure and chests |
| **Shadow Lamp** | **Physics Assets** | Wooden blocks. The lamp and shadows stay ours |
| **Foldline** | **Puzzle Pack** | Tiles for the paper squares |
| **Minefield** | **Puzzle Pack** | Tiles; the flag and mine come from Game Icons |
| **Echo** | **Digital Audio** | Notes for the pads |
| **Math Sprint**, **Next Number**, **Word Guess**, **Word Scramble** | Shared packs only | Buttons, letter and number tiles from the UI Pack; Kenney Fonts |

## 3. Download order

The biggest visible gains, in order:

1. **The shared set** (section 1): changes all 33 games at once.
2. **City Kit (Roads, Suburban, Commercial, Industrial), Train Kit, Car Kit:** Skyline Transit, Wildfire Command and Rally Sprint.
3. **Nature Kit, Racing Kit:** Rally Sprint, Emberfox, Deep Salvage, Wildfire Command.
4. **Pixel Platformer** and its expansions: Trick Floor, Updraft, Past Selves, Rootwork.
5. **Boardgame Pack, Casino Audio, Playing Cards Pack:** the board and card games.
6. **Space Kit, Space Station Kit, Pirate Kit, Watercraft Kit, Furniture Kit, Mini Characters:** the remaining 3D games.
7. Everything else above.

## 4. What I'll do with them

- **3D games:** load the GLB models with three.js and drop the hand-built shapes they replace. Downloads grow by about 30 KB for the model loader plus the models used, and I'll check every game stays within its size budget.
- **2D games:** pack the sprites each game needs into one image.
- **Sound:** replace the code-made effects with the recorded ones, keeping the mute switch.
- **Checks:** rerun each game's bot, the play-flow test and fresh screenshots before pushing.
