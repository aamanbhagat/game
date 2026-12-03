---
title: Orbital Salvagers
hook: Tether drifting cargo above a gas giant and tow it home. Real momentum, no friction.
description: "Orbital Salvagers is a zero-gravity physics puzzle: fly a jetpack salvager, tether drifting cargo and tow it into your ship before fuel and air run out."
genre: puzzle
origin: original
licence: { name: Our own game }
developer: { name: Shortlist }
released: 2026-12-02
updated: 2026-12-02
published: 2026-12-02
engine: Three.js (WebGL)
downloadKB: 195
session: 2–6 min
sessionClass: medium
players: "1"
devices: all
gamepad: true
saves: Your stars for each contract, unlocked contracts, best Salvage Run, flight mode and the sound setting are saved in this browser
controls:
  keyboard: "WASD or the arrow keys thrust; X or Space brakes; F tethers the container you aim at or the nearest one; R lets go; Q and E reel in and out; C fires a push charge; T sends the tug drone; P pauses; M turns sound on or off"
  mouse: Aim with the pointer and click a container to tether it
  touch: Your left thumb thrusts; tap a container to tether it; Release, Brake and tool buttons sit on the right
contentNotes: "Mild peril in space. Live cables zap you and solar flares cost air, shown with sparks and an orange glow. Running out of air or fuel ends the contract. No blood, no text chat, no purchases."
accessibility:
  oneHanded: false
  withoutSound: true
  withoutColour: true
  withoutTimePressure: false
  notes: Your air is a timer and solar flares come on a countdown. Assisted mode brakes for you when you let go of the controls and gives you more air. Reduced-motion settings stop the title animation
flashingWarning: false
aspect: 1.6
orientation: any
buildVersion: 1
similar:
  - slug: shadow-lamp
    reason: Another puzzle about light and shadow, solved by moving things into place.
  - slug: past-selves
    reason: A physics-flavoured puzzle where careful timing and planning win each room.
  - slug: deep-salvage
    reason: Our other salvage game, diving shipwrecks for treasure while your air runs down.
screenshots:
  - src: /media/orbital-salvagers/shot-1.avif
    alt: "Orbital Salvagers: the title screen, with the salvage ship above a banded gas giant"
  - src: /media/orbital-salvagers/shot-2.avif
    alt: "Orbital Salvagers: the suited salvager flying out from the ship toward a drifting crate"
---

Orbital Salvagers is a physics puzzle in zero gravity. You are a salvager in a jetpack suit, working the wreckage that drifts in orbit around a huge banded gas giant. Your job is to bring every container home to your ship.

## How it works

Your jetpack changes your speed, and nothing slows you down again unless you thrust the other way. Fly to a container, fire your magnetic tether at it and tow it back. Heavy cargo swings on the line and drags you about, so plan your turns and brake early. Pull it into the blue tractor beam in front of the ship's bay, let go, and the beam draws it in. Fuel and air are limited.

There are 24 contracts in four sectors, each a hand-made puzzle with a gentle climb in difficulty. Station arms sweep round, drifting scrap bounces off everything, seed capsules crack if they hit anything hard, live cables zap you and burn through tethers, gas vents push things about, and solar flares force you to hide in a shadow when the countdown runs out. As you go you get a second tether, a winch, a push charge and a tug drone that hauls cargo home on its own.

Each contract gives a star for saving all the cargo, one for using no more fuel than par and one for beating the par time. Salvage Run is an endless chain of new, seeded fields that get busier as you go.

- **Assisted:** the suit brakes for you when you let go of the controls, and your air lasts longer.
- **Pure Newtonian:** every bit of momentum is yours to manage.

The salvager, containers, rocks, debris, girders, the tug drone and the station modules on your ship are 3D models from Kenney's free Space Kit and Space Station Kit (kenney.nl, CC0); the gas giant, effects, sounds and everything else are made in code. If your device struggles, the game lowers its own detail to stay smooth. Built with the three.js library (MIT licence).
