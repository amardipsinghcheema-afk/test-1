export interface CommunicationTemplateItem {
  slug: string;
  category: string;
  titleEn: string;
  titlePa: string;
  subjectEn: string;
  bodyEn: string;
  bodyPa: string;
}

/**
 * Editable Professional Business Communication Templates (Phase 8 Section 16).
 * Strictly courteous, transparent, and free of fabricated prices, stock, or delivery promises.
 */
export const DEFAULT_COMMUNICATION_TEMPLATES: CommunicationTemplateItem[] = [
  {
    slug: "general-enquiry-ack",
    category: "General",
    titleEn: "General Enquiry Acknowledgement",
    titlePa: "ਆਮ ਪੁੱਛਗਿੱਛ ਪ੍ਰਾਪਤੀ",
    subjectEn: "Thank you for contacting Ranja Dairy Farmer ({{referenceCode}})",
    bodyEn:
      "Dear {{customerName}},\n\nThank you for reaching out to Ranja Dairy Farmer (Ranjeetpur, Est. 2017). We have received your enquiry under reference {{referenceCode}} and an authorized farm representative will respond to you shortly.\n\nWarm regards,\nRanja Dairy Farmer\nRooted in Tradition. Rich in Freshness.\nMobile: 2366328231",
    bodyPa:
      "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ {{customerName}} ਜੀ,\n\nਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ (ਰਣਜੀਤਪੁਰ, ਸਥਾਪਨਾ 2017) ਨਾਲ ਸੰਪਰਕ ਕਰਨ ਲਈ ਧੰਨਵਾਦ। ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ({{referenceCode}}) ਪ੍ਰਾਪਤ ਹੋ ਗਈ ਹੈ। ਸਾਡਾ ਪ੍ਰਤੀਨਿਧੀ ਜਲਦੀ ਤੁਹਾਡੇ ਨਾਲ ਸੰਪਰਕ ਕਰੇਗਾ।\n\nਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।",
  },
  {
    slug: "dairy-product-info",
    category: "Product",
    titleEn: "Dairy Product Information Response",
    titlePa: "ਡੇਅਰੀ ਉਤਪਾਦ ਜਾਣਕਾਰੀ",
    subjectEn: "Product Information Request — {{productName}} ({{referenceCode}})",
    bodyEn:
      "Dear {{customerName}},\n\nThank you for your interest in {{productName}} from Ranja Dairy Farmer. Please note that product packaging options, current availability, and pricing are confirmed directly by our farm office prior to any commitment.\n\nPlease reply with your preferred time for a brief call from Ranjeetpur.\n\nRegards,\nRanja Dairy Farmer",
    bodyPa:
      "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ {{customerName}} ਜੀ, {{productName}} ਬਾਰੇ ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ਲਈ ਧੰਨਵਾਦ। ਉਪਲਬਧਤਾ ਅਤੇ ਪੈਕਿੰਗ ਦੀ ਪੁਸ਼ਟੀ ਸਾਡੇ ਫਾਰਮ ਵੱਲੋਂ ਸਿੱਧੀ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।",
  },
  {
    slug: "product-availability-response",
    category: "Availability",
    titleEn: "Product Availability Update",
    titlePa: "ਉਤਪਾਦ ਉਪਲਬਧਤਾ ਜਾਣਕਾਰੀ",
    subjectEn: "Availability Update for Your Enquiry ({{referenceCode}})",
    bodyEn:
      "Dear {{customerName}},\n\nFollowing up on reference {{referenceCode}}, we are sharing our current availability update for your requested dairy item(s): [Insert Verified Status Here].\n\nPlease confirm if you would like to discuss details further with our farm representative.\n\nRegards,\nRanja Dairy Farmer",
    bodyPa:
      "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ {{customerName}} ਜੀ, ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ({{referenceCode}}) ਦੇ ਸੰਬੰਧ ਵਿੱਚ ਮੌਜੂਦਾ ਉਪਲਬਧਤਾ ਦੀ ਜਾਣਕਾਰੀ ਸਾਂਝੀ ਕੀਤੀ ਜਾ ਰਹੀ ਹੈ।",
  },
  {
    slug: "bulk-supply-ack",
    category: "Bulk Supply",
    titleEn: "Bulk Supply & Commercial Enquiry Acknowledgement",
    titlePa: "ਥੋਕ ਸਪਲਾਈ ਪੁੱਛਗਿੱਛ ਪ੍ਰਾਪਤੀ",
    subjectEn: "Commercial Supply Enquiry Received — {{businessName}} ({{referenceCode}})",
    bodyEn:
      "Dear {{contactPerson}},\n\nThank you for submitting a commercial dairy supply enquiry on behalf of {{businessName}} (Ref: {{referenceCode}}). An authorized representative of Ranja Dairy Farmer will review your requested items, frequency, and delivery area to discuss feasibility directly.\n\nPlease note that all supply terms, availability, and pricing require direct farm confirmation.\n\nWarm regards,\nRanja Dairy Farmer, Ranjeetpur",
    bodyPa:
      "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ {{contactPerson}} ਜੀ, {{businessName}} ਵੱਲੋਂ ਥੋਕ ਡੇਅਰੀ ਸਪਲਾਈ ਪੁੱਛਗਿੱਛ ({{referenceCode}}) ਲਈ ਧੰਨਵਾਦ। ਸਾਡਾ ਅਧਿਕਾਰਤ ਪ੍ਰਤੀਨਿਧੀ ਤੁਹਾਡੇ ਨਾਲ ਸਿੱਧਾ ਸੰਪਰਕ ਕਰੇਗਾ।",
  },
  {
    slug: "farm-visit-ack",
    category: "Farm Visit",
    titleEn: "Farm Visit Request Acknowledgement",
    titlePa: "ਫਾਰਮ ਵਿਜ਼ਿਟ ਬੇਨਤੀ ਪ੍ਰਾਪਤੀ",
    subjectEn: "Farm Visit Enquiry Received — {{referenceCode}} (Confirmation Pending)",
    bodyEn:
      "Dear {{visitorName}},\n\nThank you for your interest in visiting Ranja Dairy Farmer in Ranjeetpur (Ref: {{referenceCode}}). Please note this message acknowledges receipt of your enquiry only and is not a confirmed visit appointment. Our farm owner will review your preferred date and contact you to confirm availability.\n\nWarm regards,\nRanja Dairy Farmer",
    bodyPa:
      "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ {{visitorName}} ਜੀ, ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ ਵਿਜ਼ਿਟ ਪੁੱਛਗਿੱਛ ({{referenceCode}}) ਪ੍ਰਾਪਤ ਹੋ ਗਈ ਹੈ। ਕਿਰਪਾ ਕਰਕੇ ਧਿਆਨ ਦਿਓ ਕਿ ਵਿਜ਼ਿਟ ਫਾਰਮ ਮਾਲਕ ਦੀ ਪੁਸ਼ਟੀ ਤੋਂ ਬਾਅਦ ਹੀ ਤੈਅ ਮੰਨੀ ਜਾਵੇਗੀ।",
  },
  {
    slug: "follow-up-communication",
    category: "Follow-Up",
    titleEn: "Customer Follow-Up Check-In",
    titlePa: "ਗਾਹਕ ਫਾਲੋ-ਅੱਪ ਸੁਨੇਹਾ",
    subjectEn: "Following Up on Your Ranja Dairy Farmer Enquiry ({{referenceCode}})",
    bodyEn:
      "Dear {{customerName}},\n\nWe are following up regarding your recent enquiry ({{referenceCode}}) with Ranja Dairy Farmer. Please let us know if you need any further verified information regarding our dairy offerings or farm.\n\nWarm regards,\nRanja Dairy Farmer • Mobile: 2366328231",
    bodyPa:
      "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ {{customerName}} ਜੀ, ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ({{referenceCode}}) ਦੇ ਸੰਬੰਧ ਵਿੱਚ ਜੇਕਰ ਤੁਹਾਨੂੰ ਹੋਰ ਜਾਣਕਾਰੀ ਚਾਹੀਦੀ ਹੈ ਤਾਂ ਕਿਰਪਾ ਕਰਕੇ ਸਾਨੂੰ ਦੱਸੋ।",
  },
  {
    slug: "enquiry-resolution",
    category: "Resolution",
    titleEn: "Enquiry Resolution Summary",
    titlePa: "ਪੁੱਛਗਿੱਛ ਸਮਾਪਤੀ ਸੁਨੇਹਾ",
    subjectEn: "Enquiry Resolved — Thank You ({{referenceCode}})",
    bodyEn:
      "Dear {{customerName}},\n\nWe have marked your enquiry ({{referenceCode}}) as resolved following our discussion. Thank you for connecting with Ranja Dairy Farmer—we remain available whenever you wish to reach out again.\n\nRooted in Tradition. Rich in Freshness.\nRanja Dairy Farmer, Ranjeetpur",
    bodyPa:
      "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ {{customerName}} ਜੀ, ਤੁਹਾਡੀ ਪੁੱਛਗਿੱਛ ({{referenceCode}}) ਦਾ ਨਿਪਟਾਰਾ ਕਰ ਦਿੱਤਾ ਗਿਆ ਹੈ। ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ ਨਾਲ ਜੁੜਨ ਲਈ ਧੰਨਵਾਦ।",
  },
];

export function renderTemplateString(
  template: string,
  variables: Record<string, string>
): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key: string) => variables[key] ?? "");
}

export function buildBrandedEmailHtml(subject: string, bodyText: string): string {
  const escapedBody = bodyText
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/\n/g, "<br/>");

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8" /><title>${subject}</title></head>
<body style="margin:0;padding:24px;background:#080A09;color:#FFF8E7;font-family:Inter,Arial,sans-serif;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:620px;margin:0 auto;background:#171717;border:1px solid #D6B66E;border-radius:6px;overflow:hidden;">
    <tr>
      <td style="padding:24px 28px;border-bottom:1px solid rgba(214,182,110,0.3);background:#080A09;">
        <div style="font-size:11px;letter-spacing:2px;color:#D6B66E;text-transform:uppercase;">Established 2017 • Ranjeetpur</div>
        <div style="margin-top:6px;font-family:Georgia,serif;font-size:24px;color:#FFF8E7;">Ranja Dairy Farmer</div>
        <div style="margin-top:4px;font-family:Georgia,serif;font-style:italic;font-size:13px;color:#D6B66E;">Rooted in Tradition. Rich in Freshness.</div>
      </td>
    </tr>
    <tr>
      <td style="padding:28px;font-size:14px;line-height:1.7;color:#FFF8E7;">
        ${escapedBody}
      </td>
    </tr>
    <tr>
      <td style="padding:18px 28px;border-top:1px solid rgba(214,182,110,0.2);background:#080A09;font-size:11px;color:rgba(255,248,231,0.65);">
        Ranja Dairy Farmer • Address: Ranjeetpur • Mobile: 2366328231<br/>
        ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।
      </td>
    </tr>
  </table>
</body>
</html>`;
}
