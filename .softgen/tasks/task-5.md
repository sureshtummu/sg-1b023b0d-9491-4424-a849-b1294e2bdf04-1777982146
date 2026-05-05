---
title: Ludo Board Game
status: done
priority: medium
type: feature
tags: [game, ludo, board]
created_by: agent
created_at: 2026-05-05T11:25:01Z
position: 5
---

## Notes
Classic Ludo board game. 2-4 players race tokens around the board. Support for online multiplayer, offline pass-and-play, and AI opponents.

## Checklist
- [x] Create Ludo game page with board interface
- [x] Implement 4-color token system (Red, Blue, Green, Yellow)
- [x] Add dice rolling mechanism
- [x] Implement token movement rules (must roll 6 to start, clockwise path)
- [x] Add capture mechanics (land on opponent to send home)
- [x] Implement safe zones where tokens cannot be captured
- [x] Create multiplayer room system (Supabase realtime)
- [x] Add win detection (all 4 tokens home)
- [x] Implement "roll 6 for extra turn" rule

## Acceptance
- 2-4 players can play simultaneously
- Tokens move following Ludo rules
- Dice rolls are fair and animated
- Token captures and safe zones work correctly