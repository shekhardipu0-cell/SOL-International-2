# SOL International — Website (Next.js)

## রান করার নিয়ম (How to run)

```bash
npm install
npm run dev
```

তারপর ব্রাউজারে `http://localhost:3000` খুলুন।

Production build:
```bash
npm run build
npm start
```

## Pages
- `/` — Home
- `/products` — Full product catalog (search + category tabs: APIs, Excipients, Nutraceuticals, Industrial & Salts)
- `/about` — About Us
- `/contact` — Contact / quote request form

## Data
প্রোডাক্ট লিস্ট `lib/products.json`-এ আছে — আপনার আপলোড করা তিনটি এক্সেল ফাইল
(Excipient List, API Only CAS & HS Codes, Extract CAS & HS) থেকে তৈরি করা হয়েছে।
মোট প্রোডাক্ট: 366+। ভবিষ্যতে product add/edit/remove করতে চাইলে এই JSON ফাইল
সরাসরি এডিট করলেই হবে (name, cas, hs, note ফিল্ড)।

## Logo
`public/logo.png` — আপনার আপলোড করা কোম্পানি লোগো।

## Partner logos
Home ও About পেজের "Trusted Global Partnerships" মার্কি সেকশনে `solint-bd.com`
থেকে নেওয়া principal partner logo গুলো ব্যবহার করা হয়েছে (`components/PartnerLogos.tsx`)।
