# Prospect Seller Reviews — Platform Evaluation

**Date:** March 2026
**Context:** Five prospective seller customers were given a walkthrough and demo of the negotiations platform. Each represents a different segment of the perishable goods market. They were asked to evaluate the platform's value for their operations and provide candid feedback.

---

## 1. Maria Gonzalez

**Background:** Owner of a mid-size organic farm in California (tomatoes, avocados). Sells to restaurants and distributors. Tech-savvy, cares about margins.

### First Impressions

This is the first platform I've seen that actually tries to protect my margins instead of just connecting me to a buyer who will lowball me. The AI negotiation concept is bold — I was skeptical walking in, but the demo changed my mind. The interface is clean and the inventory management feels purpose-built for perishable goods, not just a generic marketplace bolted onto a CRM.

### What I'd Use / What Excites Me

- **AI agent with configurable personality and guardrails** — This is the killer feature. I spend 3-4 hours a day on the phone negotiating with restaurant buyers who all want a discount. If I can set my floor prices and let an agent handle the back-and-forth, that's transformative. I love that I can make the agent more aggressive for high-margin items and more flexible for products nearing the end of their shelf life.
- **Utility curves on product-specific agents** — Being able to express that my willingness to negotiate increases as avocados approach day 5 post-harvest is exactly how I think about pricing. No other tool has captured this.
- **Live negotiation rooms** — The ability to watch negotiations unfold and intervene is a great trust-building feature. I wouldn't use a system where I can't see what's happening.
- **Human approval before deal finalization** — Non-negotiable for me, and I'm glad it's built in.

### Concerns or Blockers

- **Buyer adoption** — The platform is only useful if my buyers are on it. What's the plan to get restaurant purchasing managers and distributor buyers onboard? If I have to convince them myself, that's a problem.
- **Pricing transparency** — I'm nervous that if multiple sellers are on the platform, buyers will be able to comparison-shop my prices against competitors. I need some control over who sees my listings.
- **Data ownership** — My pricing history and deal patterns are sensitive business intelligence. I need clarity on who owns this data and whether it's used to train models that could benefit competitors.
- **Integration with QuickBooks** — I track everything through QuickBooks. If I have to double-enter data, I'll eventually stop using the platform.

### Would She Sign Up?

**Yes, conditionally.** If there's a critical mass of buyers already on the platform (or a credible plan to get them there), I'd sign up tomorrow. The AI negotiation agent alone would save me 15+ hours a week and probably improve my margins by 5-8% by removing emotional decision-making from the process. But without buyers, it's just a fancy inventory tool.

### Feature Requests

1. QuickBooks / accounting software integration for automatic invoice generation post-deal
2. Seasonal pricing templates — let me pre-configure pricing strategies for peak vs. off-season
3. Competitor price benchmarking (anonymized market data) so I can set smarter floor prices
4. Mobile app with push notifications for deals requiring my approval
5. Buyer reputation scores so I can see which buyers consistently honor commitments

---

## 2. Tom Nakamura

**Background:** Operations manager at a large berry farm in Florida. High volume, time-sensitive product. Cares about speed and inventory turnover.

### First Impressions

Speed is everything in berries. Blueberries have a 7-10 day window; strawberries even less. My first question with any new tool is: does it slow me down or speed me up? After the demo, I think this could genuinely speed up our sales cycle. The AI agent concept is interesting, but for me the real value is parallel negotiations — having agents talk to multiple buyers simultaneously instead of our sales team working through a call list sequentially.

### What I'd Use / What Excites Me

- **Parallel AI negotiations** — Today we have 4 salespeople making calls one at a time. If agents can negotiate with 20 buyers simultaneously, we could clear inventory 3x faster. For berries, that's the difference between selling at full price and dumping product at a loss.
- **Master agent + product-specific agents** — I like the hierarchy. Our strawberry pricing strategy is completely different from blueberries. Having separate agents with separate logic makes sense operationally.
- **Deal pipeline visibility** — Right now I'm tracking deals in a spreadsheet that's always out of date. Having real-time visibility into what's being negotiated, what's pending approval, and what's closed would be a massive upgrade.
- **Inventory management with allocation tracking** — We often accidentally oversell because two salespeople promise the same pallet to different buyers. Allocation tracking solves this.

### Concerns or Blockers

- **Speed of the negotiation process** — If a negotiation takes 30 minutes of back-and-forth, that's too slow for berries. I need to know: what's the average time from listing to deal? Can I set a time limit on negotiations?
- **Bulk operations** — We move 50-80 SKUs daily. I need to be able to list, price, and allocate in bulk. If I have to set up each item individually, it won't work at our scale.
- **API access** — We have a warehouse management system (WMS) that tracks our cold chain. I need to push inventory data from our WMS into this platform automatically, not re-key it.
- **Downtime risk** — If the platform goes down during our Tuesday/Thursday peak shipping days, we lose tens of thousands of dollars. What's the SLA?

### Would He Sign Up?

**Yes, enthusiastically — for a pilot.** I'd want to run it alongside our existing process for 4-6 weeks on a subset of products (probably blueberries first). If it can demonstrate faster inventory turnover without increasing errors, I'd push to roll it out across our full operation. The parallel negotiation capability alone justifies the investment.

### Feature Requests

1. Bulk listing and pricing tools — CSV upload, batch price updates
2. API for WMS/ERP integration (push inventory in, pull deals out)
3. Negotiation time limits — auto-accept best offer after X minutes if no deal is reached
4. Shelf-life countdown on listings that automatically adjusts the agent's flexibility
5. Daily summary reports — what sold, at what price, vs. target price, total revenue vs. plan

---

## 3. Sarah Mitchell

**Background:** CEO of a multi-farm cooperative in Oregon (greens, herbs). Represents 12 small farms. Cares about fair pricing and trust.

### First Impressions

I represent 12 small farms, and my job is to make sure they all get fair prices. My first reaction to AI negotiation was concern — will this create a race to the bottom? After seeing how the guardrails work, I'm cautiously optimistic. The fact that I can set hard floors and the human approval step exists gives me some comfort. But I need to really understand the utility curves before I'd be comfortable deploying this for my member farms.

### What I'd Use / What Excites Me

- **Human approval before deals close** — This is essential for a cooperative. I often need to consult with farm owners before accepting non-standard terms. Having a mandatory approval step means I'm never committing someone else's product without their knowledge.
- **Post-deal feedback system** — We've had recurring issues with certain buyers (late payments, rejected loads on arrival). A feedback system that creates accountability is valuable.
- **Inventory management across multiple farms** — Today I manage 12 separate inventories in a shared Google Sheet. Having a proper system where each farm can see their own products and I can see everything would reduce errors significantly.
- **Deal pipeline visibility** — My member farms constantly ask me "what's happening with my product?" Having a transparent pipeline they can check themselves would save me dozens of calls per week.

### Concerns or Blockers

- **Multi-farm account structure** — Can I have one cooperative account with sub-accounts for each farm? Each farm needs to see only their products and deals, while I need a consolidated view. This is a hard requirement.
- **Pricing parity concerns** — If two of my farms grow the same variety of kale, will the AI undercut one to sell the other? I need to ensure the platform doesn't create internal competition within my cooperative.
- **Trust and transparency with AI decisions** — I need to be able to explain to my farm owners exactly why a particular price was accepted or rejected. The AI's decision-making needs to be auditable and explainable, not a black box.
- **Onboarding complexity** — Several of my farm owners are in their 60s and 70s. If the platform requires extensive training, adoption will be low. I need it to be simple enough that they can check the status of their products without calling me.

### Would She Sign Up?

**Maybe, but not yet.** I need to see multi-farm account support before I can seriously evaluate this. If that exists, I'd run a 3-month pilot with our 4 most tech-comfortable farms. The post-deal feedback system and pipeline visibility would provide immediate value even before we turn on AI negotiation. I'd likely phase in the AI features gradually as trust builds.

### Feature Requests

1. Multi-farm / cooperative account structure with role-based permissions
2. Audit trail for every AI decision — why this price, why this counter-offer
3. Consolidated reporting across all member farms (revenue, average prices, buyer mix)
4. Buyer block list — ability to exclude specific buyers from seeing our inventory
5. Price parity rules — ensure the AI doesn't undercut one member farm to sell another's product

---

## 4. James Okafor

**Background:** Supply chain director at a premium produce distributor in Texas. Already uses ERP systems. Wants integration capability.

### First Impressions

I've evaluated a lot of platforms, and most of them want to replace my existing stack. This one seems more like a layer on top — a negotiation and deal-making engine. That's the right approach. My ERP (SAP), my WMS, and my logistics system aren't going anywhere. If this platform can plug into my existing infrastructure and handle the negotiation piece that my ERP can't, there's a real value proposition. But the integration story needs to be rock-solid.

### What I'd Use / What Excites Me

- **AI negotiation with configurable guardrails** — We handle 200+ negotiations per week across our sales team. The cognitive load is enormous and inconsistency is a real problem. An AI agent that applies consistent pricing logic based on our margin targets would reduce variability and improve outcomes.
- **Admin configuration** — Being able to centrally configure agent behavior, approval workflows, and pricing rules is critical for a company our size. I need governance over how negotiations happen.
- **Live negotiation rooms with intervention capability** — I'd use this as a training tool. New sales reps could watch how the AI negotiates and learn optimal strategies. The intervention feature means we can course-correct in real time.
- **Deal pipeline** — Integrating this into our existing Salesforce pipeline would give our leadership team end-to-end visibility from negotiation to delivery.

### Concerns or Blockers

- **Integration capabilities** — I need REST APIs at minimum. Ideally webhook support so I can trigger events in my ERP when deals close. If this is a closed system with no API, it's a non-starter.
- **Enterprise security** — SSO (SAML/OIDC), SOC 2 compliance, data encryption at rest and in transit. These aren't nice-to-haves for us; they're procurement requirements.
- **Scale** — Can the platform handle 200+ concurrent negotiations? What happens under load? I need performance benchmarks.
- **Customization of agent logic** — Our pricing is complex. We have tiered pricing based on volume, relationship length, payment terms, and seasonal factors. Can the utility curves handle multi-dimensional pricing logic, or is it just price vs. quantity?
- **Contractual terms** — We often negotiate payment terms (net 30 vs. net 15), delivery schedules, and quality guarantees alongside price. Can the AI negotiate these non-price dimensions?

### Would He Sign Up?

**Yes, if the integration story checks out.** I'd want to start with an API evaluation — can I push inventory from SAP, pull deal data back, and trigger workflows? If yes, I'd run a controlled pilot on one product category (leafy greens) with a small team. The potential to standardize our negotiation process and reduce the 6-person sales team's repetitive work is compelling. But I won't introduce a tool that creates a data silo.

### Feature Requests

1. Comprehensive REST API with webhook support
2. SSO integration (SAML 2.0 / OIDC)
3. Multi-dimensional negotiation — price, payment terms, delivery schedule, quality guarantees
4. Salesforce integration for deal pipeline sync
5. Custom reporting and data export (CSV, JSON) for BI tools
6. Role-based access control with enterprise-grade permission management

---

## 5. Elena Vasquez

**Background:** First-generation farmer in Washington state. Small operation (5 acres, mixed vegetables), limited tech experience. Needs simplicity.

### First Impressions

I'll be honest — when I heard "AI negotiation agent," I thought this wasn't for me. I sell at two farmers' markets and to a handful of local restaurants. My "negotiation" is usually a text message or a phone call. But watching the demo, I realized this could help me with the part of farming I'm worst at: pricing and selling. I always underprice because I hate negotiating and I don't want to lose a customer. An AI that does that for me? That's appealing. But the platform looks complicated and I'm worried I'd need a computer science degree to set it up.

### What I'd Use / What Excites Me

- **AI agent negotiating on my behalf** — I consistently leave money on the table because I'm uncomfortable asking for what my produce is worth. If the AI can hold firm on fair prices without the emotional stress, I'd finally stop underselling.
- **Human approval before deals close** — This makes me feel safe. I'm not handing control to a robot. I get the final say.
- **Inventory management** — I currently track everything in a notebook. Having a digital system that shows what I have available would be a big step up, even without the AI features.
- **Post-deal feedback** — I've been burned by a restaurant that ordered weekly and then ghosted me mid-season. Being able to see a buyer's track record would have saved me from planting extra specifically for them.

### Concerns or Blockers

- **Complexity** — The interface has a lot going on. Utility curves, master agents, product-specific agents — I don't know what half of these terms mean. I need a "simple mode" that just asks me: what are you selling, what's your minimum price, and how flexible are you? I shouldn't have to understand game theory to use this.
- **Cost** — I'm a small operation. If this platform costs $200/month, it's not viable for me. I need a pricing tier that makes sense for someone doing $3,000-5,000/month in revenue.
- **Internet reliability** — I'm in a rural area with spotty internet. Does this work offline or on mobile with limited connectivity?
- **Who are my buyers on this platform?** — My buyers are local. They're not on platforms like this. Unless there's a way for me to invite them and it's dead simple for them to use too, this doesn't solve my problem.

### Would She Sign Up?

**Not today, but potentially yes.** I love the concept and I genuinely believe the AI negotiation would help me earn more. But the platform needs a simplified onboarding path for small farmers. If there were a "quick start" mode — list your products, set your prices, invite your buyers via text message — I'd try it. Right now it feels built for bigger operations and I'd be lost. I'd also need a free or very low-cost tier.

### Feature Requests

1. "Simple mode" — stripped-down interface for small-scale sellers with guided setup
2. Free tier or micro-farm pricing (under $20/month for operations under $10K/month revenue)
3. SMS-based buyer invitation — send a link via text so my restaurant buyers can place orders
4. Offline capability or at minimum a lightweight mobile experience
5. Plain-language explanations of AI decisions — "Your agent held firm at $4.50/lb because that's above your minimum of $4.00 and the buyer's first offer was too low"

---

## Aggregate Analysis

### Adoption Likelihood

| Prospect | Likelihood | Timeline | Condition |
|---|---|---|---|
| Maria Gonzalez | High | Immediate | Buyer network exists |
| Tom Nakamura | High | 4-6 week pilot | Bulk operations + API available |
| Sarah Mitchell | Medium | 3-6 months | Multi-farm accounts built |
| James Okafor | High | After API evaluation | Integration capabilities proven |
| Elena Vasquez | Low-Medium | 6-12 months | Simplified UX + affordable pricing |

**Overall adoption signal: 3 of 5 prospects would sign up for a pilot within 3 months if key conditions are met.**

### Common Themes

1. **Buyer-side adoption is the #1 concern.** Every prospect asked some version of "but will my buyers be on this?" The platform's value is zero without a two-sided market. This is the single biggest risk to the business.

2. **Human approval is universally valued.** All 5 prospects highlighted the human-approval-before-deal-close feature as essential. This is a trust anchor that should remain prominent and non-optional.

3. **Integration is expected, not optional.** 4 of 5 prospects mentioned needing the platform to connect to their existing tools (QuickBooks, WMS, ERP, Salesforce). A closed ecosystem will limit adoption to only the smallest sellers.

4. **AI transparency and explainability matter.** Prospects want to understand why the AI made specific decisions. "Black box" AI is a deal-breaker, especially for the cooperative model where decisions must be justified to multiple stakeholders.

5. **One-size-fits-all UX will fail.** The gap between Elena (notebook-based tracking) and James (SAP ERP) is enormous. The platform needs tiered complexity — a simple mode for small operations and an advanced/enterprise mode for sophisticated users.

### Critical Improvements Needed (Priority Order)

1. **Buyer acquisition and onboarding strategy** — Without buyers, there is no platform. Consider starting with a buyer-invitation model where sellers bring their existing buyers onto the platform, reducing the cold-start problem.

2. **API and integration layer** — REST API with webhook support is table stakes for mid-market and enterprise sellers. Build this before or alongside the core product, not after.

3. **Multi-entity account structure** — Cooperatives and multi-farm operations are a natural fit for this platform, but require sub-accounts, role-based permissions, and consolidated reporting.

4. **Simplified onboarding for small sellers** — A guided "quick start" flow that abstracts away utility curves and agent configuration behind simple questions ("What's your minimum price? How flexible are you?") would dramatically expand the addressable market.

5. **AI decision audit trail** — Every negotiation decision should be logged with plain-language explanations. This builds trust, enables learning, and satisfies the transparency requirements of cooperatives and enterprises alike.

6. **Mobile experience** — 3 of 5 prospects mentioned needing mobile access. Perishable goods sellers are not at desks — they're in fields, warehouses, and markets.

7. **Tiered pricing model** — A single price point will either exclude small farms or underwhelm enterprise buyers. Consider usage-based or revenue-based pricing tiers.
