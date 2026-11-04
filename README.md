# House Games

Four casino games for [Even Realities G2 smart glasses](https://www.evenrealities.com) — you vs the house.

> **Status:** v0.0.2 (2026-11-03) — scaffold on SDK 0.0.16 / simulator 0.9.5 / CLI 0.2.0 (skips the 0.0.14 / 0.0.15 timer re-fire bug; `tests/sdk-floor.test.ts` guards the pin; `npm run pack` stamps the Even app 2.2.10 floor). Not yet on the hub. Still scaffold only. Builds in Phase D, after [Card Pack](https://github.com/tntpsu/CardPack) ships and proves the [shared platform](https://github.com/tntpsu/even-card-platform) contract. **Not yet playable.**

## Games (v1.0 planned)

- **Blackjack** — vs dealer, hit / stand / double / split
- **Video Poker** — Jacks or Better, single hand with discard + redraw
- **Three Card Poker** — fastest rounds in the pack
- **Roulette** — bet on numbers and colors, spin the wheel

## Sibling product

[**Card Pack**](https://github.com/tntpsu/CardPack) — classic card games (Hearts, Spades, Euchre, Solitaire, Crazy Eights, Cribbage, Gin Rummy) using the same shared platform. Both packs feel like one product family by design — see [`even-card-platform/STYLE.md`](https://github.com/tntpsu/even-card-platform/blob/master/STYLE.md).

## Architecture

This repo holds the House Games `.ehpk` build (package_id `com.philtullai.housegames`). The actual platform code lives in [`even-card-platform`](https://github.com/tntpsu/even-card-platform) and is consumed via `file:../even-card-platform`.

Each game lives in `src/games/<id>/` as a self-contained module implementing the `Game` interface from the platform.

## License

MIT.
