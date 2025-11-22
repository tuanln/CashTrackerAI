# Expense Tracker

A modern, professional expense tracking web application built with Next.js 14, TypeScript, and Tailwind CSS. This application helps you manage your personal finances with an intuitive interface and powerful features.

![Expense Tracker](https://img.shields.io/badge/Next.js-16.0-black?style=flat-square&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38B2AC?style=flat-square&logo=tailwind-css)

## Features

### Core Functionality
- **Add Expenses**: Create new expenses with date, amount, category, and description
- **Edit Expenses**: Modify existing expense entries
- **Delete Expenses**: Remove unwanted expense records with confirmation
- **Data Persistence**: All data is automatically saved to browser's localStorage
- **Form Validation**: Client-side validation ensures data integrity

### Categories
- Food
- Transportation
- Entertainment
- Shopping
- Bills
- Other

### Analytics & Visualization
- **Dashboard Cards**: View key metrics at a glance
  - Total spending (all time)
  - Monthly spending (current month)
  - Top spending category
  - Total number of expenses

- **Interactive Charts**:
  - Pie chart showing spending distribution by category
  - Bar chart displaying category breakdown
  - Responsive charts that adapt to screen size

### Filtering & Search
- Search expenses by description or category
- Filter by category (All, Food, Transportation, etc.)
- Filter by date range (start and end dates)
- Clear all filters with one click
- Real-time result count

### Export Functionality
- Export all expenses to CSV format
- Properly formatted CSV with headers
- Includes date, category, description, and amount
- Download with timestamped filename

### Design
- Clean, modern interface with professional styling
- Fully responsive design (works on desktop, tablet, and mobile)
- Intuitive navigation and user experience
- Visual feedback for user actions
- Color-coded categories for easy recognition
- Smooth transitions and hover effects

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Data Storage**: Browser localStorage

## Getting Started

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd expense-tracker-ai
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and visit:
```
http://localhost:3000
```

### Build for Production

To create an optimized production build:

```bash
npm run build
```

To run the production build:

```bash
npm start
```

## Usage Guide

### Adding an Expense

1. Fill out the expense form on the left side:
   - Select a date (defaults to today)
   - Enter the amount in dollars
   - Choose a category from the dropdown
   - Add a description
2. Click "Add Expense" button
3. The expense will appear in the list and update all analytics

### Editing an Expense

1. Click the edit icon (pencil) next to any expense in the list
2. The form will populate with the expense data
3. Make your changes
4. Click "Save Changes"
5. Or click "Cancel" to discard changes

### Deleting an Expense

1. Click the delete icon (trash) next to any expense
2. Confirm the deletion in the popup dialog
3. The expense will be removed and analytics updated

### Filtering Expenses

1. Click the "Filters" button above the expense list
2. Use any combination of:
   - Search box (searches description and category)
   - Category dropdown
   - Start date
   - End date
3. Click "Clear all filters" to reset

### Exporting Data

1. Click the "Export CSV" button in the header
2. A CSV file will download with all your expenses
3. The file is named with the current date (e.g., expenses_2025-11-22.csv)

## Project Structure

```
expense-tracker-ai/
├── app/
│   ├── globals.css          # Global styles and Tailwind directives
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page with app logic
├── components/
│   ├── Dashboard.tsx        # Summary cards component
│   ├── ExpenseForm.tsx      # Form for adding/editing expenses
│   ├── ExpenseList.tsx      # Table with filtering
│   └── SpendingCharts.tsx   # Pie and bar charts
├── lib/
│   └── storage.ts           # localStorage utility functions
├── types/
│   └── index.ts             # TypeScript type definitions
├── utils/
│   └── calculations.ts      # Helper functions for calculations
├── next.config.ts           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── package.json             # Project dependencies
```

## Key Components

### ExpenseForm
- Handles expense creation and editing
- Client-side validation
- Auto-fills current date
- Resets form after submission

### ExpenseList
- Displays expenses in a table format
- Integrated filtering system
- Edit and delete actions
- Color-coded category badges
- Responsive table design

### Dashboard
- Four summary cards showing key metrics
- Real-time updates when expenses change
- Icon-based visual design

### SpendingCharts
- Pie chart for category distribution
- Bar chart for category comparison
- Custom tooltips with formatted values
- Responsive chart sizing

## Data Management

All expense data is stored in the browser's localStorage under the key `expense_tracker_data`. This means:

- Data persists across browser sessions
- No server or database required
- Data is private to your browser
- Clearing browser data will delete expenses
- Data doesn't sync across devices

## Browser Compatibility

The application works in all modern browsers that support:
- ES6+ JavaScript
- CSS Grid and Flexbox
- localStorage API
- SVG rendering (for charts)

Tested browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Future Enhancements

Potential features for future versions:
- Dark mode toggle
- Multiple currency support
- Recurring expenses
- Budget limits and alerts
- Monthly/yearly comparison charts
- Import from CSV
- Cloud sync with authentication
- Receipt photo uploads
- Tags for expenses
- Advanced reporting

## Troubleshooting

### Application won't start
- Ensure Node.js 18+ is installed: `node --version`
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`
- Check for port conflicts (default port 3000)

### Data not persisting
- Check if localStorage is enabled in your browser
- Ensure you're not in private/incognito mode
- Check browser storage quota

### Charts not displaying
- Ensure recharts is installed: `npm list recharts`
- Check browser console for errors
- Try clearing browser cache

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests
- Improve documentation

## Support

If you encounter any issues or have questions, please:
1. Check this README
2. Review the code comments
3. Check the browser console for errors
4. Open an issue with detailed information

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
