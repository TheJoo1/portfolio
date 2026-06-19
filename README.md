# Youssef Hany Elboraey | Professional Android Developer Portfolio

A production-grade, highly interactive, and premium developer portfolio website designed specifically for mobile engineering managers and recruiters.

This portfolio is tailored for an **Android Developer & Jetpack Compose Specialist** and includes:
- **Client Interface**: Dynamic dark/light responsive layout, custom animations, categorized interactive skills grid, vertical experience timeline, and expandable case-study project cards.
- **Admin Dashboard**: Secure control panel at `/admin` to modify projects, work experience, technical skills, biography description, availability badges, CV document uploads, and contact inquiries without modifying code.

---

## 🛠️ Tech Stack & Architecture

- **Core**: Next.js 14+ (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS v4, custom glassmorphism card designs, ambient radial glow effects
- **Animations**: Framer Motion scroll-triggered reveals (`whileInView`) and modal animations
- **Backend & Auth**: Supabase (Postgres Database, Auth, and Storage bucket uploads)
- **Emails**: Resend API integration for contact form delivery
- **Deployment**: Vercel-ready

---

## 🚀 Fast Start (Zero Configuration Mode)

The website features an **intelligent mock-data fallback**. If no Supabase connection is detected, the application automatically loads predefined high-fidelity projects, experiences, and skills. The contact form and admin dashboard remain fully simulated, allowing you to test everything instantly:

1. **Install Dependencies**:
   ```bash
   npm install
   ```
2. **Start Local Server**:
   ```bash
   npm run dev
   ```
3. **Open Website**: Navigating to `http://localhost:3000` will display the complete live portfolio.
4. **Test Admin Console**: Navigate to `http://localhost:3000/admin`. Since Supabase is offline, you can sign in using:
   - **Email**: `youssefhany200610@gmail.com`
   - **Password**: `admin123`

---

## ☁️ Production Setup (Supabase & Resend)

Follow these step-by-step instructions to connect your real database, enable asset uploads, and host the site on Vercel.

### Step 1: Create Supabase Project
1. Go to [Supabase](https://supabase.com) and sign in or create a free account.
2. Click **New Project** and select your organization.
3. Enter a project name (e.g., `Android Portfolio`), set a secure database password, and select a hosting region close to your target audience.
4. Click **Create new project** and wait a few minutes for the database to provision.

### Step 2: Initialize Database Schema
1. Once provisioned, find the **SQL Editor** tab in the left sidebar menu (marked with a `SQL` terminal icon).
2. Click **New Query** to open an empty SQL window.
3. Open the file `supabase_schema.sql` located at the root of this workspace. Copy its entire content.
4. Paste the queries into the SQL Editor, then click **Run** (or press `Cmd/Ctrl + Enter`).
5. Verify the console outputs success. Tables for `projects`, `experience`, `skills`, `messages`, and `settings` are now initialized with Row Level Security (RLS) policies.

### Step 3: Configure Storage Buckets for Uploads
To upload your profile pictures and CVs from the admin console:
1. Go to the **Storage** tab in the left sidebar menu (marked with a box bucket icon).
2. Click **New Bucket**.
3. Name the bucket exactly: `portfolio`.
4. Turn on the **Public** toggle (so images are visible to visitors).
5. Click **Save**.

### Step 4: Configure Resend for Contact Form Emails
1. Go to [Resend](https://resend.com) and sign up for a free account.
2. Go to **API Keys** in the sidebar and click **Create API Key**.
3. Name it (e.g., `Portfolio Key`), select the **Sending Access** permission, and click **Add**.
4. Copy the generated key (starts with `re_...`).

---

## ⚙️ Setting Up Environment Variables

Create a file named `.env.local` in the root folder (copy from `.env.example`) and fill in the values:

```env
# Get these from Supabase: Project Settings > API
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5...

# Get from Resend: API Keys Page
RESEND_API_KEY=re_your_api_key

# Email Configs
RESEND_FROM_EMAIL=Portfolio Contact <onboarding@resend.dev>
CONTACT_RECEIVER_EMAIL=youssefhany200610@gmail.com
```

*Note: The `onboarding@resend.dev` email can only send messages to the email address registered on the Resend account. To receive messages from arbitrary visitors, verify a custom domain under **Domains** in your Resend account.*

---

## 🔐 Creating Your First Admin Account

Once `.env.local` is configured, restart your local server (`npm run dev`).

1. Go to your **Supabase Dashboard** > **Authentication** > **Users**.
2. Click **Add User** > **Create User**.
3. Enter your email: `youssefhany200610@gmail.com` and a strong password.
4. Click **Save**.
5. Go to your email inbox and click the verification link sent by Supabase.
6. Now, go to `http://localhost:3000/admin` on your local server. Log in with your email and password.
7. You are now logged in securely using your own Supabase credentials! You can add real projects, edit descriptions, upload your CV PDF, and toggle the hire badge.

---

## ⚡ Deploying to Vercel

1. Push your codebase to a private/public **GitHub repository**.
2. Sign in to [Vercel](https://vercel.com).
3. Click **Add New** > **Project** and import your GitHub repository.
4. In the **Environment Variables** section, add all 4 variables from your `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `RESEND_API_KEY`
   - `RESEND_FROM_EMAIL`
   - `CONTACT_RECEIVER_EMAIL`
5. Click **Deploy**. Vercel will build and launch your portfolio in under 2 minutes.

---

## 📂 Project Structure

- `/src/app/page.tsx`: Server Component fetching database tables and pre-rendering HTML.
- `/src/components/PortfolioContainer.tsx`: Handles scroll spying, page layout, theme states, and Framer Motion triggers.
- `/src/components/ContactForm.tsx`: Custom asynchronous email form.
- `/src/lib/db.ts`: Database client interface with fallback simulation queries.
- `/src/lib/supabase.ts`: Supabase connector.
- `/src/lib/resend.ts`: Resend email courier script.
- `/public/cv.pdf`: Template placeholder CV file.
- `/public/images/`: Location of static project screen mockups and default avatar.
