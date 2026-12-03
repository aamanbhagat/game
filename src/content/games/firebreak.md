---
title: Firebreak
hook: Cut two trees a turn to steer a wind-blown forest fire away from the village.
description: "An original turn-based puzzle: a wind-driven fire sweeps the forest, and you cut two trees a turn to save every house. A new daily forest, plus practice."
genre: puzzle
origin: original
licence: { name: Our own game }
developer: { name: Shortlist }
released: 2026-12-02
updated: 2026-12-03
published: 2026-12-02
engine: Plain JavaScript
downloadKB: 25
session: 2–10 min
sessionClass: short
players: "1"
devices: all
gamepad: false
saves: "Today's daily forest (you can stop mid-fire and come back), your results for the last 30 days, your current and best streak, your practice forest, the preview setting and the sound setting are saved in this browser"
controls:
  keyboard: "Arrow keys move the cursor, Space marks or unmarks a tree, Enter ends the turn, U undoes a turn, P turns the preview on or off"
  mouse: "Click up to two trees to mark them for cutting, then click End turn"
  touch: "Tap up to two trees to mark them, then tap End turn"
contentNotes: "A cartoon forest fire burns trees, and houses can catch fire if you fail (they turn dark, nobody is shown hurt). No text chat, no purchases, no ads."
accessibility:
  oneHanded: true
  withoutSound: true
  withoutColour: true
  withoutTimePressure: true
  notes: "The fire only moves when you end a turn, so there is no time pressure. Cells to burn next turn are striped as well as tinted, threatened houses get a warning mark, the cursor reads out each square, and reduced-motion settings stop the flicker, smoke and drifting leaves"
flashingWarning: false
aspect: 1.6
orientation: any
buildVersion: 1
similar:
  - slug: minefield
    reason: "Another calm grid puzzle with no clock, where reading the board beats guessing."
  - slug: tic-tac-toe
    reason: "A small board where thinking a turn or two ahead decides the result."
  - slug: chess
    reason: "Turn-based planning against a threat that keeps coming, at whatever pace you like."
screenshots:
  - src: /media/firebreak/shot-1.avif
    alt: "Firebreak: today's daily forest, with a fire at one edge, a village of houses and the wind direction"
  - src: /media/firebreak/shot-2.avif
    alt: "Firebreak: striped squares showing where the fire spreads next, with trees marked for cutting"
---

Firebreak is a turn-based puzzle about a forest fire. A fire has started at the edge of a forest, the wind is pushing it along, and a small village of houses with warm lit windows sits in its way. Each turn you may cut up to two trees, then the fire spreads. Stumps never burn, and neither do rocks, water or meadows, so the trick is to use them to build a firebreak before the flames get there.

## How the fire spreads

The fire follows one simple rule. Each turn, every burning tree sets fire to the next two trees downwind, one tree on each side, and none upwind. It only reaches the second tree downwind if the first one is a tree too, so a single stump, rock or stream stops that jump. Striped squares preview where the fire goes next, taking the trees you have marked into account.

## Par and stars

Saving every house is the goal. Every tree the fire reaches is lost, whether it burns or you cut it, so the best firebreaks are short and early. A solver works out the fewest trees that can be lost while saving the village: that is par. Match it for three stars, or come close for two. You can undo turns as often as you like.

## Daily and practice

The daily forest is the same for everyone on the same date, and a new one grows at midnight. Your result, streak and last 30 days are saved, and the result card gives you a short summary to copy and share. Practice forests never run out: Easy has a small forest and three houses, Medium four and Hard five, with a bigger fire.

## Art and sound

The meadows, trees, felled logs and houses are tiles from Kenney's Tiny Town pack (kenney.nl, CC0); burnt trees and houses are darkened copies of the same tiles. The rocks and water are drawn to match, and the fire is drawn by the game.
