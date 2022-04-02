# SafeContractPulse

SafeContractPulse is a solo research playground that simulates a personal workflow for tracking emerging smart contract auditors and signals. I built it as if I were exploring both a tool and a web3 observability project in my spare hours, trying to keep the interface light and the data steps traceable.

## Motivation
- Keep a pulse on newly deployed Safe contracts by tagging suspicious patterns before I check them in detail.
- Document a layered approach that mixes deterministic checks with heuristic scoring so I always have an audit trail on why I flagged a contract.

## Core Flow
1. seed contract metadata from curated snapshots.
2. derive feature-rich beefed-up summaries such as anomalous owner counts and liquidity cliffs.
3. deliver a readable CLI report that looks like something I would use when reviewing contracts in the evening.

## Getting Started
```bash
npm install
npm run start -- --contract-id example-safe-002
```

This repo is intentionally simple, so I can keep hacking on it without needing a build server. Each check or heuristics shift is captured in the CLI logs for future editing.

## Next goals
- Add a dashboard that streams the same signals to a lightweight dashboard (still web2, maybe plain HTML + data file).
- Bake a safe-native mitigation checklist tied to the heuristics.
