"use client";

import { motion } from "framer-motion";
import { Award, Droplets, FlaskConical, HeartHandshake, Landmark, ShieldCheck } from "lucide-react";
import { Card, CardContent } from "@/components/ui/Card";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BRAND_INFO } from "@/config/brand";
import { fadeUpLuxury, staggerContainer } from "@/lib/motion";

const CONFIRMED_VALUES = [
  {
    icon: Droplets,
    title: "Freshness",
    description:
      "Focusing on timely, direct farm handling so customers experience natural freshness straight from Ranja Dairy Farmer.",
  },
  {
    icon: Landmark,
    title: "Farming Tradition",
    description:
      "Rooted in Ranjeetpur since 2017, preserving time-honored rural dairy practices passed down through hands-on stewardship.",
  },
  {
    icon: ShieldCheck,
    title: "Dairy Product Quality",
    description:
      "Consistent attention to cleanliness and care across every dairy offering confirmed and presented by our farm.",
  },
  {
    icon: Award,
    title: "Responsible Animal Care",
    description:
      "Treating our cows and buffaloes with daily attentiveness, calm surroundings, and respectful livestock management.",
  },
  {
    icon: HeartHandshake,
    title: "Customer Service",
    description:
      "Clear communication, responsive enquiries, and long-term trust with every household and local buyer we serve.",
  },
];

export function BusinessValuesSection() {
  return (
    <section
      id="our-values"
      aria-label="Business Values and Quality"
      className="border-b border-gold/15 bg-gradient-to-b from-obsidian via-[#0D1310] to-obsidian py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-12">
        <SectionHeading
          align="center"
          eyebrow="Our Guiding Principles"
          title="Values Rooted in Tradition"
          subtitle="Five foundational commitments that guide daily work at Ranja Dairy Farmer—presented transparently without overstated claims."
        />

        {/* Owner-Confirmed Quality Pride Pledge (Punjabi + English) */}
        <div className="mx-auto mt-8 max-w-3xl rounded-md border border-gold/40 bg-gradient-to-r from-charcoal via-[#101C15] to-charcoal px-6 py-5 text-center shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.2em] text-gold uppercase">
            <FlaskConical className="h-3.5 w-3.5 text-emerald-light" aria-hidden="true" />
            <span>Open Transparency Pledge</span>
          </div>
          <p
            lang="pa"
            className="font-punjabi mt-2 text-lg font-semibold leading-snug text-gold-light sm:text-xl"
          >
            {BRAND_INFO.qualityPledgePa}
          </p>
          <p className="mt-1.5 font-serif text-sm italic text-ivory-muted sm:text-base">
            &ldquo;{BRAND_INFO.qualityPledgeEn}&rdquo;
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5"
        >
          {CONFIRMED_VALUES.map((value) => {
            const Icon = value.icon;
            return (
              <motion.div key={value.title} variants={fadeUpLuxury} className="h-full">
                <Card interactive className="flex h-full flex-col">
                  <CardContent className="flex flex-1 flex-col pt-6">
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-sm border border-gold/35 bg-obsidian text-gold">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-serif text-xl text-ivory">{value.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ivory-muted">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
