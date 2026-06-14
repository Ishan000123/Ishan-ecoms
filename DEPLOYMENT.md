# MyFrido — Deployment Guide

Deploy the MyFrido MERN store with **MongoDB Atlas** (database) and **Render** (hosting).

---

## Step 1: MongoDB Atlas (Cloud Database)

1. Go to [mongodb.com/atlas](https://www.mongodb.com/atlas) and create a free account.
2. Create a **free M0 cluster** (choose a region close to you, e.g. Mumbai `ap-south-1`).
3. Under **Database Access**, create a database user with username + password.
4. Under **Network Access**, click **Add IP Address** → **Allow Access from Anywhere** (`0.0.0.0/0`) so Render can connect.
5. Click **Connect** on your cluster → **Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<password>` with your actual password and append the database name:
   ```
   mongodb+srv://myuser:mypass@cluster0.xxxxx.mongodb.net/myfrido?retryWrites=true&w=majority
   ```

### Local development

In `backend/.env`:
```env
MONGO_URI=mongodb://127.0.0.1:27017/myfrido
```

Make sure MongoDB is running locally, then seed the database:
```bash
npm run seed
```

Admin login after seeding: `admin@myfrido.com` / `password123`

---

## Step 2: Push Code to GitHub

```bash
git add .
git commit -m "Rebrand to MyFrido and add deployment config"
git push origin master
```

---

## Step 3: Deploy on Render

1. Go to [dashboard.render.com](https://dashboard.render.com) and sign in with GitHub.
2. Click **New +** → **Web Service** → connect your repository.
3. Configure:
   | Setting | Value |
   |---|---|
   | **Name** | `myfrido` |
   | **Runtime** | Node |
   | **Build Command** | `npm run render-build` |
   | **Start Command** | `npm start` |
   | **Plan** | Free |

4. Add **Environment Variables** (Settings → Environment):

   | Key | Value |
   |---|---|
   | `NODE_ENV` | `production` |
   | `MONGO_URI` | Your Atlas connection string from Step 1 |
   | `JWT_SECRET` | A long random string (e.g. generate with `openssl rand -hex 32`) |
   | `FRONTEND_URL` | Your Render URL, e.g. `https://myfrido.onrender.com` |
   | `RAZORPAY_KEY_ID` | Your Razorpay key |
   | `RAZORPAY_KEY_SECRET` | Your Razorpay secret |
   | `CLOUDINARY_CLOUD_NAME` | Your Cloudinary cloud name |
   | `CLOUDINARY_API_KEY` | Your Cloudinary API key |
   | `CLOUDINARY_API_SECRET` | Your Cloudinary API secret |
   | `GMAIL_USER` | (optional) Email for order notifications |
   | `GMAIL_PASS` | (optional) App password for Gmail |

5. Click **Deploy**. Render will build the React frontend and start the Express server on one URL.

6. After the first deploy, seed the production database from your local machine:
   ```bash
   # Temporarily point to Atlas in backend/.env, then:
   npm run seed
   ```

---

## Step 4: Verify

- Visit your Render URL (e.g. `https://myfrido.onrender.com`)
- Check `/about`, `/return`, `/disclaimer` pages
- Log in with admin credentials and verify the dashboard works
- Place a test order using Razorpay test keys

---

## Troubleshooting

| Issue | Fix |
|---|---|
| `MongoDB connection error` | Check `MONGO_URI`, Atlas IP whitelist, and password encoding (URL-encode special chars) |
| Blank page after deploy | Ensure `NODE_ENV=production` and build completed without errors |
| CORS errors | Set `FRONTEND_URL` to your exact Render URL (no trailing slash) |
| Free tier sleeps | Render free tier spins down after inactivity; first request may take ~30s |

---

## Architecture

```
Browser → Render (Node/Express :5000)
              ├── /api/*  → Express API routes
              ├── MongoDB Atlas (cloud database)
              └── /*      → React build (frontend/build)
```

One Render web service serves both the API and the React frontend in production.
