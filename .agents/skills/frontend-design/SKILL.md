---
name: frontend-design
description: >-
  Design distinctive, production-grade Korean web interfaces and interactive UI prototypes from a PRD.
  Use when the user asks to design UI screens, apply the frontend-design skill, polish visual hierarchy,
  or create design prototypes and design systems for web applications.
---

# Frontend Design Skill (Editorial Korean Web Aesthetics)

When designing or refining frontend interfaces from a PRD (such as `PRD.md`), follow this procedure to avoid generic AI templates and deliver an intentional, user-centered Korean web experience.

## 1. Aesthetic Direction & Anti-Slop Principles

- **Editorial Curation Tone**: For travel, lifestyle, and discovery apps, use a warm editorial magazine aesthetic—clean surfaces, clear badge hierarchy, tactile ticket-style benefit callouts, and generous breathing room.
- **Avoid Generic Defaults**: Do not use arbitrary neon purple-on-dark gradients or cluttered multi-colored badges. Anchor the palette around one trustworthy primary accent (e.g., deep teal/emerald for official government travel benefits) and one emotional secondary accent (e.g., coral rose for favorites/hearts).
- **Korean Typography First**: Optimize word-break (`word-break: keep-all`), line-height (`1.55`–`1.65`), and letter-spacing (`-0.02em` on headings) so Korean titles and benefit summaries never break awkwardly mid-word.

## 2. Information Hierarchy for Discovery Cards & Modals

1. **Primary Value Hook First**: Surface the core differentiator (e.g., government/local support benefit badge) immediately above or beside the place title so users scanning in 3 seconds see the concrete benefit.
2. **Scannable Card Density**: Limit card summaries to 2 lines (`line-clamp-2`), show at most 3–4 tags, and separate the favorite (`♥`) hit target (`>= 36px`) from the card click area with `stopPropagation()`.
3. **Ticket-Style Benefit Callout in Detail Modal**: Present official benefits as a structured callout containing:
   - Sponsoring organization (`주관·지원 기관`)
   - Headline benefit (`핵심 혜택`)
   - Actionable redemption steps (`이용 방법`)

## 3. Resilient States (Required Verification Checklist)

Every screen design and implementation must explicitly style and verify:

1. **Zero-Result Empty State**: Never render a blank grid. Display a friendly illustration/icon, clear Korean explanation (`"조건에 맞는 주말 여행지가 없어요"`), and a one-click **`필터 초기화`** button.
2. **Missing/Broken Image Fallback**: Handle both empty `imageUrl` strings and `<img onError>` events by rendering a themed preview surface with a subtle icon and category label instead of a broken image icon.
3. **Responsive Controls**: Keep filter chips horizontally scrollable or cleanly wrapped on mobile (`360px`+) without pushing cards off the first viewport.
