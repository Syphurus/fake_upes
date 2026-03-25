# UPES Student Portal

A pixel-perfect replica of the UPES (University of Petroleum and Energy Studies) Student Portal, built with Next.js 14+ App Router, Tailwind CSS, and TypeScript.

## Features

- **Student Profile Dashboard**: View student information including name, ID, program, and semester
- **Attendance Summary**: Real-time attendance tracking with color-coded status indicators (Ok, Need Attention, Critical)
- **Transcript Management**: View and download semester-wise transcripts
- **PDF Generation**: Generate official-style grade cards with jsPDF
- **Responsive Design**: Mobile-first approach optimized for 375px-430px viewports
- **Sidebar Navigation**: Collapsible drawer navigation with gradient styling
- **Static Data**: All data is hardcoded with no backend API required

## Tech Stack

- **Framework**: Next.js 16.2.1 with App Router
- **Styling**: Tailwind CSS 4
- **UI Components**: Custom components with shadcn/ui principles
- **PDF Generation**: jsPDF & jsPDF-AutoTable
- **Icons**: Lucide React
- **Language**: TypeScript 5

## Project Structure

```
app/
  layout.tsx              # Root layout with metadata
  page.tsx                # Dashboard (home page)
  transcript/
    page.tsx              # Transcript page with controls and table
  globals.css             # Global Tailwind styles

components/
  Navbar.tsx              # Top navigation bar
  Sidebar.tsx             # Left sidebar with menu items
  ClientLayout.tsx        # Client-side wrapper for layout
  StudentProfileCard.tsx   # Student info display card
  AttendanceSummaryCard.tsx # Attendance tracking card
  TranscriptTable.tsx     # Grade table component
  DownloadButton.tsx      # PDF download handler

lib/
  data.ts                 # Static student and transcript data
  generatePDF.ts          # PDF generation utility
```

## Design System

### Colors

- Primary Purple: `#4A2F8F`
- Primary Blue: `#2B5FD9`
- Dark Blue (Tables): `#1E5799`
- Light Blue (Ok): `#29B6F6`
- Orange (Need Attention): `#FFA726`
- Red (Critical): `#EF5350`
- Success Green: `#22C55E`
- Page Background: `#F3F4F6`

### Sidebar Gradient

```
linear-gradient(180deg, #4A2F8F 0%, #3B4FC7 50%, #2B7FD4 100%)
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

1. Navigate to project directory:

```bash
cd /path/to/upes_fake
```

2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) with your browser

## Usage

### Dashboard

- View your student profile with avatar placeholder
- Check attendance status across all subjects
- Legend shows color coding: Blue (Ok ≥75%), Orange (Need Attention 65-74%), Red (Critical <65%)

### Transcript

1. Select a **Term** (Semester 1-4)
2. Choose a **Document** (Semester Grade Card or Transcript)
3. Click **Download** to generate PDF
   - Semester 3: Full transcript with SGPA 8.28
   - Semester 2: Full transcript with SGPA 8.56
   - Semester 1 & 4: No data available

### PDF Download

When you download a grade card, it generates a PDF with:

- Official-style header with UPES logo
- Student enrollment number and name
- Course details with grades and grade points
- SGPA and notional percentage
- Academic information table
- Proper filename: `SEM_GRADE_CARD_SEM{N}_{STUDENT_ID}.pdf`

## Mobile Optimization

The portal is optimized for mobile devices with:

- Touch-friendly buttons (min 44px tap targets)
- Responsive layout from 375px to desktop
- Sidebar drawer with overlay on mobile
- Scrollable tables on small screens
- Full-width cards with proper spacing

## Build & Deploy

### Build for Production

```bash
npm run build
npm run start
```

### Lint Code

```bash
npm run lint
```

## Static Data

All data is hardcoded in `lib/data.ts`:

- **Student**: Manan Yadav (ID: 590014681)
- **Program**: B.Tech CSE
- **Attendance**: 6 subjects with present/total counts
- **Semester 2**: 7 courses with grades
- **Semester 3**: 8 courses with grades
- **Academic Session**: 2024-2028

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## License

This is a demo/educational project created as a replica of the UPES Student Portal UI.

## Notes

- This is a **frontend-only clone** with no backend authentication
- All data is static and purely for UI demonstration
- PDF generation works in the browser using jsPDF
- No external API calls are made
- The sidebar state is managed locally with React useState
