import { BRAND_INFO } from "@/config/brand";

export const metadata = { title: "Terms and Conditions" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-16 sm:px-6 lg:py-24">
      <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Legal Notice</p>
      <h1 className="font-serif text-4xl text-ivory">Terms and Conditions</h1>
      <p className="text-sm leading-relaxed text-ivory-muted">
        All brand marks, photography, design assets, and official copy displayed on this website
        belong to {BRAND_INFO.businessName} ({BRAND_INFO.address}, Established{" "}
        {BRAND_INFO.establishedYear}). Product enquiries submitted online are non-binding requests
        for availability and direct confirmation from {BRAND_INFO.businessName}.
      </p>
      <p className="text-sm leading-relaxed text-ivory-muted">
        Complete legal terms will be finalized and editable via the Admin Dashboard in Phase 7 and
        Phase 9.
      </p>
    </div>
  );
}
