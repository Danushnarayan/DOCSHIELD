# DocShield Design Guidelines

## Design Approach: Utility-Focused Security Application

**Selected Approach**: Design System (Material Design + Security-First Patterns)

**Justification**: DocShield is a utility-focused security application where trust, efficiency, and data clarity are paramount. Drawing inspiration from secure enterprise tools like AWS Console, Google Cloud Platform, and Linear's clean interfaces.

**Core Principles**:
- Trust & Security: Visual cues that reinforce safety and authenticity
- Clarity: Clear feedback at every validation step
- Efficiency: Streamlined document upload and verification workflow
- Professional: Clean, authoritative aesthetic appropriate for security tools

## Color Palette

**Light Mode**:
- Primary: 220 70% 45% (Trustworthy blue)
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Text Primary: 220 15% 20%
- Text Secondary: 220 10% 45%
- Success: 140 60% 45%
- Warning: 35 85% 55%
- Error: 0 70% 50%
- Border: 220 15% 85%

**Dark Mode**:
- Primary: 220 70% 55%
- Background: 220 15% 8%
- Surface: 220 12% 12%
- Text Primary: 220 10% 95%
- Text Secondary: 220 10% 70%
- Success: 140 50% 50%
- Warning: 35 75% 60%
- Error: 0 60% 55%
- Border: 220 12% 25%

## Typography

**Font Families**:
- Primary (UI): Inter (Google Fonts) - clean, modern, excellent readability
- Monospace (Data): JetBrains Mono - for document IDs, verification codes

**Hierarchy**:
- Headings: font-semibold, tracking-tight
- Body: font-normal, leading-relaxed
- Data Labels: font-medium text-sm uppercase tracking-wide
- Code/IDs: font-mono text-sm

## Layout System

**Spacing Primitives**: Tailwind units of 2, 4, 6, 8, 12, 16
- Compact elements: p-2, m-2
- Standard spacing: p-4, gap-4
- Section spacing: py-8, py-12
- Page margins: px-6, max-w-7xl

**Grid Structure**:
- Dashboard: 12-column grid for data displays
- Upload area: Centered, max-w-2xl
- Results: Two-column split (details + visualization)

## Component Library

### Authentication
- **Login Page**: Centered card (max-w-md), DocShield logo, username/password fields, JWT indicator, "Remember me" checkbox, clean error states
- **Visual Treatment**: Subtle gradient background (primary color 220 70% 45% to 220 60% 35%), glass-morphism card effect

### Document Upload Interface
- **Primary Upload Zone**: Large drag-and-drop area (min-h-64), dashed border when inactive, solid primary border when dragging, file type indicators (Aadhar/PAN/Passport icons)
- **File Preview**: Thumbnail with filename, size, remove button
- **Supported Formats Indicator**: Small text below upload zone showing accepted file types
- **Upload Button**: Primary, full-width within upload card

### Processing Feedback
- **Progress Indicators**: Linear progress bar with stages (Upload → OCR → Validation → ML Analysis)
- **Status Cards**: Icon + text for each processing step, animated checkmarks on completion
- **Loading States**: Skeleton screens for data extraction preview

### Verification Results Display
- **Result Header**: Large status badge (Verified/Suspicious/Invalid) with color-coded backgrounds
- **Two-Column Layout**:
  - Left: Extracted document image with OCR text overlay highlights
  - Right: Validation details card with expandable sections
- **Confidence Score**: Circular progress indicator (0-100%) with color gradient
- **Detailed Findings**: Accordion-style list of validation rules (passed/failed)
- **ML Analysis Section**: Forgery probability meter, key detection points highlighted

### History Dashboard
- **Layout**: Data table with sorting/filtering
- **Columns**: Document type icon, filename, upload date, status badge, confidence score, actions (view/download/delete)
- **Filters**: Dropdown for document type, date range picker, status filter
- **Empty State**: Illustration with "No documents uploaded yet" message
- **Pagination**: Bottom-aligned, showing "X of Y results"

### Navigation
- **Top Bar**: Logo left, navigation links center (Upload, History, Profile), dark mode toggle right
- **Mobile**: Hamburger menu with slide-out drawer
- **Active State**: Underline indicator for current page

### Privacy & Security Indicators
- **Auto-Cleanup Banner**: Dismissible notice explaining file retention policy
- **Encryption Badge**: Small lock icon with tooltip on upload page
- **Privacy Policy Link**: Footer placement

## Images

**No hero images required** - this is a utility application. Use icons and illustrations:
- **Login page**: Small DocShield logo (shield with document icon)
- **Upload interface**: SVG illustration of document types (use placeholder comment for custom icons)
- **Empty states**: Minimalist illustrations (use Heroicons for consistency)
- **Result visualization**: Highlight overlays on uploaded document images

## Interaction Patterns

- **Hover states**: Subtle scale (hover:scale-[1.02]) on cards, brightness adjustments on buttons
- **Transitions**: transition-all duration-200 for smooth interactions
- **Focus states**: Ring-2 ring-primary ring-offset-2 for keyboard navigation
- **Animations**: Minimal - only for processing feedback (spinning loader, progress bars)

## Accessibility

- Maintain WCAG AA contrast ratios in both modes
- Ensure form inputs have proper dark mode styling with visible borders
- All status indicators have text labels, not just colors
- Keyboard navigation for all interactive elements
- Screen reader announcements for upload progress

## Mobile Responsiveness

- Single column layout on mobile (stack two-column result displays)
- Bottom sheet for filters/actions on small screens
- Touch-friendly upload zone (min-h-48 on mobile)
- Fixed bottom CTA bar for primary actions