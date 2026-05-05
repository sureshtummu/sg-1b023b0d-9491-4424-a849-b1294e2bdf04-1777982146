---
title: Multiplayer & Matchmaking System
status: todo
priority: high
type: feature
tags: [multiplayer, realtime, backend]
created_by: agent
created_at: 2026-05-05T11:25:01Z
position: 8
---

## Notes
Core multiplayer infrastructure using Supabase realtime. Room creation, joining, matchmaking, and game state synchronization.

## Checklist
- [ ] Set up Supabase tables (games, game_players, game_states)
- [ ] Create game room component (create/join interface)
- [ ] Implement invite code system (6-digit codes)
- [ ] Add matchmaking queue for random games
- [ ] Create real-time game state synchronization
- [ ] Add player presence (online/offline status)
- [ ] Implement turn notifications
- [ ] Add chat system for games
- [ ] Connection handling (reconnection, player disconnect)

## Acceptance
- Players can create and join game rooms
- Game state synchronizes in real-time across clients
- Invite codes work for private games