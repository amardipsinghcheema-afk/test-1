# Ranja Dairy Farmer — Client Administrator Training Manual
# ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ — ਐਡਮਿਨਿਸਟ੍ਰੇਟਰ ਸਿਖਲਾਈ ਗਾਈਡ (English & ਪੰਜਾਬੀ)

**Official Business Identity:** Ranja Dairy Farmer (`ਰਾਂਝਾ ਡੇਅਰੀ ਫਾਰਮਰ`) · Est. 2017 · Ranjeetpur (`ਰਣਜੀਤਪੁਰ`) · Mobile: `2366328231`  
**Official Tagline:** *Rooted in Tradition. Rich in Freshness.* | *ਰਵਾਇਤਾਂ ਨਾਲ ਜੁੜੇ, ਤਾਜ਼ਗੀ ਨਾਲ ਭਰਪੂਰ।*

---

## 1. Secure Administrator Login & Two-Factor Authentication
**ਪੰਜਾਬੀ:** ਸੁਰੱਖਿਅਤ ਐਡਮਿਨ ਲੌਗਇਨ ਅਤੇ ਦੋ-ਪੜਾਵੀ ਸੁਰੱਖਿਆ (2FA)

1. Open `/admin/login` in Chrome, Edge, Firefox, or Safari.
2. Enter your personal administrator email and private password (minimum 12 characters). Never share passwords across staff accounts.
3. If optional **Two-Factor Authentication (TOTP)** is enabled on your account, enter the 6-digit code from your authenticator app.
4. Click **Sign In to Admin Console**.
5. Always click **Secure Sign Out** in the bottom-left sidebar when finished, especially on shared devices.
6. **Password Recovery:** If you forget your password, click the **Password Recovery** tab on `/admin/login` to request a 30-minute single-use recovery token (automatically revokes all old sessions upon reset).

---

## 2. Managing Cows & Buffaloes (`/admin/cows`, `/admin/buffaloes`, `/admin/breeds`)
**ਪੰਜਾਬੀ:** ਗਾਵਾਂ, ਮੱਝਾਂ ਅਤੇ ਨਸਲਾਂ ਦਾ ਪ੍ਰਬੰਧਨ

- **Add a Cow or Buffalo:** Open **Cows Management** (`/admin/cows`) or **Buffaloes Management** (`/admin/buffaloes`) and click **Add Verified Profile**.
- Enter only **owner-verified public details** (name/identifier in English & Punjabi, public tag code, verified breed, optional verified age, and brief summary). Never enter private veterinary or internal operational notes into public fields.
- **Bulk Actions:** Select multiple rows using the checkboxes to **Publish**, **Move to Draft**, **Feature on Homepage**, or **Archive**—a confirmation dialog protects against accidental edits.
- **Breeds (`/admin/breeds`):** Only mark a breed as **Confirmed at Farm** when that breed is actually present at Ranja Dairy Farmer. Unconfirmed breeds remain clearly labelled as **Educational Reference Only**.

---

## 3. Managing Dairy Products, Pricing, Availability & Inventory (`/admin/products`, `/admin/packaging`, `/admin/inventory`)
**ਪੰਜਾਬੀ:** ਦੁੱਧ ਤੋਂ ਬਣੇ ਉਤਪਾਦ, ਕੀਮਤਾਂ, ਉਪਲਬਧਤਾ ਅਤੇ ਸਟਾਕ

- Open **Dairy Products** (`/admin/products`) and click **Add Dairy Product**.
- Use the **Official Bilingual Product Names** consistently:
  - Cow Milk (`ਗਾਂ ਦਾ ਦੁੱਧ`) · Buffalo Milk (`ਮੱਝ ਦਾ ਦੁੱਧ`) · Paneer (`ਪਨੀਰ`) · Curd (`ਦਹੀਂ`) · Desi Ghee (`ਦੇਸੀ ਘਿਉ`) · Butter (`ਮੱਖਣ`) · Lassi (`ਲੱਸੀ`) · **Buttermilk (`ਮੱਖਣੀ`)** · Cream (`ਮਲਾਈ`) · Khoya (`ਖੋਆ`).
- **Pricing & Availability:** Leave prices blank unless explicitly confirmed; unpriced products automatically display *"Confirmed on enquiry"* (`ਕੀਮਤ ਪੁੱਛਗਿੱਛ 'ਤੇ ਦੱਸੀ ਜਾਵੇਗੀ`).
- **3D & Packaging Studio (`/admin/packaging`):** Track conceptual natural-glass packaging proposals across **Draft → Approved → Published** states.
- **Optional Inventory (`/admin/inventory`):** Record verified physical counts with a brief reason. Every adjustment is saved in the immutable ledger.

---

## 4. Managing Homepage Banners, Website CMS, Media & Virtual Tour
**ਪੰਜਾਬੀ:** ਮੁੱਖ ਪੰਨਾ, ਵੈੱਬਸਾਈਟ ਸਮੱਗਰੀ, ਗੈਲਰੀ ਅਤੇ ਵਰਚੁਅਲ ਟੂਰ

- **Homepage Manager (`/admin/homepage`):** Toggle section visibility or schedule publication. Slots #1 (Cinematic Hero) and #2 (Dairy Products Showcase) remain locked to preserve the approved brand concept board.
- **Website CMS (`/admin/cms`):** Edit About Our Farm, Farm History, Business Values, Privacy Policy, and Terms & Conditions with automatic script sanitization, SEO fields, and revision tracking.
- **Media Library (`/admin/media`) & Gallery/Tour (`/admin/gallery-tour`):** Upload only original farm photos or authorized videos with descriptive alt text and ownership attribution. Replace artistic 3D tour zones with real 360° farm panoramas once captured.

---

## 5. Managing English & Punjabi Translations (`/admin/translations`)
**ਪੰਜਾਬੀ:** ਅੰਗਰੇਜ਼ੀ ਅਤੇ ਪੰਜਾਬੀ ਅਨੁਵਾਦ ਪ੍ਰਬੰਧਨ

1. Open **Bilingual Translations** (`/admin/translations`).
2. Check the **Missing Punjabi Translations** counter or toggle **Show Missing / Pending Review Only**.
3. Edit English and Gurmukhi Punjabi side-by-side and inspect the live typography preview (`Playfair Display` + `Noto Serif Gurmukhi`).
4. **Terminology Guard:** The system automatically blocks `ਛਾਛ` and enforces **`ਮੱਖਣੀ`** as the official Punjabi name for Buttermilk.
5. Move translations through **Draft → Awaiting Owner Review → Owner Approved → Published Live**.

---

## 6. Handling Customer Enquiries, Bulk Supply & Farm Visits (`/admin/enquiries`, `/admin/farm-visits`, `/admin/communications`)
**ਪੰਜਾਬੀ:** ਗਾਹਕ ਪੁੱਛਗਿੱਛ, ਥੋਕ ਸਪਲਾਈ ਅਤੇ ਫਾਰਮ ਦੌਰੇ

- **Customer Enquiries (`/admin/enquiries`):** Review General, Dairy Product, Livestock, Commercial Bulk Supply, and Private Feedback records. Customer phone numbers and messages are never exposed publicly.
- **Farm Visits (`/admin/farm-visits`):** Every request arrives as **Received** and requires explicit owner review (**Under Review → Approved / Declined → Completed / Cancelled**). Visits are never auto-confirmed.
- **Communications (`/admin/communications`):** Review and customize all 7 bilingual English/Punjabi enquiry response templates.

---

## 7. Business Settings, 7-Role Staff Access, Analytics & Audit Logs
**ਪੰਜਾਬੀ:** ਵੈੱਬਸਾਈਟ ਸੈਟਿੰਗਾਂ, ਸਟਾਫ਼ ਅਧਿਕਾਰ, ਰਿਪੋਰਟਾਂ ਅਤੇ ਆਡਿਟ ਲੌਗ

- **Website Settings (`/admin/settings`):** Update operating hours, verified public address, interactive map activation, and WhatsApp toggle. Editing the locked business name, logo, or official tagline requires explicit confirmation.
- **Users & 7-Role RBAC (`/admin/users`):** Assign least-privilege roles (`Super Administrator`, `Farm Administrator`, `Livestock Manager`, `Product Manager`, `Content Manager`, `Enquiry Manager`, `Read-Only Staff`).
- **Analytics & CSV (`/admin/analytics`):** Review daily, weekly, monthly, or custom date-range metrics and download formula-safe audited CSV reports.
- **Audit Logs (`/admin/audit-logs`):** Inspect the tamper-evident governance log of all sensitive actions.
