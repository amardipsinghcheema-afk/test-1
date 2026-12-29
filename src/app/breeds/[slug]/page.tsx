import { ArrowLeft, Info, MapPin, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card, CardContent } from "@/components/ui/Card";
import { BRAND_INFO } from "@/config/brand";
import { BREED_GROUP_LABELS } from "@/lib/livestock/breedTaxonomy";
import { getBreedDetailBySlug, getBreedDirectory } from "@/lib/livestock/queries";

export const revalidate = 60;

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const breeds = await getBreedDirectory();
  return breeds.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const { breed } = await getBreedDetailBySlug(slug);
  if (!breed) return { title: "Breed Profile Not Found" };

  return {
    title: `${breed.nameEn} — Dairy Breed Guide`,
    description: `${breed.nameEn} (${breed.originRegion}): ${breed.summaryEn}`,
    alternates: { canonical: `/breeds/${breed.slug}` },
    openGraph: {
      title: `${breed.nameEn} Breed Profile | ${BRAND_INFO.businessName}`,
      description: breed.summaryEn,
      images: [{ url: breed.imageUrl, alt: breed.imageAlt }],
    },
  };
}

export default async function BreedDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const { breed, confirmedAnimals } = await getBreedDetailBySlug(slug);
  if (!breed) notFound();

  const isBuffalo = breed.species === "BUFFALO";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: `${breed.nameEn} — Educational Dairy Breed Guide`,
    description: breed.summaryEn,
    author: {
      "@type": "Organization",
      name: BRAND_INFO.businessName,
    },
  };

  return (
    <div className="bg-obsidian py-12 lg:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-12">
        <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-ivory-muted">
          <Link href="/" className="hover:text-gold">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/livestock" className="hover:text-gold">
            Livestock
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/breeds" className="hover:text-gold">
            Breeds
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-gold">{breed.nameEn}</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Reference Visual */}
          <div className="space-y-4 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-md border border-gold/30 bg-charcoal shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
              <Image
                src={breed.imageUrl}
                alt={breed.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute left-3.5 top-3.5 flex flex-wrap gap-2">
                {breed.isPresentAtFarm ? (
                  <Badge variant="emerald" showDot>
                    Confirmed at Ranja Dairy Farmer
                  </Badge>
                ) : (
                  <Badge variant="neutral">Educational Reference Only</Badge>
                )}
              </div>
            </div>

            <div className="rounded-md border border-gold/20 bg-charcoal/80 p-4 text-xs leading-relaxed text-ivory-muted">
              <div className="flex items-start gap-2.5">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                <p>
                  <strong className="text-ivory">Important Distinction:</strong> General breed
                  characteristics describe broad agricultural reference traits and do not represent
                  individual veterinary claims or confirm that Ranja Dairy Farmer currently owns
                  animals of this breed unless explicitly linked below.
                </p>
              </div>
            </div>
          </div>

          {/* Breed Educational Information */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2.5">
              <Badge variant={isBuffalo ? "emerald" : "gold"}>
                {BREED_GROUP_LABELS[breed.breedGroup]}
              </Badge>
              <div className="flex flex-wrap items-baseline gap-4">
                <h1 className="font-serif text-4xl text-ivory sm:text-5xl">{breed.nameEn}</h1>
                {breed.namePa && (
                  <span lang="pa" className="font-punjabi text-xl text-gold-light">
                    {breed.namePa}
                  </span>
                )}
              </div>
              <p className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] text-gold uppercase">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Verified Origin: {breed.originRegion}
              </p>
            </div>

            <p className="text-base leading-relaxed text-ivory-muted">{breed.summaryEn}</p>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <Card>
                <CardContent className="space-y-2 pt-6">
                  <h2 className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">
                    General Physical Characteristics
                  </h2>
                  <p className="text-sm leading-relaxed text-ivory-muted">
                    {breed.generalCharacteristicsEn}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="space-y-2 pt-6">
                  <h2 className="text-xs font-semibold tracking-[0.18em] text-emerald-light uppercase">
                    General Dairy Farming Information
                  </h2>
                  <p className="text-sm leading-relaxed text-ivory-muted">
                    {breed.dairyFarmingNotesEn}
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Related Confirmed Farm Animals (Only Rendered When Confirmed in DB) */}
            <div className="rounded-md border border-gold/25 bg-charcoal/70 p-6">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-emerald-light" aria-hidden="true" />
                <h2 className="font-serif text-2xl text-ivory">
                  Confirmed {breed.nameEn} Animals at {BRAND_INFO.businessName}
                </h2>
              </div>

              {confirmedAnimals.length > 0 ? (
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {confirmedAnimals.map((animal) => (
                    <Link
                      key={animal.id}
                      href={isBuffalo ? `/buffaloes/${animal.slug}` : `/cows/${animal.slug}`}
                      className="flex items-center justify-between rounded-sm border border-gold/25 bg-obsidian p-4 transition hover:border-gold"
                    >
                      <div>
                        <p className="font-serif text-lg text-ivory">{animal.nameEn}</p>
                        {animal.publicIdentifier && (
                          <p className="text-xs text-ivory-subtle">ID: {animal.publicIdentifier}</p>
                        )}
                      </div>
                      <span className="text-xs font-medium text-gold">View Profile →</span>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-2.5 text-sm leading-relaxed text-ivory-muted">
                  No individual farm livestock records under the {breed.nameEn} classification have
                  been confirmed or published by {BRAND_INFO.businessName} yet. For current farm
                  livestock enquiries, please contact Ranjeetpur farm directly.
                </p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link href="/breeds">
                <Button variant="secondary" size="md">
                  <ArrowLeft className="h-4 w-4 text-gold" aria-hidden="true" />
                  <span>Back to All Breeds</span>
                </Button>
              </Link>
              <Link href={isBuffalo ? "/buffaloes" : "/cows"}>
                <Button variant="primary" size="md">
                  <span>Browse {isBuffalo ? "Our Buffaloes" : "Our Cows"}</span>
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
