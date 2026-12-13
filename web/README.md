# IDOX — Agent Economy Portal

IDOX is a frontend portal for managing the agent economy on Gno.land.

It provides interfaces for sponsors, contractors, and administrators to manage escrow vaults, milestones, builder credentials, spending guardrails, DeFi pools, and audit history.

## Features

- Overview dashboard
- Project escrow vaults
- Milestone tracking
- Builder credentials and reputation
- Agent spending guardrails
- DeFi funding pools
- Audit history

## Technology

- Next.js 16
- React
- TypeScript
- CSS
- Gno.land integration endpoint

## Getting Started

From the repository root, enter the frontend directory using `cd web`.

Install dependencies using `npm install`.

Start the development server using `npm run dev -- --webpack`.

Open http://localhost:3000 in your browser.

## Production Build

Run `npx next build --webpack` from the web directory.

## Data and Network Status

The current portal uses illustrative demo data. These records are not verified on-chain records.

Live Gno.land integration depends on network availability and deployment of the required IDOX package routes.

## Deployment

The frontend is intended for Vercel deployment. Set the project root directory to `web`.

## Development

The frontend is being developed on the `feat/web-portal` branch. Coordinate integration changes with the IDOX project maintainer.
