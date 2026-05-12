# StyleMuse — Deploy to Railway in 5 Minutes

## Step 1 — Get Free Accounts (all free tier)

### MongoDB Atlas (database)
1. Go to https://mongodb.com/atlas → Sign up free
2. Create a free cluster (M0 — Free Forever)
3. Database Access → Add user → username + password
4. Network Access → Add IP → Allow Access from Anywhere (0.0.0.0/0)
5. Connect → Compass → copy the connection string
   Looks like: `mongodb+srv://user:pass@cluster0.xxxxx.mongodb.net`

### Cloudinary (image storage)
1. Go to https://cloudinary.com → Sign up free
2. Dashboard → copy: Cloud Name, API Key, API Secret

### Anthropic (AI)
1. Go to https://console.anthropic.com → Get API key
   Looks like: `sk-ant-api03-...`

---

## Step 2 — Deploy Backend on Railway

1. Go to https://railway.app → Sign up with GitHub
2. New Project → Deploy from GitHub repo
   (Upload the stylemuse_backend folder to a GitHub repo first)
3. Add Variables (Settings → Variables):

   ```
   MONGODB_URI     = mongodb+srv://user:pass@cluster.mongodb.net/stylemuse
   JWT_SECRET      = any_random_32_char_string
   ANTHROPIC_API_KEY = sk-ant-api03-YOUR_KEY
   CLOUDINARY_CLOUD_NAME = your_cloud_name
   CLOUDINARY_API_KEY    = your_cloudinary_key
   CLOUDINARY_API_SECRET = your_cloudinary_secret
   NODE_ENV        = production
   CORS_ORIGIN     = *
   ```

4. Railway auto-deploys → you get a URL like:
   `https://stylemuse-backend-production.up.railway.app`

5. Seed the database (run once in Railway terminal or locally):
   ```bash
   npm run seed
   ```

---

## Step 3 — Update Flutter App

Open `lib/config/api_config.dart`:
```dart
static const String baseUrl = 'https://stylemuse-backend-production.up.railway.app';
```

---

## Step 4 — Build APK

```bash
cd stylemuse
flutter clean
flutter pub get
flutter build apk --release --split-per-abi
```

APK location:
```
build/app/outputs/flutter-apk/app-release-arm64-v8a.apk
```

Send this APK — it connects to Railway backend from anywhere!

---

## Test Your Backend is Live
Open in browser:
```
https://your-railway-url.up.railway.app/health
```
Should return: `{"success":true,"status":"StyleMuse API ✨"}`
