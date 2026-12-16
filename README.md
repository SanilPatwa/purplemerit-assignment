# Creators.app: login and booking flows

A frontend build of the login and booking flows from the Figma design, made with Next.js (App Router), React, TypeScript and Tailwind CSS.

## Run it

Needs Node 20.9 or newer.

```bash
npm install
npm run dev     # http://localhost:3000
```

`npm run build` makes a production build, and `npm run lint` checks the code.

## Try it

| What | Use |
|---|---|
| Log in with an existing account | `aanya@example.com` / `Creator@123` |
| Sign up | Any other email address |
| Sign in with a mobile number | Any valid number, then the code `482916` |
| See the "username taken" state | Choose `maya`, `kabir` or `priya` |
| See "Upload failed" | Upload a file renamed to `.png` that isn't an image |
| See the "starts soon" and "live" call states | Click the account card at the bottom of the sidebar |
| Start again | Account card → Reset demo data |

**Login:** landing page → email or mobile → password or code → profile and photo crop → website preview.

**Booking:** Bookings → Set up bookings → set hours and save → requests dashboard. From there you can view, accept or decline requests, and cancel upcoming calls.

## How it's organised

```
src/app/                    Routes
src/components/auth/        Login and profile steps
src/components/app/         Sidebar, call alert, loading skeleton
src/components/bookings/    Requests, upcoming calls, dialogs
src/components/availability/ Weekly hours, days off, rules, prices
src/components/ui.tsx       Shared button, dialog, select, checkbox, toast
src/lib/                    Saved state, time and date helpers
```

There's no backend. State lives in a small store (`src/lib/store.ts`) saved to `localStorage`, so a refresh keeps your changes.

## What's simulated

Google and Apple sign-in, the SMS code, password reset emails, refunds and joining a call. Pages aren't protected by a login check, and accounts exist only in your browser.

## Decisions where the design was open

- **Dates** are fixed around Monday, 5 October 2026 to match the design.
- **Availability page title:** some frames show "Availability" without tabs, others "Availability & pricing" with them. I used the second throughout, because the "switch to Pricing" dialog needs the tabs.
- **Pricing tab:** the design has the tab but no screen, so I built a simple one in the same style.
- **Cancel all upcoming calls** asks for confirmation first and can be undone. The design shows only the button.
- **Join window:** one note in the design says 30 minutes before a call and the screens say 10. I used 10.
- **Brands and Fans tabs:** these appear only in a few frames that differ from the main dashboard, so I left them out.
- **Photos** from the design are replaced by a drawn illustration and initials.
- **Mobile layouts** aren't in the design. I adapted the desktop screens.
