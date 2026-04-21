# AGENTS.md — Food Redistribution App (React Native Expo Demo)

This file provides instructions for any AI coding agent (Codex CLI or equivalent) working on this repository. Read this file in full before making any changes.

---

## Project Identity

**App Name:** Food Redistribution App (Demo Version)
**Type:** React Native Expo — Frontend-Only Demo
**Source Reference:** Converted from a MERN web application (Food Waste Management System)
**Purpose:** Presentation demo. No backend. No authentication. No API calls.

---

## Absolute Constraints

These rules override everything else. No exceptions.

1. **Never add API calls.** No fetch, no axios, no HTTP requests of any kind.
2. **Never add authentication.** No login, no signup, no JWT, no tokens, no sessions.
3. **Never use environment variables.** No `.env` files, no `process.env`, no `Constants.expoConfig`.
4. **Never use AsyncStorage or any persistence layer.** All state is in-memory via `useState`.
5. **Never let a button throw an error or crash the app.** Every button must be safe. See Button Safety rules below.
6. **Never use backend models or server imports.** All data is local dummy data only.
7. **Never use socket.io or any realtime library.**
8. **Never use `console.error` to suppress a real crash.** Fix the root cause instead.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native (Expo) |
| Navigation | `@react-navigation/native` + `@react-navigation/stack` |
| State | React `useState` only |
| Styling | `StyleSheet` only (no styled-components, no Tailwind) |
| UI Primitives | `View`, `Text`, `ScrollView`, `Pressable`, `TextInput`, `Alert` |
| Data | Local JS dummy data arrays in `/data/` |
| Persistence | None |
| Backend | None |

---

## Repository Structure

```
/
├── App.jsx                    # Navigation root, stack setup
├── screens/
│   ├── RoleSelection.jsx      # Entry screen — 3 role buttons
│   ├── donor/
│   │   ├── DonorDashboard.jsx # Donation list + Post Food button
│   │   └── PostFoodForm.jsx   # Food submission form (local only)
│   ├── ngo/
│   │   └── NGODashboard.jsx   # Available + Claimed donations + Analytics
│   └── delivery/
│       └── DeliveryDashboard.jsx # Available pickups + My Orders
├── components/
│   ├── DonationCard.jsx       # Reusable card for donation items
│   ├── StatusBadge.jsx        # Colored status label component
│   ├── StatCard.jsx           # Analytics stat tile
│   └── SectionHeader.jsx      # Section title with divider
└── data/
    ├── dummyDonations.js      # Seed data for donations
    ├── dummyOrders.js         # Seed data for delivery orders
    └── dummyAnalytics.js      # Seed data for NGO analytics stats
```

Do not create files outside this structure without a clear reason. Do not add a `server/`, `api/`, or `services/` folder.

---

## Navigation Rules

- Entry point: `RoleSelection` screen
- Stack flows:
  - `RoleSelection` → `DonorDashboard` → `PostFoodForm`
  - `RoleSelection` → `NGODashboard`
  - `RoleSelection` → `DeliveryDashboard`
- Use `@react-navigation/stack` for all transitions
- Do not use bottom tabs or drawer navigation unless explicitly requested
- Every screen must have a back button or header back navigation

---

## Role Definitions

### Donor
- Posts surplus food
- Views their donation history and statuses
- Entry from RoleSelection via "Donor" button

### NGO
- Discovers and claims available donations
- Tracks claimed donation statuses
- Views analytics summary
- Entry from RoleSelection via "NGO" button

### Delivery Partner
- Accepts assigned pickup orders
- Marks orders as delivered
- Entry from RoleSelection via "Delivery Partner" button

---

## Donation Status Lifecycle

Use these exact status string values throughout the app. Do not invent new ones.

```
Posted → Assigned → In Transit → Delivered → Completed
```

Status badge colors:

| Status | Color |
|---|---|
| Posted | `#9E9E9E` (gray) |
| Assigned | `#2196F3` (blue) |
| In Transit | `#FF9800` (orange) |
| Delivered | `#4CAF50` (green) |
| Completed | `#2E7D32` (dark green) |

---

## Dummy Data Schema

All dummy data must follow this shape (matching the real `FoodDonation` model):

```js
{
  id: string,           // unique string ID
  foodName: string,
  category: string,     // 'Cooked Food' | 'Raw Vegetables' | 'Packaged Items' | 'Bakery'
  quantity: string,     // e.g. "10 kg" or "20 pieces"
  location: string,     // area name
  address: string,      // full address
  phone: string,        // 10-digit string
  expiryDate: string,   // 'YYYY-MM-DD'
  expiryTime: string,   // 'HH:MM'
  status: string,       // one of the lifecycle values above
  donorName: string,
  ngoName: string | null,
}
```

Minimum dummy records: 3 in `dummyDonations.js`, 2 in `dummyOrders.js`.

---

## Form Validation Rules

These rules mirror the real web app's shared validation package. Apply them in `PostFoodForm.jsx`.

| Field | Rule |
|---|---|
| Food Name | Required, non-empty |
| Category | Required, must be one of the 4 valid categories |
| Quantity | Required, must be a number greater than 0 |
| Phone Number | Required, must be exactly 10 digits (numeric only) |
| Location | Required, non-empty |
| Address | Required, non-empty |
| Expiry Date | Required, must not be in the past |
| Expiry Time | Required, non-empty |

Validation behavior:
- Show inline error messages below each field — do NOT use Alert for validation errors
- Do not crash or throw on invalid input
- On valid submit: add item to local state with status `"Posted"`, navigate back to dashboard
- On invalid submit: highlight errors, stay on form screen

---

## Button Safety Rules

Every interactive button in the app must follow these rules:

1. Wrap all `onPress` handlers in `try { } catch (e) { }` blocks
2. If the feature is not yet implemented: use `disabled={true}` OR show `Alert.alert("Demo", "This feature is under development")`
3. After a one-time action (Claim, Accept, Mark Delivered): disable the button and change its label (e.g., "Claimed ✓")
4. Never leave an `onPress` that calls an undefined function or unresolved promise
5. Never use `.then()` on a non-Promise value

---

## Screen-Specific Rules

### RoleSelection.jsx
- Display app title: "Food Redistribution App (Demo Version)"
- Render exactly 3 role buttons: NGO, Donor, Delivery Partner
- Each button navigates to its respective dashboard screen
- No logic beyond navigation

### DonorDashboard.jsx
- Show donation list from `dummyDonations` filtered to donor-relevant statuses
- Show a "Post Food" button that navigates to `PostFoodForm`
- Each card shows: Food Name, Category, Quantity, Location, Expiry, Status badge
- Use green color accent (`#4CAF50`)

### PostFoodForm.jsx
- All fields listed in the Form Validation section above
- Category must be a selectable option (buttons or a simple picker)
- On valid submit: add to donations list using `useState`, show success Alert, navigate back
- On invalid submit: show inline field errors, do not navigate away

### NGODashboard.jsx
- Section 1 — Available Donations: cards with "Claim Donation" button
  - On claim: update status to "Assigned", disable the button
- Section 2 — My Claimed Donations: cards with status badges only
- Section 3 — Analytics: 4 stat cards (Total, Delivered, Pending, Food Saved)
- Use blue color accent (`#2196F3`)

### DeliveryDashboard.jsx
- Section 1 — Available Pickups: cards with "Accept Task" button
  - On accept: update status to "In Transit", disable the button
- Section 2 — My Orders: cards with "Mark Delivered" button
  - On mark delivered: update status to "Delivered", disable the button
- Use orange color accent (`#FF9800`)

---

## Component Rules

### DonationCard.jsx
- Accept props: `item` (donation object), `onAction` (optional callback), `actionLabel` (optional string), `actionDisabled` (optional boolean)
- Render all relevant fields from the item
- Render action button only if `actionLabel` is provided
- Always include a `<StatusBadge status={item.status} />`

### StatusBadge.jsx
- Accept prop: `status` (string)
- Return a small pill/badge with background color and white text
- Use the color map defined in the Donation Status Lifecycle section
- Default to gray if status is unrecognized

### StatCard.jsx
- Accept props: `label` (string), `value` (string or number)
- Render as a small card tile with label and large value text

### SectionHeader.jsx
- Accept prop: `title` (string)
- Render a styled section heading with a bottom border or separator

---

## Styling Rules

- Use `StyleSheet.create()` for all styles — no inline style objects except for minor dynamic values (e.g., badge background color)
- Do not import or use any external UI library (no NativeBase, no Paper, no Tamagui)
- Card style: white background, `borderRadius: 10`, `padding: 14`, `marginBottom: 12`, subtle shadow
- Role color accents:
  - Donor: `#4CAF50`
  - NGO: `#2196F3`
  - Delivery: `#FF9800`
- Font sizes: header `22`, section title `17`, card title `15`, body `13`, badge `11`
- Spacing unit: multiples of 8 (8, 16, 24, 32)

---

## What Agents Must NOT Do

- Do not refactor the navigation library to something other than `@react-navigation/stack`
- Do not add Redux, Zustand, MobX, or any external state library
- Do not install or import `axios`, `fetch` wrappers, or HTTP clients
- Do not create any file named `api.js`, `service.js`, `authService.js`, or similar
- Do not add a loading spinner that waits on a Promise that never resolves
- Do not add `useEffect` hooks that call external URLs
- Do not rename the status values — they must exactly match the lifecycle strings defined above
- Do not add a splash screen, onboarding flow, or intro animation unless explicitly requested
- Do not modify this `AGENTS.md` file as part of a feature task

---

## Testing Checklist (Manual — Expo Go)

Before marking any task complete, verify:

- [ ] App launches without red screen in Expo Go
- [ ] All 3 role buttons on RoleSelection navigate correctly
- [ ] DonorDashboard renders dummy donation cards
- [ ] PostFoodForm submits valid data and adds a card to the list
- [ ] PostFoodForm shows inline errors for invalid data (bad phone, zero quantity, past expiry)
- [ ] NGO Claim button updates status to "Assigned" and disables itself
- [ ] Delivery Accept button updates status to "In Transit" and disables itself
- [ ] Delivery Mark Delivered button updates status to "Delivered" and disables itself
- [ ] Analytics section renders 4 stat cards with values
- [ ] StatusBadge renders correct color for each lifecycle status
- [ ] No button throws an unhandled error on press
- [ ] Back navigation works on all screens

---

## Summary

This is a stability-first demo app. Every decision should prioritize a crash-free, smooth experience over feature completeness. When in doubt: disable the feature, show a safe alert, and move on. The domain logic, field names, status labels, and validation rules must faithfully reflect the real Food Waste Management System so the demo feels authentic.