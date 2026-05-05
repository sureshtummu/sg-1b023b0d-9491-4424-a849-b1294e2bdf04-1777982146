---
title: Tambola (Housie/Bingo) Game
status: todo
priority: medium
type: feature
tags: [game, tambola, bingo, party]
created_by: agent
created_at: 2026-05-05T11:25:01Z
position: 4
---

## Notes
Indian Bingo variant. Multiple players (2-10). One host calls numbers, players mark tickets.

## Checklist
- [ ] Create Tambola ticket generator (3x9 grid, 15 numbers per ticket)
- [ ] Implement number caller interface (1-90)
- [ ] Add ticket marking system
- [ ] Create winning patterns (Early 5, Top Line, Middle Line, Bottom Line, Full House)
- [ ] Add claim validation
- [ ] Host controls (start game, call number, verify claims)
- [ ] Multiplayer room with host/player roles
- [ ] Auto-mark option for players
- [ ] Game history and winner announcement

## Acceptance
- Host can call numbers and manage game
- Players can mark tickets and claim wins
- Winning patterns are validated correctly