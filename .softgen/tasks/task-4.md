---
title: Tambola (Housie/Bingo) Game
status: done
priority: medium
type: feature
tags: [game, tambola, bingo]
created_by: agent
created_at: 2026-05-05T11:25:01Z
position: 4
---

## Notes
Classic Tambola/Housie/Bingo game. Call numbers, mark tickets, claim wins. Support for online multiplayer, offline pass-and-play, and AI opponents.

## Checklist
- [x] Create Tambola game page with ticket grid interface
- [x] Implement ticket generation (15 numbers per ticket, 3 rows × 9 columns)
- [x] Add number calling system with visual display
- [x] Implement ticket marking functionality
- [x] Add win claim system (Top Line, Middle Line, Bottom Line, Full House)
- [x] Validate win claims
- [x] Create number board showing all called numbers
- [x] Add auto-mark feature
- [x] Multiplayer room system (Supabase realtime)

## Acceptance
- Host can call numbers, players mark tickets
- Win validation works correctly for all patterns
- Players can manage game
- Players can mark tickets and claim wins
- Winning patterns are validated correctly