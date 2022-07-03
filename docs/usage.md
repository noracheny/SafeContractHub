# Running SafeContractPulse

SafeContractPulse is intentionally simple so that I can run it locally without a complicated stack. Here is what the CLI offers:

1. `npm run start` — builds the project with the latest TypeScript output and runs the `cli.js` bundle.
2. `safe-contract-pulse --contract-id=safe-002` — a convenient shortcut once the tool is installed globally or the `bin` target is linked.
3. `ts-node src/cli.ts` — for quick experimentation because the CLI has no external dependencies beyond Node.js and TypeScript.

The CLI prints a summary each time it runs and provides a JSON dump when you request a specific contract. I suspect I will eventually pair it with a markdown dashboard that reloads from `data/seed.ts`, but until then I keep the docs in this repo for reference.
