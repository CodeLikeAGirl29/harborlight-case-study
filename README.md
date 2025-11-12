# 🚤 HarborLight Charters — Case Study

A professional **copywriting and local SEO case study** for a Destin, Florida charter company — built as a live showcase of both **frontend development** and **marketing strategy**.

This project demonstrates how clear messaging, improved UX, and SEO-driven copywriting can transform an underperforming local business website into a high-converting, search-optimized platform.

![HarborLight Hero](public/case-studies/harborlight/cover.jpg)

---

## 🌴 Overview

HarborLight Charters is a family-owned fishing company based on **Destin Harbor, Florida’s famous “World’s Luckiest Fishing Village.”**
For over 15 years, they’ve provided guided trips that balance professional expertise with family-friendly fun.

Despite their stellar offline reputation, their website was underperforming. High mobile traffic, weak CTAs, and generic copy left potential customers bouncing instead of booking.

> “We had plenty of clicks but not enough calls,” said Captain Ryan. “People were browsing our trips but rarely hitting that ‘Book Now’ button.”

**Goal:** Rebuild the site content and structure to convert visitors, improve local visibility, and align the brand voice with its trusted reputation.

---

## 🔍 Research & Discovery

- Competitor audits revealed generic messaging across Destin’s charter market.  
- 68% of site visitors were on mobile, but CTAs weren’t visible until halfway down the page.  
- Heatmaps showed users scrolling only 40% of the homepage.  
- Local keywords like *“Emerald Coast fishing”* and *“Destin family charters”* were missing entirely.

### Key Insight:
The business’s real differentiator — trust, longevity, and safety — wasn’t being communicated where it mattered most.

---

## 🧠 Strategy

**Three Pillars:**
1. **Messaging:** Humanize and clarify the copy. Lead with safety, family-friendliness, and local credibility.  
2. **Structure:** Separate trip types into dedicated pages (Family, Red Snapper, Sunset Cruise).  
3. **SEO:** Use intent-driven local keywords and metadata optimization for “Destin” search terms.

### Implementation:
- Rewrote homepage hero + CTA copy  
- Created FAQ with location-specific answers  
- Added sticky mobile “Book Now” and tappable phone links  
- Reworked internal links and headings for SEO clarity  

---

## ✍️ Before → After (Copy)

| Old | New |
|-----|-----|
| “We offer fun boat trips. Book today!” | **Destin Harbor Fishing Charters** — Family-friendly trips with USCG-licensed captains. Target red snapper, triggerfish, and more on the Emerald Coast. |

---

## 📈 Results (4 Weeks Post-Launch)

| Metric | Before | After | Change |
|:--|:--:|:--:|:--:|
| Form Submissions | 83 | 118 | **+42%** |
| Organic Clicks | 642 | 841 | **+31%** |
| Avg. Time on Home | 52s | 63s | **+22%** |

> “Lindsey’s copy finally gave our site the same energy we bring to our charters. We booked out our Red Snapper season two weeks earlier than usual!”  
> — *Captain Ryan, HarborLight Charters*

---

## 🏷️ Keywords Used

|  |  |
|--|--|
| destin fishing charters | emerald coast fishing |
| family fishing destin | red snapper season destin |
| destin harbor charters | offshore & deep sea fishing destin |

---

## 🚀 Takeaways

- **Lead with proof, not promises.** Licenses, reviews, and trust signals above the fold reduce bounce.  
- **Intent-based structure matters.** Dedicated trip pages improved search rankings.  
- **Mobile UX is non-negotiable.** Sticky CTAs captured high-intent users.  
- **Local language ranks.** “Destin Harbor” and “Emerald Coast” increased search relevance.  
- **Clarity > cleverness.** Simple, human copy converts best.

### Next Steps:
- Add a **Red Snapper Season landing page** with a booking countdown.  
- Implement **FAQ schema (JSON-LD)** for rich results.  
- Add **short-form video content** (captain intros, trip reels).  
- Launch a **post-booking email sequence** for engagement & upsells.

---

## 🛠️ Tech Stack

| Purpose | Tool |
|----------|------|
| Framework | [Next.js 16](https://nextjs.org/) |
| Styling | [TailwindCSS](https://tailwindcss.com/) |
| Language | TypeScript |
| Data | Local JSON (metrics) |
| Icons & Fonts | Geist Sans, Geist Mono |
| Deployment | [Vercel](https://vercel.com/) |

---

## 🧩 Components

- `KeywordChips.tsx` — colorful copy-to-clipboard keyword bubbles with animated toast  
- `StatsChart.tsx` — minimalist SVG chart for before/after metrics  
- `Footer.tsx` — responsive, external links to lindseyk.dev  
- `Block` — reusable layout component for content sections  

---

## 🖥️ Preview Locally

```bash
# clone this repo
git clone https://github.com/lindseykdev/harborlight-case-study.git

# install dependencies
npm install

# run dev server
npm run dev
