# RouteWise

RouteWise is a multimodal journey planner for India. It helps travelers compare door-to-door trips, understand the evidence behind each leg, and recover when a connection, pickup, or charging stop falls through.

## The problem

A trip can depend on several independent decisions. A train connection needs enough time to reach the next platform. A group budget depends on the fare for every hired ride. An EV trip needs enough energy to reach a compatible charger and finish with a reserve. Timetables, estimates and missing information often appear side by side, making it hard to tell whether the complete trip is feasible.

RouteWise brings these decisions into a single itinerary. It shows the constraints that matter, identifies information that still needs confirmation, and lets the traveler compare changes before applying them.

## What travelers can do

| Capability | Traveler workflow |
| --- | --- |
| Multimodal planning | Combine supported walking, cycling and road legs with available transit data, hired rides and traveler-reported railway, flight, Metro or ferry commitments. |
| Route comparison | Compare complete options by arrival time, walking, transfers and group cost. Review unknown fares, source dates and accessibility evidence. |
| Connection Guardian | Review transfer time and boarding cutoffs when the relevant stop, pathway and schedule evidence is available. |
| Reachability Explorer | Look for destinations such as railway stations, hospitals, parking and chargers within a routed travel-time or cost limit. |
| EV and Park and Continue | Plan charging, parking and onward travel with a traveler-confirmed battery reserve and charger requirements. |
| What-if and Journey Rescue | Compare a changed deadline, budget or mode. Review recovery options after a missed connection, delayed pickup or charging disruption. |
| Saved trips and navigation | Reopen an itinerary, review instructions and confirm progress through its stages. |
| Multilingual authoring | Prepare supported English, Tamil and Telugu requests for review, including mixed-mode trips and selected follow-up changes. |

Coverage depends on the region and the evidence available for each mode. Hired-ride fares and service commitments can be traveler-reported. Planning screens distinguish those details from provider schedules and mapped infrastructure.

## Architecture

```mermaid
flowchart LR
    Web["Web planner"] --> API["Journey API"]
    Mobile["Flutter app"] --> API
    API --> Options["Journey planning and comparison"]
    API --> Saved["Saved trips, navigation and recovery"]
    Data["Routing, transport and local data"] --> Options
    Data --> Evidence["Source and freshness evidence"]
    Evidence --> API
```

The web client uses **Next.js, React, TypeScript and MapLibre GL JS**. The mobile client uses **Flutter and Dart**. The API uses **NestJS and TypeScript**, with shared schemas and SQLite-backed lifecycle tests. OpenStreetMap-derived regional road routing uses **Valhalla**. **OpenTripPlanner** is used in a separate transit verification lane.

## Engineering evidence

| Verification | Recorded result | Scope |
| --- | --- | --- |
| Production web | **30 of 30** browser fixtures passed on a prior production build | Automated desktop and mobile viewport fixtures |
| Flutter | **123 of 123** host tests passed and analysis reported zero findings on the same validation checkpoint | Host tests and static analysis |
| Road routing | **10 of 10** calls succeeded across two configured regional graphs | Local Valhalla probes for walking, cycling, car and motor scooter |
| Routing response time | **5.3–53.0 ms** across those ten calls | Local engine request and response parsing |

The figures above describe specific, previously verified checkpoints. The latency range comes from ten static-engine calls and is neither a full journey-planning benchmark nor a measure of real travel times. Later changes have focused test evidence and await consolidated acceptance. Independent real-world validation, manual accessibility testing, physical-device acceptance and some regional and commercial integrations are pending.

## Rights and acknowledgements

Copyright © 2026 Kevin Kattakayam. All rights reserved in original RouteWise materials. See [the copyright notice](COPYRIGHT.md) and [third-party acknowledgements](ACKNOWLEDGEMENTS.md).
