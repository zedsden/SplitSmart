# SplitSmart Prototype Flow Documentation

## Overview
This document outlines the complete user flow and prototype connections for the SplitSmart mobile app to be implemented in Figma.

## User Journey Map

### 1. App Launch Flow
```
Loading Screen → Onboarding (if first time) → Home Screen
     ↓                ↓                          ↓
   2 seconds     3 Screens Flow              Main App
```

### 2. Onboarding Flow
```
Welcome Screen → Features Screen → Ready Screen → Home Screen
      ↓              ↓              ↓            ↓
   "Next" →      "Next" →      "Start" →    App Begins
   "Skip" (from any screen) → Home Screen
```

### 3. Main Navigation Flow
```
Home ←→ Rooms ←→ Payments ←→ Rewards ←→ Profile
 ↓        ↓         ↓          ↓         ↓
Sub-    Room     Payment    Leaderboard Settings
Pages   Detail   History      View      Screens
```

### 4. Room Management Flow
```
Rooms Screen → Room Detail → Add Expense Modal
     ↓              ↓              ↓
Create Room      Expense       Success State
   Modal         List View    → Back to Room
```

### 5. Payment Flow
```
Payments → Send Money Modal → OTP Verification → Success/Failure
    ↓           ↓                    ↓                ↓
Request    Amount Entry         PIN Entry        Toast Message
  Money                                          → Return to Payments
```

## Screen-to-Screen Connections

### Loading Screen Transitions
- **Auto-advance after 2 seconds** → Onboarding (first time) OR Home (returning user)

### Onboarding Screen Transitions
- **Screen 1 (Welcome)**
  - "Next" button → Screen 2
  - "Skip" link → Home Screen
- **Screen 2 (Features)**
  - "Next" button → Screen 3
  - "Skip" link → Home Screen
  - Back gesture → Screen 1
- **Screen 3 (Ready)**
  - "Start Splitting" button → Home Screen
  - Back gesture → Screen 2

### Bottom Navigation Transitions
All screens connect to each other via bottom navigation:
- **Home Tab** → Home Screen
- **Rooms Tab** → Rooms Screen
- **Payments Tab** → Payments Screen
- **Rewards Tab** → Rewards Screen
- **Profile Tab** → Profile Screen

### Home Screen Interactions
- **Theme toggle** → Instant theme switch (same screen)
- **"Add Expense" button** → Add Expense Modal
- **"Send Money" button** → Send Money Modal
- **Recent activity item tap** → Room Detail Screen (if expense is room-based)
- **AI Insights button** → AI Insights Screen

### Rooms Screen Interactions
- **"+" Create Room button** → Create Room Modal
- **Room card tap** → Room Detail Screen
- **Search/filter** → Filter animation (same screen)

### Room Detail Screen Interactions
- **Back arrow** → Rooms Screen
- **Add Expense FAB** → Add Expense Modal
- **Expense item tap** → Expense Detail View (can be modal or screen)
- **Settings menu** → Room Settings Options

### Payments Screen Interactions
- **"Send Money" button** → Send Money Modal
- **"Request Money" button** → Request Money Modal
- **Transaction item tap** → Transaction Detail Modal
- **Payment method tap** → Add/Edit Payment Method

### Rewards Screen Interactions
- **Leaderboard item tap** → User Profile View
- **Achievement tap** → Achievement Detail Modal
- **"Earn More" buttons** → Relevant action screens

### Profile Screen Interactions
- **Settings item tap** → Respective settings screen
- **Theme toggle** → Instant theme switch
- **Edit profile** → Edit Profile Modal
- **AI Insights** → AI Insights Screen

## Modal Interactions

### Add Expense Modal
- **Entry Animation**: Slide up from bottom + fade in
- **"Cancel" button** → Close modal (slide down + fade out)
- **"Save" button** → Success toast + close modal
- **Background tap** → Close modal
- **Form validation** → Error states (same modal)

### Send Money Modal
- **Entry Animation**: Scale from 95% to 100% + fade in
- **Contact selection** → Contact picker overlay
- **"Send" button** → OTP verification modal
- **"Cancel" button** → Close modal

### Create Room Modal
- **Entry Animation**: Slide up from bottom
- **"Create" button** → Success state → Close → Refresh rooms list
- **"Cancel" button** → Close modal
- **Invite friends** → Contact picker overlay

### OTP Verification Modal
- **Entry from Send Money** → PIN pad interface
- **Correct PIN** → Success animation → Payment success toast
- **Incorrect PIN** → Error state (shake animation)
- **"Cancel" button** → Back to Send Money modal

## Gesture Interactions

### Swipe Gestures
- **Bottom Navigation Swipe**: Left/right swipe between tabs
- **Modal Dismiss**: Swipe down to dismiss modals
- **List Interactions**: Swipe on list items for quick actions

### Pull-to-Refresh
- **Rooms Screen**: Pull down to refresh rooms
- **Payments Screen**: Pull down to refresh transactions
- **Home Screen**: Pull down to refresh recent activity

### Long Press Interactions
- **Expense Items**: Long press for quick actions menu
- **Room Cards**: Long press for room options
- **Transaction Items**: Long press for transaction options

## Animation Specifications

### Screen Transitions
- **Duration**: 300ms
- **Easing**: ease-in-out
- **Type**: Slide left/right for navigation, fade for modals

### Modal Animations
- **Entry**: 200ms ease-out, scale 0.95→1.0 + fade 0→1
- **Exit**: 200ms ease-in, scale 1.0→0.95 + fade 1→0
- **Background**: Fade in/out 150ms

### Button Interactions
- **Press**: Scale to 0.95 over 100ms
- **Release**: Scale back to 1.0 over 100ms
- **Hover** (for preview): Opacity to 0.8

### Loading States
- **Skeleton Loading**: Shimmer animation 1.5s infinite
- **Spinner**: Rotate 360° over 1s infinite
- **Progress Bar**: Width animation based on progress

### Theme Toggle
- **Duration**: 300ms
- **Properties**: All color values transition
- **Easing**: ease-in-out

## State Management

### Loading States
- **Initial App Load**: Loading screen with spinner
- **Data Fetching**: Skeleton screens for content areas
- **Action Processing**: Button loading states with spinners

### Error States
- **Network Error**: Full screen error with retry option
- **Form Validation**: Inline error messages
- **Payment Failure**: Error modal with retry/cancel options

### Empty States
- **No Rooms**: Illustration + "Create Room" CTA
- **No Transactions**: Illustration + "Add Expense" CTA
- **No Search Results**: "No results found" message

### Success States
- **Action Complete**: Toast notifications
- **Payment Success**: Success modal with checkmark animation
- **Room Created**: Success toast + navigate to room

## Prototype Testing Flow

### Critical Paths to Test
1. **First-time User**: Loading → Onboarding → Home → Create Room → Add Expense
2. **Returning User**: Loading → Home → Send Money → Payment Success
3. **Room Management**: Home → Rooms → Create Room → Add Expense
4. **Payment Flow**: Payments → Send Money → OTP → Success
5. **Settings**: Profile → Theme Toggle → Settings Options

### Interaction Points to Validate
- All bottom navigation transitions work smoothly
- All modal entry/exit animations are smooth
- Form validation provides clear feedback
- Theme toggle works on all screens
- Back navigation maintains state properly

## Device Considerations

### iPhone Variations
- **iPhone SE**: Ensure content fits in smaller screen
- **iPhone 14 Pro**: Utilize dynamic island area properly
- **iPhone 14 Pro Max**: Scale content appropriately

### Safe Areas
- **Status Bar**: 44px height on most devices
- **Home Indicator**: 34px bottom padding on notched devices
- **Dynamic Island**: Avoid placing critical UI elements in top center

### Accessibility
- **Touch Targets**: Minimum 44×44px for all interactive elements
- **Contrast**: Ensure all text meets WCAG guidelines
- **Focus States**: Clear focus indicators for navigation

This prototype flow documentation ensures that every screen, modal, and interaction in the SplitSmart app is properly connected and provides a seamless user experience when implemented in Figma.