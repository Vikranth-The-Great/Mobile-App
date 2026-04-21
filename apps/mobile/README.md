# Food Redistribution App

Frontend-only React Native Expo demo for the Food Waste Management System.

## Scope

- No authentication
- No API calls
- No environment variables
- No persistence
- All state is local and in-memory

## Screens

- `RoleSelection`
- `DonorDashboard`
- `PostFoodForm`
- `NGODashboard`
- `DeliveryDashboard`

## Demo Behavior

- Donors can add a food donation locally.
- NGOs can claim `Posted` donations, which updates them to `Assigned`.
- Delivery partners can accept `Assigned` pickups and mark `In Transit` orders as `Delivered`.
- Validation errors render inline on the donor form.

## Run

```bash
npm install
npm start
```
