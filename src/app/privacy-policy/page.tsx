import { BRAND_INFO } from "@/config/brand";

export const metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 px-4 py-16 sm:px-6 lg:py-24">
      <p className="text-xs font-semibold tracking-[0.2em] text-gold uppercase">Legal Notice</p>
      <h1 className="font-serif text-4xl text-ivory">Privacy Policy</h1>
      <p className="text-sm leading-relaxed text-ivory-muted">
        {BRAND_INFO.businessName} ({BRAND_INFO.address}, Established {BRAND_INFO.establishedYear})
        respects visitor privacy. Information submitted through our Customer Enquiry forms—such as
        your name, contact number, and enquiry message—is used solely to respond to your dairy
        product or farm enquiry.
      </p>
      <p className="text-sm leading-relaxed text-ivory-muted">
        This legal page is backed by the Website Content Management system and will be finalized
        with owner-reviewed legal text in Phase 7 and Phase 9.
      </p>
    </div>
  );
}
