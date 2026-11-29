# Account-Owner Actions Required (Beginner-Friendly Checklist)

Nothing in your live production Firebase project or Cloudflare account was changed automatically. Complete these quick steps in order before deploying:

## 1. Enable Email/Password Login in Firebase Console
1. Open [Firebase Console](https://console.firebase.google.com/) and select project **`fine-dispatch-10z9n`**.
2. Go to **Authentication -> Sign-in method**.
3. Click **Add new provider -> Email/Password**, toggle **Enable** ON, and click **Save**.
4. Confirm Google Sign-In is enabled and your production domain (`food-quality-identifier.vaidikmakwana2009.workers.dev`) is listed under **Settings -> Authorized domains**.

## 2. Deploy Firestore Rules (Admin Email & Custom Claims)
Firestore rules (`firestore.rules`) grant admin access strictly when `email_verified == true` and either the user has Firebase custom claims (`admin == true` or `role == 'admin'`) or matches the verified bootstrapped admin email (`thakorharesh62613@gmail.com`).
1. Push updated database rules to project **`fine-dispatch-10z9n`**:
```bash
firebase deploy --only firestore:rules --project fine-dispatch-10z9n
```
*(Or paste `firestore.rules` into Firebase Console -> Firestore Database -> Rules -> Publish. You may also optionally grant custom claims `{ admin: true }` to additional admin accounts via Firebase Admin SDK.)*

## 3. Connect Cloudflare KV Namespace & Set Secrets
1. Create the rate-limit KV namespace:
   ```bash
   npx wrangler kv namespace create RATE_LIMIT_KV
   ```
2. Add the printed KV binding to `wrangler.jsonc`:
   ```json
   "kv_namespaces": [
     { "binding": "RATE_LIMIT_KV", "id": "<YOUR_KV_NAMESPACE_ID>" }
   ]
   ```
3. Store your private secrets cleanly in Cloudflare (never commit secrets into files):
   ```bash
   npx wrangler secret put GEMINI_API_KEY
   npx wrangler secret put CSRF_SECRET
   npx wrangler secret put CRON_SECRET
   npx wrangler secret put ADMIN_EMAIL
   ```

## 4. Connect GitHub Backup & Deploy (When Ready)
Verify your build before pushing or deploying:
```bash
npm run lint && npm run build
npx wrangler deploy
```

## 5. Verify PWA Installation on Android / iPhone
1. Open your HTTPS site (`food-quality-identifier.vaidikmakwana2009.workers.dev`) in Chrome (Android) or Safari (iOS).
2. Tap **Install App** (Android) or **Share -> Add to Home Screen** (iOS).
3. Test offline pantry viewing by enabling Airplane Mode after loading once.
