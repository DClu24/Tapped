# Tapped Design System

## Overview
A modern, dark-themed design system built for the Tapped brewery management app. Emphasizes clarity, hierarchy, and a premium craft beer aesthetic.

---

## Color Palette

### Background & Surfaces
```
background:         #0a0a0a  (Deep black base)
background-elevated: #121212  (Slightly elevated)
background-card:    #1a1a1a  (Card backgrounds)
surface:            #1a1a1a  (Primary surface)
surface-elevated:   #242424  (Elevated surface)
```

### Borders
```
border:             #2a2a2a  (Default borders)
border-subtle:      #1f1f1f  (Subtle dividers)
```

### Text
```
text-primary:       #f5f5f5  (Headings, important text)
text-secondary:     #a3a3a3  (Body text, descriptions)
text-muted:         #737373  (Labels, footnotes)
```

### Accent (Amber)
```
accent:             #f59e0b  (Primary actions, highlights)
accent-hover:       #d97706  (Hover states)
accent-subtle:      #78350f  (Backgrounds, subtle accents)
```

### Status Colors
```
status-on:          #10b981  (Green - On Tap)
status-kicked:      #ef4444  (Red - Kicked/Empty)
status-coming:      #3b82f6  (Blue - Coming Soon)
```

---

## Typography

### Font Families
- **Sans-serif**: Inter (300, 400, 500, 600, 700)
- **Mono**: JetBrains Mono (400, 500)

### Scale
```
xs:    0.75rem / 1rem        (12px / 16px)
sm:    0.875rem / 1.25rem    (14px / 20px)
base:  1rem / 1.5rem         (16px / 24px)
lg:    1.125rem / 1.75rem    (18px / 28px)
xl:    1.25rem / 1.75rem     (20px / 28px)
2xl:   1.5rem / 2rem         (24px / 32px)
3xl:   1.875rem / 2.25rem    (30px / 36px)
4xl:   2.25rem / 2.5rem      (36px / 40px)
```

---

## Components

### Card
**Purpose**: Container for content with consistent styling and optional hover effects.

**Variants**:
- `padding`: `none`, `sm`, `md` (default), `lg`
- `hover`: Boolean - adds hover animation and accent border

**Usage**:
```tsx
<Card hover padding="lg">
  <CardHeader>
    <CardTitle>Title</CardTitle>
  </CardHeader>
  <CardContent>Content here</CardContent>
</Card>
```

### Chip
**Purpose**: Status badges and small labels.

**Variants**:
- `variant`: `on`, `kicked`, `coming`, `default`, `accent`
- `size`: `sm`, `md` (default), `lg`

**Usage**:
```tsx
<Chip variant="on" size="sm">
  <ChipDot variant="on" />
  On Tap
</Chip>
```

### Button
**Purpose**: Primary interactive element.

**Variants**:
- `variant`: `primary`, `secondary`, `ghost`, `danger`
- `size`: `sm`, `md` (default), `lg`
- `fullWidth`: Boolean
- `loading`: Boolean

**Usage**:
```tsx
<Button variant="primary" size="lg" loading={isLoading}>
  Submit
</Button>
```

### Input
**Purpose**: Form input with label, icon, and error support.

**Props**:
- `label`: Optional label text
- `error`: Error message
- `icon`: React node for left icon

**Usage**:
```tsx
<Input
  label="Email"
  type="email"
  placeholder="Enter your email"
  icon={<EmailIcon />}
  error={errors.email}
/>
```

### PageHeader
**Purpose**: Consistent page title, description, and optional stats.

**Props**:
- `title`: Page title
- `description`: Optional description
- `action`: Optional action button/element
- `stats`: Optional array of `{ label, value }`

**Usage**:
```tsx
<PageHeader
  title="Tap List"
  description="Current beer selection"
  stats={[
    { label: 'On Tap', value: 15 },
    { label: 'Total', value: 20 }
  ]}
/>
```

### EmptyState
**Purpose**: Placeholder when no content exists.

**Props**:
- `icon`: React node icon
- `title`: Main message
- `description`: Optional details
- `action`: Optional CTA

**Usage**:
```tsx
<EmptyState
  icon={<BeerIcon />}
  title="No beers found"
  description="Try adjusting your filters"
/>
```

### Skeleton
**Purpose**: Loading placeholders.

**Variants**:
- `Skeleton`: Base skeleton
- `SkeletonCard`: Generic card skeleton
- `SkeletonTapCard`: Tap-specific skeleton

---

## Spacing

Using Tailwind's default scale with additions:
```
18: 4.5rem (72px)
88: 22rem  (352px)
```

---

## Border Radius

```
sm:      0.375rem (6px)
default: 0.5rem   (8px)
lg:      0.75rem  (12px)
xl:      1rem     (16px)
2xl:     1.25rem  (20px)
```

---

## Best Practices

### Dark Theme Guidelines
1. Use `text-text-primary` for headings
2. Use `text-text-secondary` for body text
3. Use `text-text-muted` for labels and less important info
4. Use `bg-surface` for cards, `bg-surface-elevated` for modals/dialogs
5. Use accent color sparingly - for CTAs and highlights only

### Accessibility
- Maintain WCAG AA contrast ratios
- Use semantic HTML
- Include proper ARIA labels
- Test keyboard navigation

### Performance
- Use skeleton loaders for loading states
- Optimize re-renders with React.memo where appropriate
- Lazy load images and heavy components

---

## Migration Notes

### From Old Theme
- Replace `bg-primary-*` → `bg-accent`
- Replace `text-gray-900` → `text-text-primary`
- Replace `text-gray-600` → `text-text-secondary`
- Replace `bg-gray-50` → `bg-surface`
- Replace `border-gray-300` → `border-border`

---

## Future Enhancements
- [ ] Add animation utilities
- [ ] Create Toast notification component
- [ ] Add Modal/Dialog component
- [ ] Create Table component for admin
- [ ] Add Chart components for analytics
