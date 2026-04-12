# Firebase Setup Guide — GBK Apparels CMS

Complete step-by-step guide to set up Firebase so the no-code CMS works on the live site.

---

## Overview

The CMS uses three Firebase services:

| Service | Purpose |
|---|---|
| **Authentication** | Admin Google Sign-In |
| **Firestore** | Stores editable text content + product cards |
| **Storage** | Hosts uploaded images (products, hero, sections) |

---

## Step 1 — Create / Open the Firebase Project

1. Go to [https://console.firebase.google.com](https://console.firebase.google.com)
2. Sign in with your Google account
3. Click **"gbk-apparels"** project (already created)

---

## Step 2 — Enable Google Authentication

This lets you sign in to the CMS with your Google account.

1. In the left sidebar click **Build → Authentication**
2. Click **Get started** (if first time)
3. Click the **Sign-in method** tab
4. Click **Google** in the provider list
5. Toggle **Enable** to ON
6. Set **Project support email** to `gbkapparels@gmail.com`
7. Click **Save**

> Your Google account is now allowed to sign in. Only authenticated users can edit — visitors cannot.

---

## Step 3 — Create Firestore Database

This stores all editable text and product data.

1. In the left sidebar click **Build → Firestore Database**
2. Click **Create database**
3. Choose **Start in test mode** → click **Next**
4. Select region: **asia-south1 (Mumbai)** — closest to Hyderabad
5. Click **Enable**

### Set Firestore Security Rules

1. Click the **Rules** tab in Firestore
2. Replace all existing rules with:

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

3. Click **Publish**

> This allows anyone to **read** (needed for the website to load content) but only **signed-in admins** to **write** (edit content).

---

## Step 4 — Enable Firebase Storage

This stores uploaded images when you change them via the CMS.

1. In the left sidebar click **Build → Storage**
2. Click **Get started**
3. Choose **Start in test mode** → click **Next**
4. Select region: **asia-south1 (Mumbai)**
5. Click **Done**

### Set Storage Security Rules

1. Click the **Rules** tab in Storage
2. Replace all existing rules with:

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

3. Click **Publish**

---

## Step 5 — Add Authorised Domain (for production)

When you deploy the site to a live domain (e.g. `gbkapparels.com`), you need to whitelist it so Google Sign-In works.

1. Go to **Authentication → Settings → Authorised domains**
2. Click **Add domain**
3. Enter your domain, e.g. `gbkapparels.com`
4. Click **Add**

> `localhost` is already whitelisted by default for development.

---

## Step 6 — Verify Everything Works

1. Run the dev server:
   ```bash
   npm run dev
   ```
2. Open [http://localhost:5173](http://localhost:5173)
3. Click the `🔒` button in the **bottom-right corner**
4. Click **Sign in with Google**
5. Complete the Google sign-in flow
6. You should now see the `✏️ Edit Site` button

If sign-in works, all three services (Auth, Firestore, Storage) are correctly set up.

---

## Troubleshooting

### "This app is not authorised to use Firebase Authentication"
- Make sure Google is enabled in Authentication → Sign-in method
- Make sure your domain is in Authentication → Settings → Authorised domains

### "Missing or insufficient permissions"
- Firestore or Storage rules are not published correctly
- Re-paste the rules from Step 3 / Step 4 and click Publish

### "Popup closed by user"
- Not an error — the user closed the Google sign-in popup
- Try clicking Sign in again

### Sign-in works but edits don't save
- Check Firestore rules are set to allow authenticated writes
- Open browser DevTools (F12) → Console tab for error details

### Images don't upload
- Check Storage rules are published
- Check the file is an image format (jpg, png, webp)
- Check browser console for Storage errors

---

## Firestore Data Structure Reference

After you publish content, Firestore will look like this:

```
gbk-apparels (project)
│
├── site/
│   └── pages (document)
│       ├── home.heroLine1: "The Art of"
│       ├── home.heroLine2: "Custom Fit"
│       ├── home.heroSubtitle: "Experience tailoring..."
│       ├── home.stat1Value: "30+"
│       ├── home.stat1Label: "Years of Craft"
│       ├── story.heroLine1: "The Thread of"
│       ├── story.quote: "Dress is a piece of art..."
│       └── ... (all editable text fields)
│
└── products/ (collection)
    ├── [auto-id] (document)
    │   ├── title: "Heritage Sherwani"
    │   ├── subtitle: "Banarasi Silk Blend"
    │   ├── badge: "Popular"
    │   ├── section: "ethnic"
    │   ├── imageUrl: "https://firebasestorage..."
    │   ├── order: 0
    │   └── createdAt: Timestamp
    │
    └── [auto-id] (document)
        ├── title: "Executive Blazer"
        ├── section: "formal"
        └── ...
```

---

## Firebase Storage Folder Structure

Uploaded images are organised automatically:

```
Firebase Storage
├── content/
│   ├── home/
│   │   ├── home.heroImage/
│   │   ├── home.bentoImage1/
│   │   └── home.bentoImage2/
│   └── story/
│       ├── story.heroImage/
│       ├── story.fabric1/
│       └── ...
└── products/
    ├── 1720000000000_sherwani.jpg
    ├── 1720000000001_blazer.png
    └── ...
```

---

## Monthly Free Tier Limits

Firebase free tier (Spark plan) is more than enough for this site:

| Service | Free Limit | Expected Usage |
|---|---|---|
| Authentication | 10,000 sign-ins/month | ~1–2/month (admin only) |
| Firestore reads | 50,000/day | ~500/day |
| Firestore writes | 20,000/day | ~10/day (edits only) |
| Storage | 5 GB stored, 1 GB/day download | ~100 MB images |

> No credit card required on the free Spark plan.

---

## Support

- Firebase docs: [https://firebase.google.com/docs](https://firebase.google.com/docs)
- Email: [gbkapparels@gmail.com](mailto:gbkapparels@gmail.com)
