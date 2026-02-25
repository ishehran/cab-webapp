# CAT Prep Arena - Requirements Brief

Date: 2026-02-16
Owner: Product + Engineering
Status: Accepted for implementation start

## 1) User Problem and Target Outcome

CAT aspirants struggle with fragmented content, weak feedback loops, and low study consistency.  
Target outcome: a single web platform that improves score outcomes through structured practice, mock-test simulation, adaptive remediation, and gamified accountability.

## 2) Critical User Journey (Start to Success)

1. User signs up and selects target exam month and target percentile.
2. User takes a short diagnostic test across VARC, LRDI, Quant.
3. Platform generates a weekly plan and recommends high-impact drills.
4. User practices daily, receives instant explanations, and earns XP/streak rewards.
5. User attempts full-length mocks under timed conditions.
6. User reviews analytics (accuracy, speed, percentile trend, weak-topic map).
7. User repeats plan-adjust-practice loop until score target is reached.

Success condition: user maintains a 14+ day study cadence and shows measurable mock percentile improvement.

## 3) Must-Have Features for v1

1. Authentication, profile, and onboarding goal capture.
2. Syllabus-topic structure with tagged question bank.
3. Practice engine with timers, answer review, and explanations.
4. Full mock-test interface with section/timer/question palette.
5. Analytics dashboard (topic accuracy, speed, percentile trend).
6. Gamification core (XP, level, streaks, badges, leaderboard summary).
7. Admin content workflow for question ingestion and moderation.
8. Ads integration on free plan pages (not during active mock tests).

## 4) Data to Store and Sensitivity

- User profile, goals, attempts, answers, timing data, derived performance signals.
- Content metadata (topics, difficulty, tags, solutions, source).
- Engagement events (streaks, missions, XP transactions).
- Payments/subscription state and ad-consent preferences.

Sensitivity: Medium to High (personal data, behavioral data, payment-adjacent records).  
Policy baseline: minimize PII, encrypt in transit and at rest, role-restricted admin access, audit logging.

## 5) External Integrations

1. Authentication provider (Auth.js or managed auth).
2. Ads network (Google AdSense).
3. Analytics/telemetry (PostHog + Sentry + OpenTelemetry export).
4. Optional payments (Stripe/Razorpay, phase 2).
5. Email/notifications provider (phase 2).

## 6) Security and Compliance Level

1. Server-side authorization checks on every write.
2. Input validation at all API boundaries.
3. Secure session/cookie defaults and CSRF protection.
4. Strict CORS, CSP, and security headers baseline.
5. No secrets in repo; environment-based injection only.
6. Audit logs for admin actions and permission changes.

## 7) Scale and Performance Expectation

Initial scale target:
- 10k monthly active users
- 1k concurrent users peak during mock windows
- P95 page response < 250ms for cached reads
- P95 submit/answer write < 500ms

Architecture should support vertical scaling first, then horizontal split by module.

## 8) Timeline and Success Metric

Target initial public release: 10-12 weeks with phased rollouts.

North-star metrics:
1. Weekly active learners.
2. 14-day retention.
3. Average mock percentile improvement over 4 weeks.
4. Free-to-paid conversion (after premium launch).

## Implementation Decision Notes

1. Rendering strategy: Hybrid (SSR for marketing/discovery, dynamic app routes for authenticated dashboards and test interfaces).
2. API style: REST-first JSON contracts with typed validation.
3. Data ownership: Modular monolith, single Postgres schema with explicit module boundaries.
4. Authn/Authz: Session-based auth + role model (`student`, `mentor`, `admin`) with policy checks in backend handlers.
5. Deployment shape: Single deployable app for web + API route layer at start, with queued workers for async tasks.

