# Figma Setup Guide for SplitSmart

## Setting up Your Figma File

### 1. Create New Figma File
- File name: "SplitSmart Mobile App Design"
- Set up pages: "Design System", "Screens", "Prototypes", "Assets"

### 2. Import Design Tokens
- Use the provided `design-tokens.json` file
- Install Figma plugins: "Design Tokens" or "Tokens Studio"
- Import color palette, typography, and spacing scales

### 3. Create Frame Structure

#### Device Frames
Create artboards for:
- iPhone 14 Pro (393 × 852px) - Primary
- iPhone SE (375 × 667px) - Compact
- iPhone 14 Pro Max (430 × 932px) - Large

#### Frame Naming Convention
```
01-Loading-Screen
02-Onboarding-Welcome
03-Onboarding-Features
04-Onboarding-Ready
05-Home-Screen
06-Rooms-List
07-Room-Detail
08-Payments-Screen
09-Rewards-Screen
10-Profile-Screen
11-AI-Insights
12-Modal-Add-Expense
13-Modal-Send-Money
14-Modal-Create-Room
```

### 4. Design System Setup

#### Colors
Create color styles for:
- Primary colors (light/dark variants)
- Secondary colors
- Background colors
- Text colors
- Border colors
- Gradients (create as styles)

#### Typography
Create text styles for:
- Heading 1 (24px, Medium)
- Heading 2 (20px, Medium)
- Heading 3 (18px, Medium)
- Body Text (16px, Normal)
- Caption (14px, Normal)
- Button Text (16px, Medium)

#### Effects
Create effect styles for:
- Card Shadow
- Button Shadow
- Modal Shadow

#### Grid System
- 8px base grid
- 16px margins
- 12px gutters between components

### 5. Component Library Structure

#### Atoms
- **Buttons**: Primary, Secondary, Text variants
- **Icons**: 24px icons from Lucide React
- **Avatars**: 32px, 48px, 80px variants
- **Badges**: Status indicators, notification dots
- **Input Fields**: Text input, search input
- **Toggles**: Switch component for dark mode

#### Molecules
- **Navigation Items**: Bottom nav tab item
- **List Items**: Transaction item, contact item, room item
- **Cards**: Balance card, room card, stat card
- **Form Groups**: Label + input combinations

#### Organisms
- **Headers**: Screen headers with navigation
- **Bottom Navigation**: Complete navigation bar
- **Forms**: Add expense form, create room form
- **Lists**: Transaction list, room list, contact list

#### Templates
- **Screen Templates**: Base layouts for each screen type
- **Modal Templates**: Different modal layouts

### 6. Screen Design Process

#### Start with Templates
1. Use iPhone 14 Pro frame
2. Apply base template (header, content area, navigation)
3. Add status bar (use iOS status bar component)
4. Include safe area considerations

#### Header Design
- Height: 44px (without status bar)
- Back button: 24px icon, 44×44px touch target
- Title: H2 style, centered
- Action button: 24px icon, 44×44px touch target

#### Content Area
- Top padding: 16px from header
- Horizontal padding: 16px
- Bottom padding: 16px from navigation

#### Bottom Navigation
- Height: 60px
- Safe area: Additional 34px on iPhone with home indicator
- Icon size: 24px
- Text size: 10px
- Active state styling

### 7. Creating Dark Mode Variants

#### Duplicate Screens
- Create "-Dark" variants of each screen
- Apply dark mode color styles
- Update gradient styles to dark variants

#### Component Variants
- Create dark mode variants for all components
- Use Figma's variant feature for easy switching
- Test contrast ratios for accessibility

### 8. Prototyping Setup

#### Create Prototype Flow
1. **Onboarding Flow**: Loading → Onboarding screens → Home
2. **Main Navigation**: Connect bottom navigation tabs
3. **Room Flow**: Rooms list → Room detail → Add expense
4. **Payment Flow**: Payments → Send money modal
5. **Settings Flow**: Profile → Settings screens

#### Interaction Types
- **Tap**: For buttons and list items
- **Swipe**: For dismissing modals
- **Drag**: For scrolling content
- **Smart Animate**: For smooth transitions

#### Transition Settings
- **Duration**: 300ms for screen changes, 200ms for modals
- **Easing**: Ease in-out for most transitions
- **Direction**: Slide left/right for navigation

### 9. Overlay Modals

#### Modal Setup
- Create overlay frames (393 × 852px)
- Semi-transparent background (Black 50% opacity)
- Modal content centered
- Dismiss on background tap

#### Modal Animations
- **Entry**: Fade in + scale from 95% to 100%
- **Exit**: Fade out + scale to 95%
- **Duration**: 200ms ease-out

### 10. Interactive States

#### Hover States (Desktop Preview)
- Subtle opacity changes (90%)
- Shadow increases for cards

#### Pressed States
- Scale transform (95%)
- Darker background for buttons

#### Loading States
- Skeleton screens for loading content
- Spinner animations for button actions

### 11. Assets Needed

#### Icons
Export all Lucide React icons used:
- home, users, credit-card, trophy, user
- plus, arrow-left, settings, bell, moon, sun
- wallet, receipt, trending-up, gift, etc.

#### Illustrations
Create or source illustrations for:
- Onboarding screens (3 illustrations)
- Empty states (no rooms, no transactions)
- Error states

#### Profile Pictures
Add sample profile pictures for:
- Current user
- Contacts/friends
- Room participants

### 12. Design System Documentation

#### In Figma
- Create documentation page
- Show component usage examples
- Display color palette
- Typography scale examples
- Spacing examples

#### Export Assets
- Export icons as SVG
- Export illustrations as PNG/SVG
- Create asset package for developers

### 13. Handoff Preparation

#### Developer Specs
- Use Figma's inspect panel
- Ensure all measurements are in px
- Check that all colors reference the design system
- Verify typography styles are consistent

#### Design System Export
- Export design tokens as JSON
- Provide CSS custom properties
- Document animation specifications
- Include interaction guidelines

### 14. Quality Checklist

Before finalizing:
- [ ] All screens have proper safe area handling
- [ ] Dark mode variants are complete
- [ ] Interactive prototypes work correctly
- [ ] All components use design system styles
- [ ] Typography is consistent across screens
- [ ] Color contrast meets accessibility standards
- [ ] Touch targets are minimum 44×44px
- [ ] Loading and error states are designed
- [ ] Modal interactions work properly
- [ ] Bottom navigation functions correctly

This guide will help you recreate the entire SplitSmart app design system and screens in Figma with professional quality and developer-ready specifications.