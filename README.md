# RouteWise

**Multimodal journey planning for India, with the evidence behind every leg.**

![Web — Next.js](https://img.shields.io/badge/Web-Next.js-172554?style=flat-square&logo=nextdotjs&logoColor=white)
![Mobile — Flutter](https://img.shields.io/badge/Mobile-Flutter-075985?style=flat-square&logo=flutter&logoColor=white)
![API — NestJS](https://img.shields.io/badge/API-NestJS-9F1239?style=flat-square&logo=nestjs&logoColor=white)
![Language — TypeScript](https://img.shields.io/badge/Language-TypeScript-1D4ED8?style=flat-square&logo=typescript&logoColor=white)

[Capabilities](#capabilities) · [Modes and coverage](#modes-and-coverage) · [Data integrations](#data-integrations) · [Architecture](#architecture) · [Application walkthroughs](#application-walkthroughs) · [Engineering evidence](#engineering-evidence) · [Development status](#development-status)

![RouteWise planner showing an earlier routed Coimbatore journey](docs/coimbatore-journey.png)

*Historical application capture from the Coimbatore pilot. Valhalla computed the route alternatives on an admitted regional road graph. The basemap is partial and credited to © OpenStreetMap contributors.*

## Run the portfolio demo

The standalone TypeScript example illustrates one passenger constraint: a connection must leave enough time to walk and board, and missing path evidence remains unknown. It uses synthetic minutes and no APIs, application source, credentials or datasets. With Node.js 22.18 or later:

```sh
npm ci --ignore-scripts
npm run typecheck
npm test
```

The demo covers the exact cutoff, a missed connection, unknown walking time, a departure that already left, and invalid inputs.

## The problem and the approach

A station may be nearby on a map, yet difficult to reach before boarding. An apparently affordable trip can have an unknown fare. A fast driving route can leave too little charge for the next stop. These problems only become visible when the legs are considered together.

RouteWise builds a door-to-door itinerary around the traveler’s constraints, then shows which options meet them and which details still require confirmation. It brings route comparison, scheduled connections, EV and parking planning, and saved-journey recovery into the same web and Flutter experience.

## Capabilities

| Capability | What the traveler can do |
| --- | --- |
| Door-to-door and intercity planning | Plan first- and last-mile access, connect dated departures, add intermediate visits with time windows, and compare return options. |
| Journey comparison | Compare duration, transfers, walking, group cost and outdoor conditions. Review modeled estimates, missing charges and accessibility evidence before choosing. |
| Transport discovery and ticket handoffs | Find relevant regional operators and reviewed boarding and alighting points. Where supported, open an official ticketing channel or compare traveler-entered hired-ride quotes. |
| Smart Departure and outdoor comfort | Compare departure windows and eligible alternatives using modeled temperature, humidity, shaded heat index, rain and wind. Suitable routed cycling and two-wheeler stages can show headwind, tailwind and crosswind. |
| Journey Guardian | Review boarding cutoffs, transfer buffers and applicable on-demand warnings for remaining stages. |
| Multi-stop | Compare feasible journeys with timed required visits, including whole-journey budget and modeled EV reserve checks. |
| Smart Reachability Explorer | Find destinations by routed travel limits, such as a railway station within 20 minutes or parking within a group budget. |
| EV and Park and Continue | Check modeled battery reserve at required stops, review compatible charging evidence, and plan parking, onward travel and vehicle retrieval. |
| What-if and Journey Rescue | Compare a different deadline, budget or travel mode. Review a proposed replacement after a disruption while keeping applicable tickets and required visits. |
| Saved journeys and navigation | Reopen trips, confirm departure and arrival, check upcoming boarding readiness, and review offline copies. An optional one-time device location check shows straight-line proximity to a saved boarding point or stage endpoint. |
| Multilingual travel assistant | Turn supported English, Tamil and Telugu requests into a journey draft. Confirm exact places, service details and missing constraints before planning. |

## Modes and coverage

A 38-mode transport taxonomy gives the planner a consistent way to describe transport options. Reviewed operator guidance spans Hyderabad, Coimbatore and Kochi. Each region has its own routing, service and booking coverage.

| Mode | Available evidence and planning scope |
| --- | --- |
| Walking, cycling, private car and motor scooter | Routed on configured regional road networks. Native car routing returned geometry in Hyderabad, Coimbatore and Kochi in the December 29, 2026 verification. |
| City bus | Bounded Hyderabad planning where an eligible timetable and exact stops have passed the applicable checks. |
| Taxi, auto-rickshaw and bike taxi | Supported ground stages with traveler-entered pickup waits and group quotes, including connections to eligible scheduled services. |
| Railway, flight, Metro, intercity bus, ferry and Water Metro | Terminal discovery and dated traveler-reported commitments where supported. The planner checks ground access, onward travel and boarding constraints. |
| EV, parking and onward public transport | Modeled battery and charging constraints, mapped parking evidence, and onward legs where suitable routes or schedules are available. |

Coverage varies by region, mode and source date. A mapped terminal establishes its location. Scheduled departures, platform access, live fares, availability and bookings each require their own evidence.

## Data integrations

| Data | Application use |
| --- | --- |
| [OpenStreetMap](https://www.openstreetmap.org/copyright) | Regional road graphs and mapped facilities, including terminal, parking, fuel and charging leads. Mapped records carry their own source limits. |
| [TGSRTC](https://www.tgsrtc.telangana.gov.in/open-data) | Reviewed stop and timetable references for the Hyderabad pilot. Scheduled journey search requires an admitted timetable, current service evidence and exact stops. |
| OurAirports, DataMeet and GeoNames | Geographic references for airport, railway and postal discovery. |
| [Hyderabad Metro](https://hmrl.co.in/) | 3,192 reviewed directed fare pairs for eligible exact endpoints. Operating schedules have separate admission requirements. |
| [NOAA Global Forecast System via NOMADS](https://nomads.ncep.noaa.gov/) | Opt-in modeled forecasts for covered journey stages and departure times. A December 29, 2026 development run validated four forecast times and sampled Hyderabad, Coimbatore and Kochi. The local consumer withheld results outside the grid and at expiry. |
| [Tamil Nadu Official Gazette](https://stationeryprinting.tn.gov.in/extraordinary/2026/466_Ex_II_2_2026.pdf) | Development-branch web and Flutter planners show attributed Coimbatore auto-rickshaw fare guidance for reviewed endpoints and dates. Trip quotes and strict budget checks use separate fare evidence. |
| [Open Charge Map](https://openchargemap.org/) | Development-branch charger discovery and direct lookup recheck equipment expiry on every request, including on a warm index. Charger availability and pricing require separate evidence. |

The development inventory records **39 dataset releases** and **six additional catalog bindings** to reviewed sources or providers. **Nine restored artifacts** passed integrity checks, covering an ordered Hyderabad Metro reference, fallback elevation grids and reviewed Coimbatore charger equipment. The Metro reference identifies ordered station patterns. Current departures, directed transfers and accessibility require separate evidence.

The provider inventory covers **11 external providers and 22 capabilities**. Its evidence categories are **15 controlled, 3 historical, 2 reference-only and 2 unverified**. The NOAA refresh separately demonstrated live source intake and local consumption in development.

## Architecture

```mermaid
flowchart LR
    Web["Web planner"] --> API["Journey API"]
    Mobile["Flutter app"] --> API
    API --> Plan["Plan and compare journeys"]
    API --> Trips["Saved trips, navigation and recovery"]
    Sources["Road networks, timetables and local data"] --> Plan
    Plan --> Evidence["Route, cost and source evidence"]
```

| Layer | Technology |
| --- | --- |
| Web | Next.js, React, TypeScript and MapLibre GL JS |
| Mobile | Flutter and Dart |
| Services | NestJS, TypeScript, shared schemas and SQLite-backed lifecycle verification |
| Routing | Valhalla for regional road routing and OpenTripPlanner in a separate transit verification lane |
| Verification | Playwright browser fixtures, Flutter host tests, and compiled API and disposable HTTP tests |

## Application walkthroughs

These workflows were exercised in automated application or service fixtures using controlled schedules, fares or route responses.

1. **Plan, then recover.** Save a dated transit trip, report a missed departure, and review a replacement before confirming it. Applicable protected ticket commitments stay visible during the review.
2. **Check EV range across stops.** Add a required visit and a traveler-reported charging stop. Review modeled energy, charging time and the remaining reserve. Review charger access and compatibility before relying on the stop.
3. **Find a reachable destination.** Check railway stations under a travel-time and group-budget limit, then send a matching result into the planner.

## Engineering evidence

| Verification | Recorded result | Scope |
| --- | --- | --- |
| Connected web road planning | **2 of 2** Chromium journeys passed | December 29, 2026 matched build, desktop and 390 px mobile, Charminar to Secunderabad Junction |
| Native regional road routing | **3 regions** returned graph-identified car routes with geometry | December 29, 2026 matched build, Hyderabad, Coimbatore and Kochi |
| Earlier production web | **30 of 30** browser fixtures passed | Earlier production build, desktop and mobile viewports |
| Flutter | **123 of 123** host tests passed, with zero analysis findings | Earlier validated checkpoint |
| Backend | **57 of 57** regression commands passed | Later local run of compiled suites and disposable HTTP checks, including ownership and share revocation |
| Regional road routing | **10 of 10** local route queries passed | Hyderabad and Coimbatore probes spanning walking, cycling, car and motor scooter |
| Local routing response time | **5.3–53.0 ms** across those ten queries | Static road-engine requests, including response parsing |
| Constrained EV planning | **0 → 1** feasible plans, with **two** stage requests in each run | Controlled Multi-stop scenario with a required visit and battery reserve |
| Development API regressions | **50 passed, 1 skipped** | Focused source-loaded suite covering Coimbatore guidance, charger freshness and provider gates. The optional Metro station index was unavailable. |
| Development data and admission checks | **30 tests passed** | Five NOAA policy tests and 25 GTFS checks in one run. |
| Development Dart contract | **3 controlled HTTP requests passed** | Coimbatore fare attribution and rejection of wrong-source and cross-region notices |
| Development dark theme | **9.44:1 focus contrast** against the input surface | Static check of the dark planner focus outline. Comparison also verified 801 original light-theme color declarations. |
| Development security scan | **No credential leaks found** | Redacted Gitleaks scans of the staged changes and full development PR diff |

These results apply to the recorded runs. The earlier latency sample measures local road-engine responses. The December browser run verified search and route results while the basemap was unavailable. During cold-start checks, Hyderabad’s first search returned no route, then succeeded after the provider-health cache expired. These checks do not establish real travel times or production service availability.

## Development status

The merged implementation milestone includes traveler-confirmed timing, modeled remaining-journey estimates from saved routes, and local-only progress in offline copies. The earlier matched build verified connected web road planning and native routing in three regions.

The separate development branch adds the Coimbatore fare guidance, charger freshness checks, refreshed NOAA intake and a system-aware web dark theme. The planner’s endpoint inputs have a dark keyboard focus outline. The latest evidence covers focused regressions, controlled contracts, static theme checks and local data consumers.

The updated branch still needs a matched production build, connected browser verification, authorized scheduled multimodal acceptance and mobile-device acceptance. This public repository contains the standalone portfolio demo and project documentation.

Official handoffs open a provider channel. Quotes, vehicle or seat availability, purchases and reservations are confirmed by the provider. Guardian provides on-demand reassessment. Air-quality records remain under source review.

## Rights and acknowledgements

Copyright © 2026 Kevin Kattakayam. All rights reserved in original RouteWise materials. Third-party information and software retain their respective terms. [Copyright notice](COPYRIGHT.md) · [Third-party acknowledgements](ACKNOWLEDGEMENTS.md)
