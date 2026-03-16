# iTrade Network Team Review — Frontend Prototype

**Date:** 2026-03-15
**Reviewers:** Pat, Cesar, Elie, Ido
**Artifact:** Negotiations Platform Frontend Prototype
**Context:** Internal review by the iTrade Network team evaluating the frontend prototype against our PRD and demo readiness for sponsor/investor presentations.

---

## Pat — Architecture & Utility Engine

### What captures the vision

The Deal Snapshot Panel is the single most important piece of UI in this prototype. Seeing the utility score, distance-from-goal, and match score rendered live inside a negotiation room is exactly what we described in the PRD. It makes the abstract concept of multi-attribute utility optimization tangible — a sponsor can look at that panel and immediately understand that these agents are not just haggling on price, they are optimizing across a utility surface. That is the story we need to tell.

The Admin Console configuration panel is also well done. Having every PRD parameter exposed — risk tolerances, utility weights, concession strategies, deadline pressure curves — means we can tune the engine live during a demo without touching code. That is critical for credibility.

### Demo readiness

Mostly ready. The Command Center gives a clean operational overview, and the flow from Agent Setup through Matching into Negotiations into Deals is navigable enough that a non-technical audience can follow it. I would be comfortable walking a sponsor through this today with a scripted scenario.

### What's missing for MVP

- **Utility decomposition view.** The snapshot panel shows the composite score, but I want to be able to expand it and see how each attribute (price, volume, delivery window, quality grade, payment terms) contributes to the total utility. Without that, we cannot demonstrate that the engine is doing multi-attribute optimization — it just looks like a single number.
- **Pareto frontier visualization.** Even a simple 2D scatter plot showing the negotiation trajectory relative to the Pareto frontier would be enormously powerful for technical sponsors. This does not need to be in v1 of the demo, but it should be on the roadmap.
- **LLM reasoning trace.** When an agent makes a move, there is no way to inspect why. We need at least a collapsible panel that shows the structured reasoning output from the LLM — what factors it weighed, what strategy it chose, why it conceded or held firm. This is our differentiator.

### Concerns

The configuration panel exposes parameters, but there is no validation or guardrails. A demo operator could set contradictory values (e.g., zero concession rate with aggressive deadline pressure) and produce nonsensical agent behavior. We need sensible defaults and at minimum warnings for conflicting configurations.

---

## Cesar — Seller Agent Strategy & Inventory Pressure

### What captures the vision

The Inventory view being seller-only is correct — that scoping decision shows discipline. The fact that inventory status feeds into the Deal Snapshot Panel during negotiation is exactly the linkage I care about. A seller agent's urgency should be visible: when inventory is high and expiry is close, the UI should communicate that pressure, and the snapshot panel's inventory status indicator does that.

The supervisor controls in the Negotiations view — ranking, structured modification, clarification — are well thought out. In a perishable spot market, the human supervisor needs to intervene fast. Having structured modification rather than free-text ensures the intervention is machine-parseable and can feed back into the agent's strategy without ambiguity.

### Demo readiness

For a demo, this works. The narrative is clear: seller has perishable inventory, agents find matches, negotiations happen with real-time visibility, supervisor can intervene, deals get approved. That is a complete story.

### What's missing for MVP

- **Inventory decay visualization.** The inventory view shows current status, but it does not communicate the time dimension. Perishable goods lose value continuously — I want to see a decay curve or at least a countdown/freshness indicator that makes the urgency visceral. This is the emotional hook of our product.
- **Pressure-to-concede indicator.** In the negotiation room, the snapshot panel should show when inventory pressure is actively influencing the agent's concession behavior. Something like a "pressure level" gauge that a supervisor can see and understand why the agent is becoming more flexible.
- **Bulk inventory actions.** For MVP, a seller with 200 SKUs needs to be able to set strategies at the category level, not item by item. The current UI seems to assume per-item management.

### What delights me

The match score in the Deal Snapshot Panel. Seeing quantified compatibility between a buyer's requirements and a seller's inventory — with the score updating as terms change during negotiation — makes the matching engine feel alive rather than a one-shot filter. That is genuinely compelling.

### Concerns

The Matching Engine view needs to communicate why a match was made, not just that it was made. If a sponsor asks "why did agent A get matched with agent B and not agent C?" we need an answer visible in the UI. Match explainability is table stakes for trust.

---

## Elie — Orchestrator, Coordinator & Registration Atomicity

### What captures the vision

The Agent Setup view with the master/product hierarchy is exactly right. Registration atomicity — ensuring that a master agent and its product sub-agents are created as a unit or not at all — is an infrastructure concern, but the UI correctly reflects the hierarchy. You set up the master, you configure its products underneath, and the whole thing is one coherent entity. That is the mental model we want.

The Negotiations view with live rooms and supervisor controls captures the orchestration model well. Multiple negotiations running in parallel, each with its own state, each supervisable — that is the coordinator pattern rendered visually.

### Demo readiness

The flow is demo-ready with one caveat: the transition from Matching to Negotiations needs to feel more deliberate. Right now it is not entirely clear when a match becomes an active negotiation. There should be a clear "initiate negotiation" moment — either automated with a visible trigger or manual with a button — so the audience understands the state transition.

### What's missing for MVP

- **Agent lifecycle states.** The Command Center shows live status, but I want to see agent state transitions explicitly: registered, idle, matched, negotiating, pending-approval, completed. A simple state badge on each agent would make the orchestration model legible.
- **Concurrent negotiation management.** The UI shows individual negotiation rooms, but there is no view that lets a supervisor see all of their active negotiations at once with comparative metrics. When an agent is in 5 negotiations simultaneously, the supervisor needs a portfolio view.
- **Error and rollback visibility.** If a registration fails atomically, or a negotiation hits an error state, how does the UI communicate that? I see the happy path but not the failure modes. For MVP we need at least basic error states rendered.

### What delights me

The Deals approval pipeline with ranking. The fact that completed negotiations do not auto-close but go through a ranked approval step where the supervisor can compare outcomes and choose — that respects the human-in-the-loop principle without making the human do unnecessary work. The ranking does the heavy lifting; the human makes the final call.

### Concerns

The live status in the Command Center — I want to understand its refresh model. Is it polling, SSE, WebSocket? For a demo it does not matter, but for MVP with real concurrent users, stale state in the Command Center would be embarrassing. We should confirm the real-time strategy before investor demos.

---

## Ido — PRD Ownership, Scope Control & Demo Narrative

### What captures the vision

This prototype covers every major surface from the PRD. Command Center, Inventory, Agent Setup, Matching, Negotiations, Deals, Admin — all present, all navigable. That is a significant achievement. The PRD described an agentic marketplace with human supervision, and this UI delivers that concept in a way that is immediately understandable.

The Deal Snapshot Panel is the centerpiece, and it earns that position. Utility score, distance-from-goal, inventory status, match score — all in one glanceable panel inside the negotiation room. When I walk a sponsor through a live negotiation and they can see these numbers moving in real time as agents exchange offers, that is the moment they understand what we have built. That panel is the demo.

### Demo readiness

We are 80% demo-ready. The remaining 20% is polish and narrative scaffolding:

- The flow needs guided entry points. A sponsor should not land on the Command Center and wonder where to click. We need a demo mode or at least a suggested path.
- The Negotiation Explorer in the Admin Console is powerful but overwhelming for a first viewing. It needs sensible default filters so it shows something meaningful immediately.
- Visual hierarchy in several views could be tightened. The important numbers (utility score, deal value, match score) should be typographically dominant. Right now some views feel flat.

### What's missing for MVP

- **Post-deal feedback loop visibility.** The Deals view has post-deal feedback, which is great, but it is not clear how that feedback influences future agent behavior. Even a simple "this feedback will adjust the agent's strategy for future negotiations" message would close the loop narratively.
- **Demo scenario presets.** For investor presentations, we need the ability to load a pre-configured scenario (agents, inventory, preferences) with one click. Manually setting up agents during a demo is risky and slow.
- **Mobile responsiveness.** Several sponsors will first see this on a phone when we send a link. The current layout will not hold up on small screens.

### What delights me

The supervisor controls in the Negotiations view. Ranking multiple active negotiations, issuing structured modifications, requesting clarification from agents — this is the human-in-the-loop model that differentiates us from pure automation plays. It says: agents do the work, humans make the decisions. That is the right message for our market.

The Admin Console configuration panel exposing all PRD parameters is also a delight. It signals engineering maturity — the system is not hard-coded, it is configurable. Sponsors and technical evaluators will notice that.

### Concerns

Scope creep is my primary concern. Every team member above has asked for additional features, and they are all valid. But we need to ship a demo, not a product. My recommendation is: fix the narrative flow (guided demo path, visual hierarchy, default filters), add agent lifecycle state badges, and add utility decomposition to the snapshot panel. Everything else goes to the backlog.

---

## Overall Team Assessment

### Verdict: Strong foundation, needs targeted polish for demo readiness.

**Consensus strengths:**
- The Deal Snapshot Panel is the UI centerpiece and it works. Every team member called it out positively.
- The PRD surface coverage is complete — no major feature area is missing from the prototype.
- Supervisor controls (ranking, structured modification, clarification) correctly implement the human-in-the-loop model.
- The Admin Console configuration panel demonstrates system maturity and tunability.

**Consensus gaps (prioritized for demo):**
1. **Utility decomposition** in the snapshot panel — show what drives the score (Pat, Ido)
2. **Agent lifecycle state badges** — make orchestration state visible (Elie, Ido)
3. **Demo narrative flow** — guided path, visual hierarchy, default filters (Ido)
4. **Match explainability** — why this match, not just that it exists (Cesar)
5. **Inventory time pressure** — decay/freshness visualization (Cesar)

**Backlog (post-demo, pre-MVP):**
- Pareto frontier visualization
- LLM reasoning trace panel
- Concurrent negotiation portfolio view
- Error/rollback state rendering
- Configuration validation and guardrails
- Post-deal feedback loop visibility
- Demo scenario presets
- Mobile responsiveness
- Bulk inventory actions
- Pressure-to-concede indicator

**Recommendation:** Address items 1-3 from the consensus gaps before the next sponsor demo. Items 4-5 are important but can be narrated around. The prototype is structurally sound — it needs refinement, not rearchitecture.
