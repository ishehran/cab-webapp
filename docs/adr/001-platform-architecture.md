# ADR-001: Initial Platform Architecture

Date: 2026-02-16  
Status: Accepted  
Owners: Engineering

## Context

- Product requires fast iteration across marketing, authenticated learning flows, and test simulation UX.
- The codebase is starting from scratch and needs strong delivery speed without premature microservice complexity.
- Reliability and security requirements are non-trivial due to user data, exam behavior tracking, and monetization.

## Decision

- Use a modular monolith architecture centered on a Next.js TypeScript application.
- Implement route-level rendering strategy:
  - public marketing pages with server rendering/static optimization
  - authenticated app surfaces with dynamic rendering and typed client contracts
- Keep domain boundaries explicit inside the monolith:
  - `auth`
  - `content`
  - `practice`
  - `mock-tests`
  - `analytics`
  - `gamification`
  - `billing`
- Use REST-style JSON contracts with runtime schema validation and standardized error format.
- Plan for PostgreSQL + Redis + background jobs as the persistence/async baseline.

## Consequences

Benefits:
- High delivery velocity for end-to-end features.
- Single deployment and simpler operations early.
- Clear path to extract modules later if scale/ownership requires it.

Tradeoffs:
- Strong engineering discipline is needed to prevent module boundary erosion.
- App/runtime blast radius is broader than fully split services.

Migration path:
- Extract high-churn/high-load modules (e.g., mock-test session engine or analytics ingestion) into separate services when:
  - independent scaling pressure appears, or
  - team ownership and release cadence diverge materially.

