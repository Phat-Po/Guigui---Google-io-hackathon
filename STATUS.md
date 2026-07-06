# GuiGui — Status

## ▲ Current

---

## 2026-07-06 | Locked product direction and prepared MVP execution docs

**Done this session:**
- Updated the mini design pack to lock `guest-first`, `cabinet-first`, and `new-user vs returning-user` home behavior.
- Wrote a functional adjustment spec for the MVP.
- Wrote an implementation batch plan, with `Batch 1: Home State Split` defined as the next execution target.
- Prepared a dedicated handoff doc for the next agent.

**Current state:**
The repo still contains the original MVP behavior. No runtime or UI behavior has been changed yet in this phase. Product strategy is now documented clearly enough to begin implementation without re-deciding onboarding and home-state rules.

**Next steps:**
1. Implement `Batch 1: Home State Split` in the current MVP.
2. Verify empty-cabinet and returning-user home behavior with `npm run lint`, `npm run build`, and manual click-through.
3. After Batch 1 is stable, continue with `Batch 2: Guest-First Entry Rules`.

**Decisions / notes:**
- `GuiGui` is `guest-first` for the MVP, not `login-first`.
- `Explore` is currently secondary and should not lead the next implementation pass.
- Implementation should happen before deep UI polish.

## ■ Milestones

_(empty)_

## ▼ Archive

_(empty)_
