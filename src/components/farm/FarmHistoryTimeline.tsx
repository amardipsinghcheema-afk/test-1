"use client";

import { motion } from "framer-motion";
import { Calendar, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { FarmMilestoneItem } from "@/lib/farm/queries";
import { fadeUpLuxury } from "@/lib/motion";

export function FarmHistoryTimeline({ milestones }: { milestones: FarmMilestoneItem[] }) {
  return (
    <div className="relative mx-auto max-w-4xl">
      {/* Vertical Gold Timeline Spine */}
      <div
        aria-hidden="true"
        className="absolute left-5 top-0 bottom-0 w-[1px] bg-gradient-to-b from-gold via-emerald/60 to-transparent sm:left-1/2 sm:-translate-x-1/2"
      />

      <ol className="space-y-10">
        {milestones.map((item, idx) => {
          const alignRight = idx % 2 === 1;
          return (
            <motion.li
              key={item.id}
              variants={fadeUpLuxury}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="relative grid grid-cols-1 items-start sm:grid-cols-2 sm:gap-10"
            >
              {/* Glowing Timeline Node */}
              <div
                aria-hidden="true"
                className="absolute left-5 top-5 z-10 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full border-2 border-gold bg-obsidian shadow-[0_0_16px_rgba(214,182,110,0.65)] sm:left-1/2"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              </div>

              <div
                className={`pl-12 sm:pl-0 ${
                  alignRight ? "sm:col-start-2 sm:pl-6" : "sm:col-start-1 sm:pr-6 sm:text-right"
                }`}
              >
                <div className="rounded-md border border-gold/25 bg-charcoal/90 p-6 shadow-[0_18px_48px_rgba(0,0,0,0.45)] transition hover:border-gold/60">
                  <div
                    className={`flex flex-wrap items-center gap-2 ${
                      alignRight ? "justify-start" : "sm:justify-end"
                    }`}
                  >
                    <Badge variant="gold" showDot>
                      <Calendar className="h-3 w-3" aria-hidden="true" />
                      {item.year}
                    </Badge>
                    {item.isVerified && (
                      <Badge variant="emerald">
                        <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        Verified Record
                      </Badge>
                    )}
                  </div>

                  <h3 className="mt-3 font-serif text-2xl text-ivory">{item.titleEn}</h3>
                  {item.titlePa && (
                    <p lang="pa" className="font-punjabi mt-1 text-sm text-gold-light">
                      {item.titlePa}
                    </p>
                  )}
                  <p className="mt-2.5 text-sm leading-relaxed text-ivory-muted">
                    {item.descriptionEn}
                  </p>
                </div>
              </div>
            </motion.li>
          );
        })}
      </ol>
    </div>
  );
}
