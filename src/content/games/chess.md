---
title: Chess
hook: Play a friend on one screen, or Stockfish at five levels, from Beginner to Impossible.
description: "Free chess in your browser: play a friend on one device, or the computer from Beginner to Impossible, where Stockfish plays at full strength."
genre: strategy
origin: original
licence:
  name: "Our own game. The computer opponent is Stockfish, under the GNU GPL v3"
  url: https://www.gnu.org/licenses/gpl-3.0.html
  sourceUrl: https://github.com/nmrugg/stockfish.js
developer: { name: Shortlist }
released: 2026-12-02
updated: 2026-12-03
published: 2026-12-02
engine: Plain JavaScript, chess.js and Stockfish 19 (WebAssembly)
downloadKB: 26
session: 5–40 min
sessionClass: long
players: "1–2"
devices: all
gamepad: false
saves: An unfinished game and your record against each level are saved in this browser
controls:
  touch: Tap a piece, then tap a highlighted square, or drag the piece
  mouse: Click a piece and then a square, or drag it
  keyboard: Arrow keys move between squares, Enter picks up and puts down a piece
contentNotes: None. No timers, no text chat, no purchases.
accessibility:
  oneHanded: true
  withoutSound: true
  withoutColour: true
  withoutTimePressure: true
  notes: Every square can be reached with the keyboard and is read out by screen readers, and moves are announced as they happen
flashingWarning: false
aspect: 1.45
orientation: any
buildVersion: 1
similar:
  - slug: tic-tac-toe
    reason: The same idea in miniature, with a hard mode that never loses either.
  - slug: minefield
    reason: Another calm game of pure logic with no clock.
  - slug: rock-paper-scissors
    reason: A much shorter duel against a computer that learns your habits.
screenshots:
  - src: /media/chess/shot-1.avif
    alt: "Chess: the new game screen, choosing an opponent, a level and a colour"
  - src: /media/chess/shot-2.avif
    alt: "Chess: a game in progress on a green and cream board"
---

A full game of chess with the standard rules: castling, en passant, promotion, and draws by stalemate, repetition, the fifty-move rule or too few pieces to mate.

## Modes

- **Friend:** two players take turns on the same device.
- **Beginner:** a loose computer opponent that grabs pieces and leaves its own hanging. Good for learning how the pieces move.
- **Easy, Medium and Hard:** the Stockfish engine held back to about 1320, 1700 and 2300 Elo, from a casual player to master strength.
- **Impossible:** Stockfish at full strength. It is far stronger than any human player, so expect to lose; a draw is a real achievement. There are no takebacks or hints on this level.

You can play as White, Black or a random colour. On every level except Impossible, Undo takes back your last move and Hint shows the move Stockfish would play.

## Good to know

The board and move rules load in about 26 KB. The Stockfish engine, about 1 MB, downloads in the background while you choose a level, and your browser keeps it for next time. An unfinished game is saved and can be resumed. Your won, lost and drawn record against each level is saved too.

Stockfish is free software by the Stockfish developers, used here in the stockfish.js build under the GNU General Public License version 3. The licence travels with the game, and the source is linked below.

## Sound

The move and capture sounds are from Kenney's Casino Audio, a free pack from kenney.nl released under CC0. They load after your first tap or key press; the check and end-of-game sounds are made by the game.
