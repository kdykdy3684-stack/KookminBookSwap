# Design Guidelines: Kookmin University Used Textbook Trading Platform

## Design Approach

**Selected Approach:** Design System - Material Design influenced with Korean university aesthetics
**Justification:** This is a utility-focused student marketplace prioritizing efficiency, trust, and information clarity over visual experimentation. The platform needs to feel credible and professional while remaining highly functional.

**Key Design Principles:**
- Academic credibility through clean, structured layouts
- Student-friendly accessibility with clear hierarchy
- Trust-building through professional presentation
- Efficient task completion (listing/finding books quickly)

## Core Design Elements

### A. Color Palette

**Light Mode:**
- Primary: 215 85% 45% (Kookmin University blue - trustworthy, academic)
- Secondary: 215 70% 35% (Darker blue for emphasis)
- Background: 0 0% 98% (Soft white)
- Surface: 0 0% 100% (Pure white cards)
- Text Primary: 215 20% 15% (Deep charcoal)
- Text Secondary: 215 15% 45% (Medium gray)
- Success: 142 70% 45% (Green for completed actions)
- Border: 215 20% 88% (Subtle dividers)

**Dark Mode:**
- Primary: 215 75% 55% (Brighter blue for dark backgrounds)
- Background: 215 25% 8% (Deep blue-black)
- Surface: 215 20% 12% (Elevated dark surfaces)
- Text Primary: 0 0% 95% (Near white)
- Text Secondary: 215 10% 65% (Light gray)
- Border: 215 15% 20% (Subtle dark dividers)

### B. Typography

**Font Families:**
- Primary: 'Noto Sans KR' (Google Fonts) - Excellent Korean character support, professional
- Monospace: 'JetBrains Mono' - For student IDs, phone numbers, prices

**Type Scale:**
- Page Headers: text-4xl font-bold (36px)
- Section Titles: text-2xl font-semibold (24px)
- Card Titles: text-lg font-medium (18px)
- Body: text-base (16px)
- Form Labels: text-sm font-medium (14px)
- Helper Text: text-xs text-secondary (12px)

**Weights:** Regular (400), Medium (500), Semibold (600), Bold (700)

### C. Layout System

**Spacing Primitives:** Use Tailwind units of 2, 4, 6, 8, 12, 16, 20
- Micro spacing: gap-2, p-2 (8px)
- Standard spacing: gap-4, p-4, m-4 (16px)
- Section spacing: py-8, my-8 (32px)
- Large spacing: py-12, py-16 (48-64px)

**Container Strategy:**
- Max width: max-w-7xl (1280px)
- Responsive padding: px-4 md:px-6 lg:px-8
- Grid layouts: grid-cols-1 md:grid-cols-2 lg:grid-cols-3

### D. Component Library

**Navigation:**
- Fixed header with university logo (left), menu items (center), "판매하기" CTA button (right)
- Height: h-16, backdrop-blur with semi-transparent background
- Sticky positioning for persistent access

**Book Cards:**
- White surface with subtle shadow (shadow-sm hover:shadow-md transition)
- Vertical layout: Book title (bold), author/edition info, price (prominent, text-2xl font-bold), seller department
- "구매하기" button (primary color, full width)
- Rounded corners: rounded-lg
- Padding: p-6

**Forms (판매하기 & 광고 신청):**
- Full-width input fields with clear labels above
- Input styling: border border-gray-300 rounded-lg px-4 py-3 focus:ring-2 focus:ring-primary
- Required field indicators: Red asterisk next to labels
- Submit button: Primary color, full width on mobile, auto on desktop
- Helper text below inputs in text-xs

**Modal (구매 정보):**
- Overlay: Semi-transparent dark background (bg-black/50)
- Modal content: Centered, max-w-md, rounded-xl, white background
- Header: Seller name + department
- Contact info: Phone number (large, monospace), email, student ID
- Close button: Top-right corner icon
- Padding: p-6

**Admin Dashboard:**
- Table layout for listings: Striped rows (odd:bg-gray-50)
- Action buttons per row: "삭제" (destructive red)
- Filters/search bar at top
- Stats cards: Total listings, active ads (3-column grid)

**Footer:**
- Two sections: Ad recruitment info (left 60%), ad form (right 40%)
- Background: bg-gray-100 dark:bg-surface
- Padding: py-12
- Admin contact prominently displayed

**Notice Banner:**
- Background: bg-blue-50 border-l-4 border-primary
- Text: "책 판매를 완료하면 꼭 문자로 연락 부탁드립니다: 010-2377-0491"
- Positioned below header or above book listings
- Padding: p-4, rounded-r-lg

### E. Interactive States

**Buttons:**
- Default: Solid primary color
- Hover: Slightly darker (hover:bg-primary-dark)
- Active: Scale down slightly (active:scale-95)
- Disabled: Opacity 50%, cursor-not-allowed

**Cards:**
- Hover: Subtle lift (hover:shadow-lg transition-shadow)
- Click: No scale effect, triggers modal

**Forms:**
- Focus: Ring effect (ring-2 ring-primary)
- Error: Red border + error message below
- Success: Green checkmark icon inline

## Images

**No hero image required** - This is a utility-focused platform. Instead:

**Book Placeholder Images:**
- Default book cover icon/illustration for listings without images
- If sellers upload: Display at 1:1.4 ratio (standard book proportions)
- Image placement: Top of book card, rounded-t-lg

**University Branding:**
- Kookmin University logo in header (height: h-8)
- Favicon with university colors

## Responsive Behavior

**Mobile (< 768px):**
- Single column book grid
- Stacked form fields
- Hamburger menu for navigation
- Full-width buttons

**Tablet (768px - 1024px):**
- 2-column book grid
- Side-by-side form sections where logical

**Desktop (> 1024px):**
- 3-column book grid
- Multi-column forms (2-3 columns)
- Expanded navigation menu

## Accessibility

- ARIA labels for all interactive elements
- Keyboard navigation support (tab order, escape to close modals)
- Sufficient color contrast (WCAG AA minimum)
- Form validation with clear error messages
- Focus indicators visible on all interactive elements