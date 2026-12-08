# House Games

Four casino games for [Even Realities G2 smart glasses](https://www.evenrealities.com) — you vs the house.

> **Status:** v0.0.3, parked scaffold. SDK 0.0.16. Not playable or published.

## Scope and Roadmap

Play against the house with imaginary points only, on G2/R1. First milestone:
one complete Blackjack round with the shared launcher, deterministic rules
tests, a simulator flow and a G2/R1 input pass. Video Poker, Three Card
Poker and Roulette follow only once the first game feels good on device.

The simulator smoke only verifies the scaffold opens on the glasses surface.
See [CHANGELOG.md](CHANGELOG.md).

## Games (v1.0 planned)

- **Blackjack** — vs dealer, hit / stand / double / split
- **Video Poker** — Jacks or Better, single hand with discard + redraw
- **Three Card Poker** — fastest rounds in the pack
- **Roulette** — bet on numbers and colors, spin the wheel

## Sibling product

[**Card Pack**](https://github.com/tntpsu/CardPack) shares the platform and has eight playable games. See the [shared style guide](https://github.com/tntpsu/even-card-platform/blob/master/STYLE.md).

## Architecture

This repo holds the House Games `.ehpk` build (package_id `com.philtullai.housegames`). The actual platform code lives in [`even-card-platform`](https://github.com/tntpsu/even-card-platform) and is consumed via `file:../even-card-platform`.

Each game lives in `src/games/<id>/` as a self-contained module implementing the `Game` interface from the platform.

## License

MIT.
