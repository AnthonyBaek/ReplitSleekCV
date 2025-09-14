# Design Guidelines: Software Engineer Personal CV

## Design Approach
**Selected Approach**: Design System (Professional/Utility-Focused)
**System**: Material Design inspired with modern professional aesthetics
**Justification**: CV websites prioritize clarity, readability, and professional presentation over visual experimentation.

## Core Design Elements

### Color Palette
**Light Mode:**
- Primary: 220 100% 20% (Deep professional blue)
- Background: 0 0% 98% (Off-white)
- Text: 220 10% 15% (Dark charcoal)
- Accent: 200 80% 50% (Bright blue for highlights)
- Borders: 220 20% 85% (Light gray)

**Dark Mode:**
- Primary: 220 80% 70% (Lighter blue)
- Background: 220 15% 8% (Dark navy)
- Text: 220 10% 85% (Light gray)
- Accent: 200 80% 60% (Bright blue accent)
- Borders: 220 20% 20% (Dark borders)

### Typography
- **Primary Font**: Inter (Google Fonts) - Clean, professional sans-serif
- **Accent Font**: JetBrains Mono (Google Fonts) - For code snippets and technical details
- **Hierarchy**: 
  - H1: 2.5rem, bold (Name)
  - H2: 2rem, semibold (Section headers)
  - H3: 1.25rem, medium (Job titles)
  - Body: 1rem, regular
  - Small: 0.875rem, regular (Dates, metadata)

### Layout System
**Spacing Units**: Tailwind units of 2, 4, 6, 8, 12, 16
- Consistent spacing rhythm using these values
- Section padding: p-12 or p-16
- Component margins: m-4, m-6, m-8
- Element spacing: gap-4, gap-6

### Component Library

**Navigation:**
- Fixed top navigation with smooth scroll links
- Minimal design with subtle background blur
- Active section highlighting

**Sections:**
- Hero: Name, title, brief intro, contact buttons
- Skills: Visual progress indicators or badge grid
- Experience: Timeline layout with cards
- Education: Clean list format
- Projects: Grid layout with hover effects
- Contact: Simple form or contact information

**Visual Elements:**
- Subtle card shadows and borders
- Smooth hover transitions (300ms ease)
- Progress bars for skills visualization
- Timeline connectors for experience section

### Animations
**Minimal Implementation:**
- Smooth scroll between sections
- Subtle fade-in on scroll for content sections
- Hover states for interactive elements only
- No distracting or excessive animations

## Images
**Professional Photo**: 
- Circular profile image in hero section (200x200px)
- High-quality headshot with professional background
- Positioned prominently but not overwhelming

**Project Screenshots** (Optional):
- Small thumbnail images for project showcase
- Clean, high-quality screenshots of work
- Uniform aspect ratio for visual consistency

**No Large Hero Image**: This CV focuses on content over large visual elements, maintaining professional focus.

## Key Design Principles
1. **Professional First**: Clean, readable, ATS-friendly design
2. **Content Hierarchy**: Clear visual hierarchy guiding the reader's eye
3. **Responsive Excellence**: Perfect display across all device sizes
4. **Performance**: Fast loading with optimized assets
5. **Accessibility**: High contrast, keyboard navigation, screen reader friendly