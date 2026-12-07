---
title: Ulticause Graph
tagline: Keep asking “Why?” until you hit the root cause, and help build a shared map of explanations.
status: in-development
hosting: external
# Set once the Railway service is reachable, e.g. https://why.jtboylan.io
# playUrl: https://why.jtboylan.io
repoUrl: https://github.com/JTylerBoylan/Why
tech: [Next.js, TypeScript, Postgres, pgvector, Claude API, Railway]
featured: true
---

## How to play

Start from any statement and ask **“Why?”**. You get a handful of possible explanations. Pick the one you find most convincing, then ask “Why?” about *that*. Keep going until there's no deeper reason anyone knows of: you've reached an **ulticause**.

## The shared graph

Every pick is saved into one directed graph of explanations that all players build together. When your explanation matches one someone else already reached, your chain joins theirs, so the graph slowly maps how ideas connect back to their roots. You can explore that graph directly as well as play through it.

## How it's built

- **Claude** proposes candidate explanations and splits compound statements into single claims.
- **Deduplication** keeps the graph clean: statements are embedded locally (MiniLM) and compared with pgvector, and close calls go to a same-claim check by the model.
- **Postgres + pgvector** stores the graph; the app is a Next.js server deployed on Railway.
- Free AI turns are capped per player and per day, and players can bring their own API key.
