# Supabase Setup Guide

This app uses Supabase for authentication and data persistence. Follow these steps to set it up:

## 1. Create Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign in with GitHub (same account you used for Burrow)
3. Click "New project"
4. Choose any region (closest to you is best)
5. Give it a name (e.g., "runda-savings")
6. Wait ~60 seconds for provisioning

## 2. Get Your API Keys

1. In your Supabase project, go to **Project Settings** → **API**
2. Copy these two values:
   - **Project URL** (looks like `https://xxxxx.supabase.co`)
   - **anon public** key (long JWT string - safe for client-side)

## 3. Configure Environment Variables

Paste both values into the chat so I can wire them into the app. Your data will be stored securely on Supabase, not on Burrow.
