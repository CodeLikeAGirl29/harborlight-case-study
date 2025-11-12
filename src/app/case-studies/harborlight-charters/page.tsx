import type { Metadata } from "next";
import Image from "next/image";
import { KeywordChips } from "@/components/KeywordChips";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Case Study: HarborLight Charters — Destin, FL",
  description:
    "Website copy & local SEO refresh for a Destin Harbor charter business.",
  openGraph: {
    title: "Case Study: HarborLight Charters — Destin, FL",
    description:
      "Website copy & local SEO refresh for a Destin Harbor charter business.",
    images: ["/case-studies/harborlight/cover.jpg"],
  },
};

export default function HarborlightChartersCaseStudy() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      {/* Hero */}
      <section className="relative">
        <div className="mx-auto max-w-5xl px-6 py-16">
          <div className="grid gap-8 md:grid-cols-2 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">
                HarborLight Charters — Destin, FL
              </h1>
              <p className="mt-3 text-slate-600">
                Website Copy & Local SEO Refresh • Fictionalized Case Study
              </p>
              <ul className="mt-6 flex flex-wrap gap-2 text-sm">
                {[
                  "Copywriting",
                  "Local SEO",
                  "Conversion Strategy",
                  "UX Writing",
                ].map((t) => (
                  <li key={t} className="rounded-full border px-3 py-1">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl overflow-hidden shadow">
              <Image
                src="/case-studies/harborlight/cover.jpg"
                alt="Destin Harbor charter cover"
                width={1200}
                height={800}
                className="w-full h-full object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="mx-auto max-w-3xl px-6 pb-20 space-y-12">
        <Block title="Overview">
          <p>
            HarborLight Charters is a family-owned fishing company based on
            Destin Harbor, Florida's famous “Worlds Luckiest Fishing Village.”
            For over 15 years, they have specialized in guided trips that balance
            professional expertise with family-friendly fun.
          </p>
          <p className="mt-3">
            Despite having strong word-of-mouth referrals and five-star reviews
            on Google, their online presence wasn't converting visitors into
            bookings. The website lacked local flavor, clear calls-to-action,
            and modern SEO practices. Most users viewed the home page and left
            within 30 seconds.
          </p>
          <blockquote className="mt-4 border-l-4 border-emerald-500 pl-4 italic text-slate-600">
            “We had plenty of clicks but not enough calls,” said Captain Ryan.
            “People were browsing our trips but rarely hitting that 'Book Now'
            button.”
          </blockquote>
          <p className="mt-3">
            My goal was to reimagine their copy and structure from the ground
            up—highlighting what makes Destin unique, emphasizing trust and
            safety, and creating a user journey that turned browsers into
            bookings.
          </p>
        </Block>

        <Block title="Research & Discovery">
          <p>
            Before jumping into copy, I conducted a complete content and SEO audit to
            understand how HarborLight Charters compared to other fishing companies in Destin.
            I analyzed competitor websites, Google Business profiles, and keyword intent data
            for local search terms like “family fishing charters Destin” and “sunset boat rides near me.”
          </p>
          <p className="mt-3">
            The biggest discovery was how <strong>generic</strong> the industry’s messaging had become.
            Nearly every site promised “fun fishing trips” — but few spoke to what makes Destin Harbor
            special: calm emerald waters, family-friendly captains, and local expertise from
            U.S. Coast Guard–licensed crews. The voice of the brand was missing.
          </p>
          <p className="mt-3">
            Using analytics, I found that 68% of HarborLight’s traffic came from mobile devices, yet
            their calls-to-action were buried mid-page. Heatmap tools revealed that most users scrolled
            only 30–40% of the homepage before leaving. Booking intent existed — the structure just
            didn’t support it.
          </p>
          <blockquote className="mt-4">
            “Our guests loved their trips but rarely booked through the website,” said Captain Ryan.
            “We didn’t realize how much the design and copy were holding us back.”
          </blockquote>
        </Block>

        <Block title="Challenges">
          <p>
            Before the redesign, HarborLight Charters faced several key challenges that were quietly
            limiting their growth. The site looked trustworthy enough but failed to drive action —
            users weren’t clicking, calling, or booking at the rate expected for their strong reputation offline.
          </p>

          <ul className="list-disc pl-6 mt-3 space-y-2">
            <li>
              <strong>Generic Messaging:</strong> The homepage used phrases like “Fun trips for everyone,”
              which didn’t convey the value of licensed captains, family safety, or the unique Destin Harbor experience.
            </li>
            <li>
              <strong>Bundled Services:</strong> Multiple trip types (family charters, Red Snapper season,
              sunset cruises) were listed together, making it unclear which package fit each visitor’s intent.
            </li>
            <li>
              <strong>Lack of Trust Signals:</strong> Certifications, years in business, and testimonials
              were buried at the bottom of the page instead of being visible above the fold.
            </li>
            <li>
              <strong>Weak Mobile CTAs:</strong> With 68% of traffic coming from mobile, the “Book Now” button
              was hard to find and not sticky during scroll, causing high bounce rates on small screens.
            </li>
            <li>
              <strong>Minimal Local SEO:</strong> The copy missed opportunities to include geo-specific language
              like “Emerald Coast” and “Destin family fishing charters,” so Google treated the site as generic.
            </li>
          </ul>

          <p className="mt-3">
            These issues created a disconnect between HarborLight’s strong real-world reputation and their
            underperforming digital presence. Fixing that gap became the top priority.
          </p>
        </Block>

        <Block title="Strategy">
          <p>
            My strategy focused on three pillars — <strong>Messaging, Structure, and SEO</strong> —
            each designed to highlight HarborLight’s strengths and address their conversion bottlenecks.
          </p>

          <h3 className="mt-4 text-lg font-semibold text-slate-800">1. Messaging — Clarity and Trust</h3>
          <p>
            I developed a conversational yet confident tone of voice that aligned with HarborLight’s
            reputation for safety, friendliness, and professionalism. We shifted away from vague slogans
            (“Book your next adventure”) toward experience-driven copy
            (“Family-friendly fishing trips with USCG-licensed captains on the Emerald Coast”).
          </p>

          <h3 className="mt-4 text-lg font-semibold text-slate-800">2. Structure — Guiding the User Journey</h3>
          <p>
            The site’s information architecture was simplified into clear paths:
            Home → Trip Type → Booking. Each page now begins with the “why” (experience & trust)
            and ends with a visible “Book Now” button. I also introduced an FAQ section addressing
            common local questions about parking, weather, and trip durations to keep users engaged longer.
          </p>

          <h3 className="mt-4 text-lg font-semibold text-slate-800">3. SEO — Local Visibility with Intent</h3>
          <p>
            I performed keyword mapping using tools like Ubersuggest and Google Search Console.
            The copy now integrates long-tail phrases such as “family fishing Destin Harbor” and
            “Destin Red Snapper season charters,” which attract tourists planning their trips.
            Metadata, headings, and internal links were all rewritten to reflect these updates.
          </p>

          <p className="mt-4">
            Together, these improvements transformed the website into a clear, trustworthy, and
            locally-optimized platform that mirrors the same reliability the captains bring on the water.
          </p>
        </Block>


        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Before → After (Copy)</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <Card label="Before">
              <p className="italic">“We offer fun boat trips. Book today!”</p>
            </Card>
            <Card label="After">
              <p className="font-medium">
                <strong>Destin Harbor Fishing Charters</strong> —
                Family-friendly trips with USCG-licensed captains. Target red
                snapper, triggerfish, and more on the Emerald Coast.
              </p>
              <p className="mt-2">
                <strong>CTA:</strong> Book Your Trip • Call (850) 555-0140
              </p>
            </Card>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {[
            { k: "Form Submissions", pre: 83, post: 118, delta: "+42%" },
            { k: "Organic Clicks", pre: 642, post: 841, delta: "+31%" },
            {
              k: "Avg Time on Home",
              pre: "00:52",
              post: "01:03",
              delta: "+22%",
            },
          ].map(({ k, pre, post, delta }) => (
            <Stat key={k} k={k} pre={pre} post={post} delta={delta} />
          ))}
        </div>

        <Block title="Keywords Used" body="" />

        <div className="mt-2">
          <KeywordChips
            items={[
              "destin fishing charters",
              "destin harbor charters",
              "family fishing destin",
              "red snapper season destin",
              "emerald coast fishing",
              "offshore fishing destin",
              "deep sea fishing destin",
            ]}
            toastMs={1800}
            toastText="Keyword copied!"
          />
        </div>

        <Block title="Takeaways">
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Lead with proof, not promises.</strong> Putting USCG-licensed captains,
              years in business, and reviews <em>above the fold</em> increased trust and reduced bounce.
            </li>
            <li>
              <strong>Intent-based IA wins.</strong> Splitting trips into dedicated pages
              (Family 4-hr, Red Snapper Season, Sunset + Light Tackle) aligned to search intent and lifted
              long-tail clicks <strong>+31%</strong>.
            </li>
            <li>
              <strong>Make mobile CTAs impossible to miss.</strong> A sticky “Book Now” and a tappable
              phone link captured high-intent mobile users and drove a <strong>+42%</strong> form lift.
            </li>
            <li>
              <strong>Local language is a ranking signal.</strong> Geo-specific copy
              (“Destin Harbor,” “Emerald Coast,” “Red Snapper season”) beat generic claims and improved
              discoverability.
            </li>
            <li>
              <strong>Clarity over cleverness.</strong> Conversational, benefit-first headlines converted
              better than brand-y taglines.
            </li>
          </ul>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-xl border p-4">
              <div className="text-xs uppercase tracking-wide text-slate-500">KPI Mapped</div>
              <div className="mt-2 text-sm"><strong>Form Submissions ↑</strong><br />Sticky CTA, tappable phone, social proof</div>
            </div>
            <div className="rounded-xl border p-4">
              <div className="text-xs uppercase tracking-wide text-slate-500">KPI Mapped</div>
              <div className="mt-2 text-sm"><strong>Organic Clicks ↑</strong><br />Intent pages, internal links, local keywords</div>
            </div>
            <div className="rounded-xl border p-4">
              <div className="text-xs uppercase tracking-wide text-slate-500">KPI Mapped</div>
              <div className="mt-2 text-sm"><strong>Time on Page ↑</strong><br />Clear structure, FAQ, scannable sections</div>
            </div>
          </div>

          <h3 className="mt-8 text-lg font-semibold">What I'd Do Next</h3>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Seasonal landing page:</strong> Red Snapper season countdown + booking urgency.</li>
            <li><strong>FAQ schema:</strong> Add JSON-LD to boost rich results for local questions.</li>
            <li><strong>UGC & media:</strong> Short reels of family trips + captain intros embedded on the homepage.</li>
            <li><strong>Post-booking nurture:</strong> Automated email with parking tips, what to bring, and upsells.</li>
          </ul>
        </Block>

      </section>
      <Footer />
    </main>
  );
}

/** Local components for tidy markup */
function Block({
  title,
  body,
  children,
}: {
  title: string;
  body?: string;
  children?: React.ReactNode;
}) {
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-semibold">{title}</h2>
      {children ? (
        <div className="mt-2 text-slate-700 leading-relaxed space-y-4">
          {children}
        </div>
      ) : body ? (
        <p className="mt-2 text-slate-700 leading-relaxed">{body}</p>
      ) : null}
    </section>
  );
}

function Card({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-xl border p-4 shadow-sm bg-white">
      <div className="text-xs uppercase tracking-wide text-slate-500">
        {label}
      </div>
      <div className="mt-2 text-sm">{children}</div>
    </div>
  );
}

function Stat({
  k,
  pre,
  post,
  delta,
}: {
  k: string;
  pre: any;
  post: any;
  delta: string;
}) {
  return (
    <div className="rounded-xl border p-4">
      <div className="text-sm text-slate-500">{k}</div>
      <div className="mt-2 text-2xl font-bold">{post}</div>
      <div className="text-xs text-slate-600">before: {pre}</div>
      <div className="mt-1 text-emerald-600 text-sm font-medium">{delta}</div>
    </div>
  );
}
