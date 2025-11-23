# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Expense Tracker is a modern web application for personal finance management built with Next.js 14, TypeScript, and Tailwind CSS. The app provides expense tracking, categorization, analytics, filtering, and CSV export capabilities with all data stored in browser localStorage.

## Development Commands

```bash
# Install dependencies
npm install

# Start development server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Run production build
npm start

# Lint and fix code
npm lint
```

## Project Architecture

### Core State Management
The application uses a single-source-of-truth pattern in the main page component (`app/page.tsx`):
- Central state: `expenses` array in Home component
- Child components receive data via props and communicate back through callbacks
- All mutations go through `storageService` which handles localStorage persistence

### Data Flow
1. **Storage Layer** (`lib/storage.ts`): Handles all localStorage operations with error handling
2. **Components**: Receive expenses as props and emit events through callback functions
3. **Main Page**: Orchestrates component communication and state updates

### Component Structure
- **ExpenseForm**: Form for adding/editing expenses with validation
- **ExpenseList**: Table display with integrated filtering UI
- **Dashboard**: Summary cards showing key metrics
- **SpendingCharts**: Pie and bar charts using Recharts

### Type System
All types are defined in `types/index.ts`:
- `Expense`: Core data structure with id, date, amount, category, description, createdAt
- `ExpenseCategory`: Union type for 6 categories (Food, Transportation, Entertainment, Shopping, Bills, Other)
- `FilterOptions`: Search, category, and date range filters
- `SpendingSummary`: Aggregated metrics used by Dashboard

## Key Technical Patterns

### localStorage Integration
- Service layer (`storageService`) abstracts all localStorage operations
- All mutations automatically persist (addExpense, updateExpense, deleteExpense)
- SSR-safe: checks for `typeof window === 'undefined'` before accessing browser APIs
- Single storage key: `expense_tracker_data`

### Client-Side Rendering
- Page is marked with `'use client'` directive
- All interactive features run entirely in the browser
- Initial load state handled with `isLoading` flag

### Styling
- Uses Tailwind CSS with custom configuration in `tailwind.config.ts`
- Component classes use standard Tailwind patterns
- Responsive design via grid system (e.g., `grid-cols-1 lg:grid-cols-3`)
- Color scheme: Blue (primary), Green (export), Gray (neutrals)

## Feature Areas

### Expense Management
- Add/edit/delete expenses with full validation
- Form auto-populates with editing expense data
- Delete confirmation dialog
- Form resets after submission

### Filtering & Search
- Real-time filtering by: category, date range (startDate/endDate), search query
- Results count displayed
- Clear all filters button

### Analytics
Dashboard cards show:
- Total spending (all-time sum)
- Monthly spending (current month only)
- Top category (highest amount in single category)
- Total expenses (count)

Charts:
- Pie chart: Category distribution by percentage
- Bar chart: Category breakdown by amount

### Export
- CSV export with proper formatting and headers
- Timestamped filename: `expenses_YYYY-MM-DD.csv`
- Handles special characters in descriptions

## Common Development Tasks

### Adding a New Expense Field
1. Update `Expense` type in `types/index.ts`
2. Update `ExpenseFormData` if it's user-editable
3. Modify `ExpenseForm` component for input
4. Update CSV export logic in `utils/calculations.ts`
5. Update relevant filters if needed

### Adding a New Category
1. Update `ExpenseCategory` union type in `types/index.ts`
2. Update category list in `ExpenseForm` dropdown
3. Add color mapping if displaying categories with colors
4. Update Dashboard/Charts if they have category-specific logic

### Modifying Calculations
Helper functions in `utils/calculations.ts` include:
- `calculateCategoryTotals`: Aggregates spending by category
- `calculateMonthlyTotal`: Sums expenses for current month
- `downloadCSV`: Generates and triggers CSV download

### Adding Filters
1. Update `FilterOptions` type in `types/index.ts`
2. Add filter state in `ExpenseList` component
3. Create filter UI in `ExpenseList`
4. Add filtering logic to the filter function

## Styling Patterns

### Common Tailwind Classes Used
- Layout: `grid`, `flex`, `gap-*`
- Spacing: `p-*`, `px-*`, `py-*`, `m-*`, `mb-*`
- Colors: `text-gray-*`, `bg-blue-*`, `border-gray-*`
- Responsive: `sm:`, `lg:`, `md:` prefixes
- Interactive: `hover:`, `transition-colors`, `cursor-pointer`

### Button Styling
Standard pattern: `px-4 py-2 rounded-md text-white font-medium hover:opacity-90 transition-colors`

## Browser Compatibility

The app requires:
- ES6+ JavaScript support
- localStorage API
- CSS Grid and Flexbox
- SVG rendering (for charts)

Tested on Chrome 90+, Firefox 88+, Safari 14+, Edge 90+

## Important Caveats

### localStorage Limitations
- Data doesn't sync across devices/browsers
- Shared devices share data in same browser
- Private/incognito mode doesn't persist
- Subject to browser storage quota (typically 5-10MB)
- Clearing browser data deletes all expenses

### No Server-Side Operations
- All filtering/sorting happens client-side
- No authentication or user accounts
- No backend API
- No real-time sync between windows

## Performance Considerations

- Component re-renders trigger on expenses state change
- All filtering is client-side (no API calls)
- Charts re-render when expenses change
- Large expense lists (1000+) may have noticeable filtering delays
- localStorage read/write is synchronous

## Testing Approach

No automated test suite yet. Manual testing checklist in QUICK_START.md covers:
- Adding/editing/deleting expenses
- Filtering by category and date range
- CSV export
- Chart rendering
- Form validation
