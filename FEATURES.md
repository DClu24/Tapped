# 📱 Tapped - Page & Feature Guide

## 🌐 Public Pages (No Login Required)

### 1. Home Page - `/`
**Purpose**: Landing page that introduces the brewery
- Hero section with tagline "What's on tap, right now"
- Two CTA buttons: "View Tap List" and "See Events"
- Three feature cards:
  - 20 Rotating Taps
  - Weekly Events
  - Local & Fresh
- Footer with brewery info

**Design**: Gradient background, centered content, large typography

---

### 2. Tap List - `/taps`
**Purpose**: Show all 20 taps with current beers and statuses
- Grid layout (4 columns on desktop, responsive)
- Each tap card shows:
  - Tap number (#1-20)
  - Status badge (ON/KICKED/COMING_SOON)
  - Beer name (if assigned)
  - Beer style and ABV
  - Click beer name to see details
- Color-coded status:
  - Green: On Tap
  - Red: Kicked
  - Yellow: Coming Soon
- Info section about tap rotation

**Design**: Card grid, color-coded statuses, clickable beer names

---

### 3. Beer Detail - `/beer/:id`
**Purpose**: Full information about a specific beer
- Back link to tap list
- Large beer name and brewery
- Seasonal badge (if applicable)
- Details section:
  - Style
  - ABV percentage
  - IBU (if available)
- Description paragraph
- Characteristics tags (hoppy, citrus, etc.)
- Ingredients list (if available)
- View count automatically incremented

**Design**: Clean, readable layout with organized sections

---

### 4. Events - `/events`
**Purpose**: Display upcoming brewery events
- Filter toggle: "Upcoming Only" / "All Events"
- Grid of event cards (3 columns on desktop)
- Each card shows:
  - Event emoji icon (based on type)
  - Title and type
  - Full date and time
  - Description
  - Special details (artist, food truck, prizes, etc.)
  - "Featured Event" badge for important events
- Event types:
  - 🧠 Trivia
  - 🎵 Live Music
  - 🌮 Food Truck
  - 🍺 Special Release
  - 🤝 Community
  - 📅 Other

**Design**: Card grid, emoji icons, featured highlights

---

## 🔐 Admin Pages (Login Required)

### 5. Admin Login - `/admin/login`
**Purpose**: Secure authentication for brewery staff
- Username field
- Password field
- Sign in button
- Error message display
- Clean, centered form

**Credentials** (default):
- Username: `admin`
- Password: `admin123`

**Design**: Centered card on gray background

---

### 6. Admin Dashboard - `/admin/dashboard`
**Purpose**: Hub for all admin functions
- Welcome/overview
- Six navigation cards:
  - 🍺 Manage Beers
  - 🚰 Manage Taps
  - 📅 Manage Events
  - 📊 Analytics
  - 👁️ View Public Site
- Each card links to respective admin page

**Design**: Grid of large, clickable cards

---

### 7. Manage Beers - `/admin/beers`
**Purpose**: Full CRUD operations for beer catalog
- Header with "Add New Beer" button
- Expandable form for creating/editing:
  - Name, brewery, style
  - ABV, IBU
  - Description
  - Tags (comma-separated)
  - Ingredients (comma-separated)
  - Seasonal checkbox
  - Submit/Cancel buttons
- Table of all beers showing:
  - Name and brewery
  - Style
  - ABV
  - View count
  - Edit/Delete buttons
- Inline editing

**Actions**:
- Create new beer
- Edit existing beer
- Delete beer (with confirmation)

**Design**: Form card + data table

---

### 8. Manage Taps - `/admin/taps`
**Purpose**: Assign beers to taps and update statuses
- Grid of 20 tap cards (same layout as public)
- Each card shows:
  - Tap number
  - Status dropdown (change instantly)
  - Current beer (if assigned)
  - "Assign Beer" / "Change Beer" button
  - "Clear Tap" button (if beer assigned)
- Click assign/change opens beer selector dropdown
- Status updates save immediately

**Actions**:
- Assign beer to tap
- Change tap status (ON/KICKED/COMING_SOON)
- Clear tap (remove beer)

**Design**: Interactive card grid

---

### 9. Manage Events - `/admin/events`
**Purpose**: Create and manage brewery events
- Header with "Add New Event" button
- Expandable form for creating/editing:
  - Title
  - Type (dropdown)
  - Date (date picker)
  - Start time / End time
  - Description
  - Featured checkbox
  - Submit/Cancel buttons
- Table of all events showing:
  - Title (with featured badge)
  - Type
  - Date
  - Time
  - Edit/Delete buttons

**Actions**:
- Create new event
- Edit existing event
- Delete event (with confirmation)

**Design**: Form card + data table

---

### 10. Analytics - `/admin/analytics`
**Purpose**: View brewery statistics and insights
- Overall stats cards (4-column grid):
  - Total Beers count
  - Total Views count
  - Average ABV
  - Seasonal Beers count
- Most Viewed Beers section:
  - Ranked list (1-10)
  - Beer name, style
  - View count
- Beer Styles section:
  - All styles listed
  - Count of beers per style
  - Total views per style
  - Average ABV per style

**Design**: Stats cards + two-column data displays

---

## 🎨 Shared UI Elements

### Navigation Bar
- **Public**: Logo, Tap List, Events, Admin links
- **Admin**: Logo, Dashboard, Beers, Taps, Events, Analytics, Logout
- Context-aware (changes based on route)
- Orange/amber brand color
- White text
- Hover effects

### Footer (Public Only)
- Brewery name "Tapped"
- Tagline "What's on tap, right now."
- Copyright notice
- Gray background

### Color Scheme
- **Primary**: Orange/amber (#f0881c and shades)
- **Success/On**: Green
- **Error/Kicked**: Red
- **Warning/Coming Soon**: Yellow
- **Text**: Gray scale
- **Backgrounds**: White, gray-50

### Typography
- **Headings**: Bold, large, clear hierarchy
- **Body**: Readable, well-spaced
- **System fonts**: -apple-system, etc.

### Components
- **Cards**: White background, rounded corners, shadow
- **Buttons**: Colored, rounded, hover effects
- **Forms**: Clean inputs, proper labels
- **Tables**: Striped rows, clear headers
- **Tags**: Small, colored badges

---

## 📱 Responsive Design

### Mobile (< 640px)
- Single column layouts
- Stacked cards
- Simplified navigation
- Touch-friendly buttons

### Tablet (640px - 1024px)
- 2-column grids
- Comfortable spacing
- Medium-sized elements

### Desktop (> 1024px)
- Multi-column grids
- Maximum width containers
- Optimal reading width

---

## 🔄 User Flows

### Public User Journey
1. Land on Home → See hero and features
2. Click "View Tap List" → See all 20 taps
3. Click a beer → See full details (view counted)
4. Back to taps or check Events
5. Browse events → See what's happening

### Admin User Journey
1. Go to /admin/login → Enter credentials
2. Reach Dashboard → Overview of tools
3. Manage Beers → Add/edit beer catalog
4. Manage Taps → Assign beers, update statuses
5. Manage Events → Create upcoming events
6. Check Analytics → See what's popular
7. Logout when done

---

## 🎯 Key Interactions

### Public
- ✅ Click beer name → See details
- ✅ Filter events → Toggle upcoming/all
- ✅ Navigate pages → Top nav bar

### Admin
- ✅ Toggle forms → Show/hide create/edit
- ✅ Inline status change → Dropdown in tap card
- ✅ Quick assign → Dropdown to select beer
- ✅ Confirm deletions → Alert before delete
- ✅ Form validation → Required fields checked
- ✅ Instant updates → Changes reflect immediately

---

## 💡 Pro Tips

1. **Testing**: Use the seed data to explore all features
2. **Customizing**: Start with colors in tailwind.config.js
3. **Adding beers**: Use the admin panel, not just seed script
4. **Demo prep**: Seed first, then show tap management live
5. **Mobile testing**: Use browser dev tools to check responsive

---

Ready to explore? Start with `npm run seed` then `npm run dev`! 🍺
