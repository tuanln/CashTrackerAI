# Quick Start Guide

Get your Expense Tracker up and running in 3 simple steps!

## Step 1: Install Dependencies

```bash
npm install
```

This will install all required packages including Next.js, React, TypeScript, Tailwind CSS, and more.

## Step 2: Start the Development Server

```bash
npm run dev
```

The application will start at `http://localhost:3000`

## Step 3: Start Tracking Expenses!

1. **Add your first expense**:
   - Enter the date, amount, category, and description
   - Click "Add Expense"

2. **View your dashboard**:
   - See total spending and monthly totals
   - Check out the category breakdown charts

3. **Filter and search**:
   - Click "Filters" to narrow down your expense list
   - Search by description or filter by category/date

4. **Export your data**:
   - Click "Export CSV" to download all your expenses

## Testing All Features

### Add Multiple Expenses
Try adding expenses in different categories to see the charts populate:
- Lunch - $15.00 - Food
- Gas - $50.00 - Transportation
- Movie tickets - $25.00 - Entertainment
- Groceries - $120.00 - Shopping
- Internet bill - $60.00 - Bills

### Test Filtering
1. Click the "Filters" button
2. Try filtering by category (e.g., "Food")
3. Set a date range
4. Search for specific descriptions

### Test Edit & Delete
1. Click the edit icon (pencil) on any expense
2. Modify the details and save
3. Click the delete icon (trash) to remove an expense
4. Confirm the deletion

### Test Export
1. Add several expenses
2. Click "Export CSV" in the header
3. Open the downloaded CSV file in Excel or any spreadsheet app

## Production Build

To create an optimized production build:

```bash
npm run build
npm start
```

The production build will be faster and optimized for deployment.

## Tips

- **Data Persistence**: Your expenses are saved automatically to localStorage
- **Mobile Friendly**: Try the app on your phone - it's fully responsive!
- **No Login Required**: This is a demo app using localStorage, so no account needed
- **Privacy**: All data stays in your browser - nothing is sent to any server

## Troubleshooting

**Port 3000 already in use?**
```bash
# Kill the process on port 3000 (Windows)
npx kill-port 3000

# Or use a different port
PORT=3001 npm run dev
```

**Dependencies not installing?**
```bash
# Clear npm cache
npm cache clean --force
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

---

Enjoy tracking your expenses! 🚀
