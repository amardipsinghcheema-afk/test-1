import { ArrowRight, Compass, FlaskConical, MapPin, ShieldCheck, Users } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FarmHistoryTimeline } from "@/components/farm/FarmHistoryTimeline";
import { FarmVisitEnquiryForm } from "@/components/farm/FarmVisitEnquiryForm";
import { BusinessValuesSection } from "@/components/home/BusinessValuesSection";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_INFO } from "@/config/brand";
import { getAboutFarmData } from "@/lib/farm/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About Our Farm",
  description: `Discover ${BRAND_INFO.businessName} (${BRAND_INFO.establishedBadge}, ${BRAND_INFO.address}) — ${BRAND_INFO.tagline}`,
  alternates: { canonical: "/about" },
};

const STORY_CHAPTERS = [
  {
    eyebrow: "Chapter 01 • Farming Tradition",
    title: "Grounded in Rural Punjab Dairy Heritage",
    body: "Established in 2017 in Ranjeetpur, Ranja Dairy Farmer was founded on hands-on rural dairy stewardship—valuing quiet consistency, respectful animal care, and honest direct connections with families.",
    imageUrl: "/images/farm-story-dawn.jpg",
    imageAlt: "Golden sunrise over traditional dairy farmstead and lush green fields",
  },
  {
    eyebrow: "Chapter 02 • Responsible Animal Care",
    title: "Attentive Daily Stewardship for Our Cows & Buffaloes",
    body: "Healthy, calm cattle are the foundation of every dairy tradition. We maintain dedicated catalogues for both Our Cows and Our Buffaloes—sharing verified farm records transparently while keeping internal operational data private.",
    imageUrl: "/images/hero-farm-sunrise.jpg",
    imageAlt: "Dairy cow and water buffalo standing on sunlit morning farmland",
  },
  {
    eyebrow: "Chapter 03 • Fresh Dairy & Direct Trust",
    title: "Natural Clarity From Farm to Home",
    body: "Whether families enquire about Cow Milk, Buffalo Milk, Desi Ghee, Fresh Paneer, or Traditional Curd, our guiding principle remains simple: open transparency, clean presentation, and direct farm accountability.",
    imageUrl: "/images/product-cow-milk.jpg",
    imageAlt: "Crystal-clear natural glass milk bottle concept for Ranja Dairy Farmer",
  },
];

export default async function AboutPage() {
  const { milestones, teamMembers } = await getAboutFarmData();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: BRAND_INFO.businessName,
    description: BRAND_INFO.tagline,
    foundingDate: String(BRAND_INFO.establishedYear),
    telephone: BRAND_INFO.mobile,
    address: {
      "@type": "PostalAddress",
      addressLocality: BRAND_INFO.address,
    },
  };

  return (
    <div className="bg-obsidian">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Full-Width Cinematic Farm Hero */}
      <section className="relative isolate flex min-h-[58vh] items-center overflow-hidden border-b border-gold/20">
        <Image
          src="/images/farm-story-dawn.jpg"
          alt="Golden sunrise over Ranja Dairy Farmer rural agricultural heritage surroundings"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(96deg, rgba(8,10,9,0.94) 0%, rgba(8,10,9,0.75) 52%, rgba(8,10,9,0.3) 100%)",
          }}
        />
        <div className="relative mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-12 lg:py-28">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">
              {BRAND_INFO.establishedBadge} • {BRAND_INFO.address}
            </p>
            <h1 className="font-serif text-4xl leading-[1.08] text-ivory sm:text-5xl lg:text-6xl">
              About {BRAND_INFO.businessName}
            </h1>
            <p className="font-serif text-xl italic text-gold-light">{BRAND_INFO.tagline}</p>
            <p lang="pa" className="font-punjabi text-lg font-medium text-ivory">
              {BRAND_INFO.taglinePa}
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link href="/virtual-tour">
                <Button variant="primary" size="lg">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span>Explore Virtual Farm Tour</span>
                </Button>
              </Link>
              <Link href="#visit-enquiry">
                <Button variant="secondary" size="lg">
                  <span>Farm Visit Enquiry</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Alternating Editorial Storytelling Chapters */}
      <section className="mx-auto max-w-[1440px] space-y-20 px-4 py-20 sm:px-6 lg:px-12 lg:py-28">
        {STORY_CHAPTERS.map((chapter, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <div
              key={chapter.title}
              className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
            >
              <div className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-md border border-gold/30 shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
                  <Image
                    src={chapter.imageUrl}
                    alt={chapter.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className={`space-y-4 lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                <p className="text-xs font-semibold tracking-[0.22em] text-gold uppercase">
                  {chapter.eyebrow}
                </p>
                <h2 className="font-serif text-3xl leading-[1.15] text-ivory sm:text-4xl">
                  {chapter.title}
                </h2>
                <div className="h-[1px] w-16 bg-gradient-to-r from-gold to-transparent" />
                <p className="text-base leading-relaxed text-ivory-muted">{chapter.body}</p>
              </div>
            </div>
          );
        })}
      </section>

      {/* 3. Verified Farm History Timeline */}
      <section className="border-y border-gold/20 bg-gradient-to-b from-obsidian via-[#0D1310] to-obsidian py-20 lg:py-28">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <SectionHeading
            align="center"
            eyebrow="Verified Heritage"
            title="Farm History Timeline"
            subtitle="Documenting verified milestones of Ranja Dairy Farmer—starting with our establishment in 2017 in Ranjeetpur."
          />
          <div className="mt-14">
            <FarmHistoryTimeline milestones={milestones} />
          </div>
        </div>
      </section>

      {/* 4. Business Values & Owner Open Transparency Pledge */}
      <BusinessValuesSection />

      {/* 5. Cows, Buffaloes & Dairy Collection Bridges */}
      <section className="border-b border-gold/15 py-20 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <SectionHeading
            eyebrow="Explore Our Ecosystem"
            title="Livestock Stewardship & Dairy Craft"
          />
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {[
              {
                title: "Our Cows",
                desc: "Explore verified cow profiles and Indian & international breed guides.",
                href: "/cows",
              },
              {
                title: "Our Buffaloes",
                desc: "Discover dedicated buffalo profiles and traditional Punjab breed heritage.",
                href: "/buffaloes",
              },
              {
                title: "Dairy Products",
                desc: "Browse Cow Milk, Buffalo Milk, Desi Ghee, Paneer, Curd, Butter & Lassi.",
                href: "/products",
              },
            ].map((card) => (
              <Card key={card.title} interactive>
                <CardContent className="flex h-full flex-col justify-between space-y-4 pt-6">
                  <div>
                    <h3 className="font-serif text-2xl text-ivory">{card.title}</h3>
                    <p className="mt-2 text-sm text-ivory-muted">{card.desc}</p>
                  </div>
                  <Link href={card.href} className="inline-flex items-center gap-1.5 text-xs font-medium text-gold hover:underline">
                    <span>Explore {card.title}</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Optional Authorized Farm Team Section (Section 13) */}
      <section className="border-b border-gold/15 bg-charcoal/35 py-16 lg:py-24">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
          <SectionHeading
            eyebrow="Stewardship & Leadership"
            title="Farm Management & Team"
            subtitle="Personal profiles and team photographs are published strictly with explicit consent and authorization from Ranja Dairy Farmer."
          />

          {teamMembers.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {teamMembers.map((member) => (
                <Card key={member.id}>
                  <CardContent className="space-y-3 pt-6">
                    <Badge variant="gold">{member.roleTitleEn}</Badge>
                    <h3 className="font-serif text-2xl text-ivory">{member.fullName}</h3>
                    {member.bioEn && <p className="text-sm text-ivory-muted">{member.bioEn}</p>}
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="mt-8 border-gold/25">
              <CardContent className="flex flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-gold/35 bg-obsidian text-gold">
                    <Users className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl text-ivory">
                      Managed Directly by {BRAND_INFO.businessName}
                    </h3>
                    <p className="mt-1 text-sm text-ivory-muted">
                      Individual owner and staff biographies will be published here once authorized
                      photographs and profiles are approved through the Admin Dashboard.
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs text-emerald-light">
                  <ShieldCheck className="h-4 w-4" />
                  Consent-Gated Privacy
                </span>
              </CardContent>
            </Card>
          )}
        </div>
      </section>

      {/* 7. Farm Visit Enquiry Section */}
      <section id="visit-enquiry" className="mx-auto max-w-[1160px] px-4 py-20 sm:px-6 lg:px-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-ivory-muted">
            <MapPin className="h-4 w-4 text-gold" aria-hidden="true" />
            <span>
              {BRAND_INFO.businessName} • {BRAND_INFO.address} • Mobile: {BRAND_INFO.mobile}
            </span>
          </div>
          <div className="flex items-center gap-2 text-xs text-gold-light">
            <FlaskConical className="h-4 w-4 text-emerald-light" aria-hidden="true" />
            <span lang="pa" className="font-punjabi">
              {BRAND_INFO.qualityPledgePa}
            </span>
          </div>
        </div>
        <FarmVisitEnquiryForm />
      </section>
    </div>
  );
}
