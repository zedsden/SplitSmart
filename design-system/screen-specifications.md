# Screen Specifications for Figma Design

## Device Frame
- **Primary Target**: iPhone 14 Pro (393 × 852px)
- **Alternative Frames**: iPhone SE (375 × 667px), iPhone 14 Pro Max (430 × 932px)
- **Safe Area**: Account for status bar (44px top) and home indicator (34px bottom)

## Screen-by-Screen Breakdown

### 1. Loading Screen (`/components/LoadingScreen.tsx`)
**Layout:**
- Full screen background with gradient
- Centered logo/brand mark
- Loading spinner below logo
- Optional tagline

**Elements:**
- Background: Primary gradient
- Logo: SplitSmart wordmark + icon
- Spinner: 32px diameter, primary color
- Text: "Loading..." or brand tagline

### 2. Onboarding Screens (`/components/OnboardingScreens.tsx`)

#### Screen 1: Welcome
- **Header**: "Welcome to SplitSmart" (H1)
- **Illustration**: Welcome graphic (300×200px)
- **Body**: "Split expenses with friends easily" (Body text)
- **CTA**: "Get Started" button (Primary)
- **Navigation**: Skip link (text button, top right)

#### Screen 2: Features
- **Header**: "Track Everything" (H1)
- **Illustration**: Feature illustration (300×200px)
- **Body**: Feature description (Body text)
- **CTA**: "Next" button (Primary)
- **Navigation**: Back/Skip links

#### Screen 3: Ready to Start
- **Header**: "You're All Set!" (H1)
- **Illustration**: Success illustration (300×200px)
- **Body**: "Start splitting expenses now" (Body text)
- **CTA**: "Start Splitting" button (Primary)
- **Navigation**: Back link

**Common Elements:**
- Progress dots indicator (3 dots, 8px diameter each)
- Consistent 24px horizontal padding
- 32px vertical spacing between elements

### 3. Home Screen (`/components/screens/HomeScreen.tsx`)
**Header Section:**
- Status bar space (44px)
- Greeting: "Good morning, Alex" (H2)
- Theme toggle icon (24px, top right)
- Notification icon (24px, top right)

**Balance Card:**
- Full width card with primary gradient background
- "Your Balance" label (small text, opacity 0.8)
- Balance amount: "$1,234.56" (H1, white text)
- Subtitle: "across 3 groups" (small text, opacity 0.8)
- Height: 120px, 16px padding, rounded-lg

**Quick Actions:**
- 2-column grid of action buttons
- "Add Expense" - Primary gradient background
- "Send Money" - Secondary gradient background
- Each button: 48px height, icon + text
- 12px gap between buttons

**Recent Activity:**
- Section header: "Recent Activity" (H3)
- List of transaction items:
  - Avatar (32px circle)
  - Transaction title (medium weight)
  - Amount (right aligned, colored by type)
  - Date (small text, muted)
  - 48px item height, 12px vertical gap

### 4. Rooms Screen (`/components/screens/RoomsScreen.tsx`)
**Header:**
- "My Rooms" title (H1)
- Create room button (24px icon, top right)

**Room Cards:**
- Card layout: white background, rounded-lg, shadow
- Room avatar (48px circle, left)
- Room name (H3)
- Participant count (small text)
- Balance amount (right aligned, colored)
- Card height: 80px, 16px padding

**Empty State:**
- Centered illustration (200×150px)
- "No rooms yet" heading (H2)
- "Create your first room to start splitting" (body text)
- "Create Room" button (Primary)

**Floating Action Button:**
- 56px circle, primary gradient
- Plus icon (24px, white)
- Bottom right: 16px from edges
- Shadow: lg

### 5. Room Detail Screen (`/components/screens/RoomDetailScreen.tsx`)
**Header:**
- Back arrow (24px icon, left)
- Room name (H2, centered)
- Menu dots (24px icon, right)

**Room Info Card:**
- Participant avatars (32px each, overlapping)
- Total expenses amount (H2)
- "Your share: $X" (body text)
- Background: card color, rounded-lg

**Expense List:**
- Section header: "Expenses" (H3)
- Expense items:
  - Category icon (24px)
  - Expense title and description
  - Amount and split info
  - Date (small text)
  - 56px item height

**Add Expense FAB:**
- Same as rooms screen FAB
- Plus icon for adding expenses

### 6. Payments Screen (`/components/screens/PaymentsScreen.tsx`)
**Balance Overview:**
- Two-column layout
- "You Owe" card (red accent)
- "Owed to You" card (green accent)
- Amount in each (H2)

**Payment Methods:**
- Section: "Payment Methods" (H3)
- Card items with bank/card icons
- Add payment method button

**Transaction History:**
- List of payment transactions
- Status indicators (pending, completed, failed)
- Amount and date for each

### 7. Rewards Screen (`/components/screens/RewardsScreen.tsx`)
**Points Header:**
- Current points balance (H1)
- Level indicator and progress bar
- Next level target

**Leaderboard:**
- Ranking list with positions
- User avatars and names
- Points for each user
- Highlight current user

**Achievements:**
- Grid of achievement badges
- Locked/unlocked states
- Progress indicators

### 8. Profile Screen (`/components/screens/ProfileScreen.tsx`)
**Profile Header:**
- Large profile avatar (80px)
- User name (H2)
- Settings icon (24px, top right)

**Stats Card:**
- Grid showing user stats
- Groups joined, expenses split, etc.
- Card background with rounded corners

**Settings Menu:**
- List of setting sections
- Each item: icon + title + arrow
- Dark mode toggle switch
- 48px item height

### 9. AI Insights Screen (`/components/screens/AIInsightsScreen.tsx`)
**Header:**
- Back button and "AI Insights" title
- Time period selector

**Charts Section:**
- Spending overview chart (donut/bar chart)
- Category breakdown
- Monthly trends

**Insights Cards:**
- AI-generated insights
- Card layout with recommendations
- Action buttons for each insight

## Bottom Navigation (`/components/BottomNavigation.tsx`)
**Specifications:**
- Height: 60px + safe area (34px on iPhone)
- 5 tabs: Home, Rooms, Payments, Rewards, Profile
- Icons: 24px, Lucide React icons
- Labels: 10px font size
- Active state: primary color
- Background: card color with top border

**Icons Used:**
- Home: Home icon
- Rooms: Users icon
- Payments: CreditCard icon
- Rewards: Trophy icon
- Profile: User icon

## Modal Specifications (`/components/Modals.tsx`)

### Add Expense Modal
- Full screen modal on mobile
- Form fields: title, amount, category, participants
- Split options: equal, custom, percentages
- Save/Cancel buttons at bottom

### Send Money Modal
- Contact picker
- Amount input (large, prominent)
- Payment method selector
- Send button (primary)

### Create Room Modal
- Room name input
- Room description (optional)
- Privacy settings
- Invite contacts option
- Create button (primary)

## Interactive States

### Buttons
- **Normal**: Base colors, no shadow
- **Hover**: Slight opacity change (0.9)
- **Pressed**: Scale transform (0.95), shadow inset
- **Disabled**: Opacity 0.5, no interactions

### Cards
- **Normal**: Base shadow
- **Hover**: Increased shadow (md → lg)
- **Pressed**: Scale transform (0.98)

### List Items
- **Normal**: Transparent background
- **Pressed**: Muted background color

## Animation Specifications
- **Screen Transitions**: 300ms ease-in-out, slide left/right
- **Modal Animations**: 200ms ease-out, fade + scale from 0.95 to 1
- **Button Press**: 150ms ease-out, scale to 0.95
- **Theme Toggle**: 300ms ease-in-out for all color properties
- **Loading States**: 2s duration, infinite rotation for spinners

This detailed specification provides everything needed to recreate the SplitSmart app design in Figma with pixel-perfect accuracy.