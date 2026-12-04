---
title: We'll Be Right Back
order: 2
category: Multiplayer horror-comedy
role: Level & Systems Designer
status: In development
summary: A student-team Unity project where familiar spaces and tools change the way a group explores, cooperates, and takes risks.
question: Can a familiar tool changing its rules create a new team strategy?
focus: [Level design, Systems design, Production]
tools: Unity, design specifications
team: Student team
image: images/wbrb-cover.webp
imageAlt: We'll Be Right Back cover with the game title over a dark classroom and a camcorder-style frame.
imageWidth: 1836
imageHeight: 957
imageFit: contain
imageLabel: PROJECT COVER
imageCaption: Project cover supplied by Chenwei Cui.
visual: photo
accent: '#bddc9d'
evidence: Selected design notes and prototype planning
sections:
  - { id: overview, label: Overview }
  - { id: challenge, label: Design challenge }
  - { id: system, label: Core system }
  - { id: decisions, label: Design decisions }
  - { id: contribution, label: My contribution }
  - { id: iteration, label: Prototype development }
  - { id: production, label: Production approach }
---

<h2 id="overview">Overview</h2>

We'll Be Right Back is a multiplayer horror-comedy project made by a student team in Unity. My work focuses on level and systems design, translating exploration, player interaction and map-generation ideas into implementation requirements.

The project is **in development**, with design work covering anomalies, cooperative interactions, map generation and objective-driven progression.

<figure class="case-figure">
  <a href="../../images/wbrb-gameplay.webp" target="_blank" rel="noopener" aria-label="Open the full-size We'll Be Right Back gameplay screenshot">
    <img src="../../images/wbrb-gameplay.webp" alt="First-person prototype gameplay in a corridor with red ceiling lights, tiled floors, a wheelchair, and an in-game camera and lighting overlay." width="2336" height="1081" loading="lazy" decoding="async" />
  </a>
  <figcaption>Prototype gameplay capture: a corridor with red lighting and the in-game camera interface. Open the image to view it at full size.</figcaption>
</figure>

<h2 id="challenge">Design challenge</h2>

Surprising a player once is easy to describe. Making that surprise change how the group plays is the harder problem.

The anomaly design asks whether a familiar object can acquire a new function that changes team roles, resource use or route choices. Its value should be visible in what players do after the reveal, beyond simply noticing something unusual.

<h2 id="system">Core system</h2>

The core-loop design connects preparation, exploration, collection and objectives with a decision to leave or continue.

<div class="system-flow"><div><span>Prepare</span><p>Gather and choose starting equipment.</p></div><div><span>Explore</span><p>Find resources and pursue objectives.</p></div><div><span>Adapt</span><p>Respond to anomalies and rising threats.</p></div><div><span>Decide</span><p>Continue for rewards or move on.</p></div></div>

A flashlight anomaly provides a concrete systems example. A familiar light can repel a threat or heal another player while consuming a resource. This can create a division of labor: one player keeps a threat away while another carries an object. The notes recommend red and green modes as an initial prototype scope; other colors remain expansion ideas.

<h2 id="decisions">Design decisions</h2>

### Fix what players use to navigate

The December 1 school-generation draft proposes authored layout skeletons with a consistent main route. Side rooms, branches, loops and their contents provide variation. The principle is to keep navigation knowledge useful while changing what the group encounters.

### Randomize contents with guarantees

Rooms provide authored furniture sockets. A seeded process selects item counts, eligible sockets and weighted item pools. Required keys and puzzle items are placed first with guarantees. This turns the intent “make exploration varied” into specific placement rules without risking an unwinnable objective.

### Reward cooperation without a mandatory headcount

The framework favors passing objects, guarding a teammate, shared equipment use and coordinated carrying. The design goal is to make cooperation improve safety or efficiency while preserving the possibility of solo completion.

<h2 id="contribution">My contribution</h2>

My responsibilities cover defining the core loop, coordinating prototype development, and refining gameplay flow into requirements for map generation and player interactions.

<h2 id="iteration">Prototype development</h2>

The anomaly test plan defines three steps: establish normal behavior, introduce a clear change, then let players continue their original goal under the new rules. The planned observation focuses on whether players voluntarily assign lighting and carrying roles after discovering the change.

The October 27 prototype review identified problems with solo heavy-object dragging and overly frequent pipe generation. Later map notes constrain the generation approach and reduce scope to the school first.

<div class="callout"><strong>November prototype status</strong><p>The development notes list networking and voice, pickup/drop, basic map generation, vents, flashlight and bracelet anomaly code, and partial shop functionality.</p></div>

<h2 id="production">Production approach</h2>

The prototype plan sequences integration before expansion across four weekly targets: connect the main flow, add cooperative interactions, introduce representative enemies and anomalies, then integrate a complete segment.

The map refactor also preserves working room-connection and loop-generation algorithms instead of rewriting everything. It separates asset cleanup, generation rules and editor simplification so the team can work against clearer requirements.

<details><summary>Design document references</summary><p>WBRB design notes: anomaly design and test plan on pages 5–9, prototype status and four-week plan on page 11, generation refactor and school layout draft on pages 13–17, and core-loop framework and cooperation on pages 23–27.</p></details>
