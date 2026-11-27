# ONLY SINGLE — responsive frontend UI

This repository contains the first delivery stage: a responsive React + TypeScript interface for ONLY SINGLE.

## Included screens
- Welcome / login / registration / OTP verification
- Messages dashboard with conversation list, message composer and contact details
- Contacts, calls, stories, profile, settings, notifications and admin preview
- Privacy policy and terms placeholder pages
- Responsive mobile bottom navigation and desktop multi-panel layout
- Local UI interactions for navigation, demo message composition, theme and language preferences

## Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite.

## Build
```bash
npm run build
npm run preview
```

## Important implementation status
This is the UI foundation only. Demo content is local preview data and must not be treated as real accounts or messages. Authentication, OTP delivery, database persistence, real-time messaging, protected uploads, push notifications, WebRTC signaling, TURN infrastructure, server-side admin permissions and verified encryption are **not connected yet**. Buttons that depend on those services show explanatory preview notices rather than pretending those services are active.

## Planned backend integration
1. Create a Supabase project and configure Auth providers (email, phone/SMS OTP, Google).
2. Add PostgreSQL migrations for profiles, conversations, members, messages, attachments, reactions, contacts, friend requests, groups, calls, stories, notifications, blocks, reports and admin roles.
3. Enable Row Level Security on every user-data table and write membership-based policies.
4. Configure private Storage buckets and signed upload/download policies.
5. Connect Supabase Realtime for messages, presence, typing and notification events.
6. Implement a separate authenticated WebRTC signaling service plus STUN/TURN credentials.
7. Add Web Push/FCM, service worker, offline cache and PWA manifest.
8. Add server-side admin authorization, audit logs, rate limits, validation and account deletion workflows.

## Environment template
See `.env.example`. Never commit real credentials.
