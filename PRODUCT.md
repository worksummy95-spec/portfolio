# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: hiring leaders for brand marketing and corporate communications manager roles, deciding in a few minutes whether to interview Sumanth. Usually on a work laptop between meetings, sometimes on a phone from a LinkedIn link.

Secondary (confirmed, lower priority): founders and peers who might bring him a project.

## Product Purpose

The personal portfolio of Sumanth Manjunath (sumanthm.co.in). It has to show that he brings structure to brand, reputation and digital platforms, with evidence a sceptical reader can check. Success is a reader who reaches a case study, believes the numbers, and opens the resume or sends an email.

## Positioning

Brand Marketing & Corporate Communications (matching the résumé), with digital strategy, platforms and governance as the supporting pillar. The differentiator a neighbouring portfolio could not copy: every claim carries an honest status label (Built, Validated, Specified, Framework, Roadmap, Coordinated, Measured), and metrics are stated without causal overclaiming.

## Operating Context

His real working materials are registers, trackers, audit evidence, workbooks, UAT matrices and roadmaps, built inside Jindal Aluminium (an aluminium extrusion manufacturer) and Jindal Naturecure Institute. Evaluation happens alongside a resume PDF and a LinkedIn profile.

## Capabilities and Constraints

- Homepage plus six case-study routes under `/work/[slug]`. Slugs and legacy redirects must not change.
- `lib/content.ts` is the single source of copy and data. Facts, figures and status labels are fixed; wording may be tightened but no claim may be added.
- Next.js 15 App Router, static generation, deployed on Vercel.
- The live site and `main` are not to be modified. This redesign lives on its own branch.

## Brand Commitments

Name, role line, the evidence discipline, UK English. No logo. The previous visual identity (Fraunces, warm black, rose accent) is not binding: the user asked for a replacement that does not look AI-made.

## Evidence on Hand

- Six case studies with confirmed metrics (`lib/content.ts`).
- Real imagery: portrait (`public/assets/global`), brand and campaign work (`public/assets/case-01` to `case-05`), social posts and films (`public/assets/social/media`), screenshots of four personal builds (`public/assets/builds`).
- Resume PDF, LinkedIn, email.
- No testimonials, no client logos, no awards. Do not invent any.

## Product Principles

1. Evidence before adjectives.
2. Say what state a thing is in.
3. A reader in a hurry gets the answer first; a reader with time gets the method.
4. The site should itself be an example of structured information.

## Accessibility & Inclusion

WCAG 2.1 AA. Full keyboard access, visible focus, and all motion gated on `prefers-reduced-motion`.
