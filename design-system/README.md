# SplitSmart Design System Documentation

## Overview
This document provides comprehensive design specifications for the SplitSmart mobile expense-splitting app. Use this as a reference to recreate the designs in Figma or other design tools.

## Design Principles
- **Mobile-first**: Designed primarily for iOS & Android devices (375px - 428px width)
- **Clean & Minimal**: Focus on clarity and ease of use
- **Rounded & Soft**: Consistent rounded corners and soft shadows
- **Accessible**: High contrast ratios and clear visual hierarchy

## Color System

### Light Mode
- **Background**: #ffffff
- **Foreground**: oklch(0.145 0 0) - Near Black
- **Primary**: #3b82f6 - Blue
- **Secondary**: oklch(0.95 0.0058 264.53) - Light Gray
- **Muted**: #ececf0 - Gray
- **Accent**: #e9ebef - Light Gray
- **Card**: #ffffff
- **Border**: rgba(0, 0, 0, 0.1)

### Dark Mode
- **Background**: oklch(0.145 0 0) - Dark Gray
- **Foreground**: oklch(0.985 0 0) - Near White
- **Primary**: #60a5fa - Light Blue
- **Secondary**: oklch(0.269 0 0) - Dark Gray
- **Muted**: oklch(0.269 0 0) - Dark Gray
- **Accent**: oklch(0.269 0 0) - Dark Gray
- **Card**: oklch(0.205 0 0) - Card Background
- **Border**: oklch(0.269 0 0) - Dark Border

### Gradients
- **Primary Gradient**: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)
- **Secondary Gradient**: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%)
- **Accent Gradient**: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)

## Typography
- **Base Font Size**: 14px
- **Font Weight Normal**: 400
- **Font Weight Medium**: 500

### Hierarchy
- **H1**: 24px, Medium Weight (1.5 line height)
- **H2**: 20px, Medium Weight (1.5 line height)
- **H3**: 18px, Medium Weight (1.5 line height)
- **H4**: 16px, Medium Weight (1.5 line height)
- **Body/P**: 16px, Normal Weight (1.5 line height)
- **Button**: 16px, Medium Weight (1.5 line height)

## Border Radius
- **Base Radius**: 10px (0.625rem)
- **Small**: 6px
- **Medium**: 8px
- **Large**: 10px
- **Extra Large**: 14px

## Shadows
- **Card Shadow**: soft shadow with subtle elevation
- **Button Shadow**: slight elevation on interactive elements
- **Modal Shadow**: stronger shadow for overlays

## Spacing Scale
- **Base Unit**: 4px
- **Common Spacings**: 4px, 8px, 12px, 16px, 20px, 24px, 32px, 48px, 64px

## Screen Specifications

### 1. Loading Screen
- **Background**: Brand gradient or solid background
- **Logo**: Centered SplitSmart logo
- **Loading indicator**: Animated spinner or progress bar
- **Dimensions**: Full screen (375px - 428px width)

### 2. Onboarding Screens (3 screens)
- **Screen 1**: Welcome/Introduction
- **Screen 2**: Features overview
- **Screen 3**: Get started
- **Navigation**: Dots indicator, Skip/Next buttons
- **Buttons**: Primary button for main action, text button for skip

### 3. Home Screen
- **Header**: Welcome message, theme toggle, notifications
- **Balance Card**: Prominent card showing current balance with gradient background
- **Quick Actions**: 2-3 primary action buttons (Add Expense, Send Money, etc.)
- **Recent Activity**: List of recent transactions
- **Bottom Navigation**: 5 tabs (Home, Rooms, Payments, Rewards, Profile)

### 4. Rooms Screen
- **Header**: "My Rooms" title, create room button
- **Room Cards**: Grid or list of room cards with:
  - Room name
  - Participant count
  - Outstanding balance
  - Room icon/avatar
- **Empty State**: When no rooms exist
- **Create Room FAB**: Floating action button

### 5. Room Detail Screen
- **Header**: Room name, back button, menu
- **Room Info**: Participants, total expenses, your share
- **Expense List**: List of all expenses with:
  - Expense title
  - Amount
  - Payer
  - Date
  - Split indicator
- **Add Expense FAB**: Floating action button

### 6. Payments Screen
- **Header**: "Payments" title
- **Balance Overview**: Total owed/owing amounts
- **Payment Methods**: Linked cards/accounts
- **Transaction History**: List of payments with status
- **Send/Request Buttons**: Primary action buttons

### 7. Rewards Screen
- **Header**: "Rewards" title
- **Points Balance**: Current points/level
- **Leaderboard**: Ranking of users
- **Achievements**: Available rewards/badges
- **Progress Indicators**: Progress bars for goals

### 8. Profile Screen
- **Header**: Profile picture, name, settings icon
- **Profile Card**: User info and stats
- **Settings Sections**:
  - Account Settings
  - App Preferences (including dark mode toggle)
  - Payment Methods
  - Privacy & Security
  - Help & Support
- **Sign Out**: At bottom

### 9. AI Insights Screen
- **Header**: "AI Insights" title, back button
- **Spending Overview**: Charts and graphs
- **Insights Cards**: AI-generated spending insights
- **Categories**: Spending breakdown by category
- **Trends**: Monthly/weekly spending trends

## Interactive Elements

### Buttons
- **Primary**: Solid background with primary color, white text
- **Secondary**: Outlined with primary color, transparent background
- **Text**: No background, primary color text
- **States**: Normal, hover, pressed, disabled

### Cards
- **Background**: Card color
- **Border Radius**: 10px
- **Padding**: 16px
- **Shadow**: Subtle elevation

### Modals
- **Background**: Semi-transparent overlay
- **Modal Card**: Rounded corners, elevated
- **Close Button**: Top right corner
- **Actions**: Bottom aligned buttons

### Bottom Navigation
- **Height**: ~60px
- **Background**: Card background with border
- **Icons**: 24px, outline/filled states
- **Labels**: Small text under icons
- **Active State**: Primary color icon and text

## Animation Guidelines
- **Transitions**: 300ms ease-in-out for most interactions
- **Page Transitions**: Slide/fade animations between screens
- **Micro-interactions**: Button press feedback, loading states
- **Theme Toggle**: Smooth transition between light/dark modes

## Responsive Considerations
- **Mobile First**: Optimized for 375px - 428px width
- **Tablet**: Scale proportionally for larger screens
- **Safe Areas**: Account for iOS notches and navigation bars
- **Touch Targets**: Minimum 44px for interactive elements

## Assets Needed for Figma
1. **Icons**: All Lucide React icons used in the app
2. **Illustrations**: Onboarding and empty state illustrations
3. **Logo**: SplitSmart brand logo in multiple formats
4. **User Avatars**: Sample profile pictures
5. **Room Icons**: Default room/group icons

## Component Library Structure
Organize Figma components as:
- **Atoms**: Buttons, inputs, icons
- **Molecules**: Cards, list items, navigation bars
- **Organisms**: Headers, forms, lists
- **Templates**: Screen layouts
- **Pages**: Complete screen designs

This documentation provides the foundation for recreating the entire SplitSmart app design system in Figma.