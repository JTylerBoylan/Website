---
title: Setback
tagline: Our family card game, rebuilt for the browser. Two partnerships bid, name trump and race to 21.
status: live
hosting: external
playUrl: https://setback.jtboylan.io
repoUrl: https://github.com/JTylerBoylan/SetbackProject
tech: [React, Vite, Tailwind, TypeScript, Fastify, Socket.IO, Postgres, Railway]
thumbnail: ../../assets/games/setback/table.png
featured: true
---

## How to play

Four players sit in two partnerships, partners across from each other. The deck is a standard 52 plus **one Joker**, and everyone gets 6 cards, with 6 more face down in the **kitty**.

- **Bid.** One round of bidding, from 1 to 6 or **6-and-Out**. The high bidder takes the kitty and names trump.
- **Discard.** Everyone throws away their non-trump cards and is dealt back up to 6. Trump runs Joker, A, K, Q, J, off-jack (the other Jack of the same color), then 10 down to 2.
- **Play.** The bidder leads trump. Follow suit if you can, but trump can always be played. The highest trump takes the trick.
- **Score.** Each hand is worth 6 points: High, Low, Jack, Off-Jack, Joker and Game. Make your bid and you keep what you took; miss it and you're **set back** by the bid. First team to **21** wins.

## Playing online

Create a private room, share the short code with family, and pick seats. Bots fill any empty seats, so 2 or 3 people (or just you) can still play. If your phone drops or you refresh, you land back in your seat with your hand.

## How it's built

- **Rules engine**: a pure, deterministic TypeScript reducer, fully tested, shared by the server and the client so illegal cards are greyed out.
- **Server**: Fastify + Socket.IO, authoritative and hiding private information. Each player only ever sees their own hand.
- **Client**: React + Vite + Tailwind, mobile-first and made for phones held in portrait.
- **Persistence**: game state is saved to Postgres after every move, so games survive restarts and redeploys on Railway.
