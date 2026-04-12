# GBK Apparels — Official Website

> **Top Label Manufacturer in Hyderabad** | Custom Fit Clothing | Ethnic Wear | Corporate Uniforms

A smooth, multi-page editorial website with a built-in no-code CMS — edit text, swap images and manage products directly from the live site without touching any code.

---

## Tech Stack

| Layer | Tool |
|---|---|
| Frontend | React 19 + Vite 7 |
| Styling | Tailwind CSS v4 (@tailwindcss/vite) |
| Routing | React Router v7 |
| Animations | Framer Motion |
| Backend / CMS | Firebase (Auth + Firestore + Storage) |
| Email | EmailJS |
| Icons | Material Symbols Outlined + Lucide React |

---

## Pages

| Route | Page |
|---|---|
| `/` | Home — hero, bento grid, featured collections, CTA |
| `/our-story` | Our Story — brand heritage, fabric process, timeline |
| `/collection` | Collection — formal suite, ethnic anthology, casual & festive |
| `/custom-fit` | Custom Fit — measurements, inquiry form |

---

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run the dev server
```bash
npm run dev
```

### 3. Build for production
```bash
npm run build
```

---

## Firebase Setup (required for CMS)

### Step 1 — Enable Google Sign-In
Firebase Console → `gbk-apparels` → **Authentication** → Sign-in method → Enable **Google**

### Step 2 — Create Firestore Database
Firebase Console → **Firestore Database** → Create database → Start in **test mode**

### Step 3 — Enable Storage
Firebase Console → **Storage** → Get started → Start in **test mode**

### Step 4 — Set Security Rules

**Firestore Rules** (Firestore → Rules tab):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

**Storage Rules** (Storage → Rules tab):
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

---

## Using the CMS (No-Code Editor)

### Login
1. Open the live site
2. Click the `🔒` button in the **bottom-right corner**
3. Click **Sign in with Google** — use your admin Google account

### Editing Content
Once signed in, the `✏️ Edit Site` button appears bottom-right.

1. Click **Edit Site** — an orange banner appears at the top
2. **Click any headline or paragraph** to edit it inline
3. **Hover any image** → click the "Change Image" overlay to upload a new one
4. Click **Publish** to save all changes live instantly
5. Click **Discard** to cancel without saving

### Managing Products (Collection Page)
Navigate to `/collection` while in Edit Mode:

- **Add a product** — click `+ Add Product` in any section (Formal / Ethnic / Casual)
  - Upload an image, enter title, subtitle, badge and section
  - Click **Add to Collection** → appears on the live site immediately
- **Edit a product** — hover a card → click the `✏️` icon
- **Delete a product** — hover a card → click `🗑️` → click again to confirm

### What is editable
| Page | Editable fields |
|---|---|
| Home | Hero title, subtitle, stats, CTA text, hero image, bento images |
| Our Story | Hero title, subtitle, quote, fabric section text, all images |
| Collection | Section titles, all product cards (full CRUD) |
| Custom Fit | Hero title, subtitle |

---

## Project Structure

```
src/
├── assets/image/         # Local product & section images
├── contexts/
│   ├── AuthContext.jsx   # Firebase Google Auth
│   └── ContentContext.jsx# Firestore content + edit mode + product CRUD
├── components/
│   ├── Navbar.jsx        # Glass navbar with router links
│   ├── Footer.jsx        # Footer with contact & privacy modals
│   ├── EditFAB.jsx       # Floating edit / publish button
│   ├── EditableText.jsx  # Inline contentEditable text wrapper
│   ├── EditableImage.jsx # Image with upload overlay in edit mode
│   ├── ProductModal.jsx  # Add / edit product modal
│   ├── ContactFormModal.jsx  # EmailJS contact form
│   └── PrivacyPolicyModal.jsx
├── pages/
│   ├── Home.jsx
│   ├── OurStory.jsx
│   ├── Collection.jsx    # Dynamic products from Firestore
│   └── CustomFit.jsx
├── lib/
│   └── firebase.js       # Firebase app init
├── App.jsx               # Routes + providers
├── main.jsx              # BrowserRouter entry
└── index.css             # Tailwind v4 @theme (custom color system)
```

---

## Firestore Data Structure

```
/site/pages           → flat key-value map of all editable text
                        e.g. { "home.heroLine1": "The Art of", ... }

/products (collection)
  [docId] → {
    title:    string
    subtitle: string
    badge:    string
    section:  "formal" | "ethnic" | "casual"
    imageUrl: string   (Firebase Storage URL)
    order:    number
    createdAt: Timestamp
  }
```

---

## SEO

- **Target keyword:** Top label manufacturer in Hyderabad
- Full meta stack: `description`, `keywords`, geo tags (`geo.region`, `geo.position`), Open Graph, Twitter Card
- **JSON-LD** structured data: `Organization` + `LocalBusiness` schemas with Hyderabad address
- Per-page `document.title` and canonical URL updates via `useEffect`
- Footer keyword band for supplementary crawl signal

---

## Contact & Social

- Email: [gbkapparels@gmail.com](mailto:gbkapparels@gmail.com)
- Instagram: [@gbkapparel](https://www.instagram.com/gbkapparel)
- Location: [Hyderabad, Telangana](https://share.google/3CugdNVGMTjkmF8pa)

---

© 2025 GBK Apparels. All rights reserved.
