# Supabase Integration Setup Guide

## Quick Setup

1. **Copy the environment template:**
   ```bash
   cp .env.local.example .env.local
   ```

2. **Get your Supabase credentials:**
   - Go to your Supabase project dashboard
   - Navigate to Settings → API
   - Copy your Project URL and anon/public key

3. **Update `.env.local` with your credentials:**
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

4. **Restart the development server:**
   ```bash
   npm run dev
   ```

## What's Integrated

The website now fetches real data from your Supabase database:

- **Homepage**: Featured products and brands
- **Products Page**: All products with category and brand filters
- **Product Details**: Individual product information

## Features

- ✅ Glassmorphism design throughout
- ✅ Blurred prices with "Download App" CTAs
- ✅ Animated gradients and floating elements
- ✅ Responsive design
- ✅ Real-time data from Supabase
- ✅ Fallback gracefully if Supabase is not configured

## App Store Links

Update the app store links in:
- `app/page.tsx`
- `app/products/page.tsx`

Replace `#` with your actual app store URLs.

## Without Supabase Credentials

The site will still build and run, but will show:
- Empty product lists
- "Download App" messaging
- All glassmorphism design and animations work

Once you add credentials, real products will automatically appear!
