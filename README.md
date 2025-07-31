# Supabase Database Monitor

A Next.js application for monitoring your Supabase database content in real-time, with support for viewing all tables in your database.

## Features

- 📊 **Real-time Monitoring**: Live updates when data changes in your database
- 🎨 **Modern UI**: Clean, responsive design with Tailwind CSS
- 🔄 **Auto-refresh**: Automatically refreshes data when changes occur
- 🔐 **Environment Configuration**: Secure configuration via environment variables
- 📋 **Type-safe**: Full TypeScript support with proper database types
- 📋 **Table Selection**: Choose which table to monitor from a dropdown
- 🔍 **Smart Data Display**: Handles different data types (objects, booleans, nulls) with proper formatting

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- A Supabase project with database tables

### Installation

1. Clone or download this project
2. Install dependencies:
   ```bash
   npm install
   ```

3. Configure environment variables:
   ```bash
   cp env.example .env.local
   ```
   Then edit `.env.local` with your Supabase credentials.

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### Configuration

1. **Get Your Supabase Credentials**:
   - Go to your Supabase project dashboard
   - Navigate to Settings > API
   - Copy your Project URL and anon public key

2. **Set Up Environment Variables**:
   - Copy `env.example` to `.env.local`
   - Fill in your Supabase URL and anon key:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
   ```

3. **Set Up Your Database**:
   - Ensure your tables are accessible with your anon key
   - Set up appropriate Row Level Security (RLS) policies if needed

### Available Tables

The application can monitor the following tables from your database schema:

- **Boosts** - Boost transactions and status
- **Chains** - Blockchain chain information
- **Customers** - Customer data and referrals
- **CustomerWallets** - Customer wallet information
- **Dexes** - Decentralized exchange data
- **EventLogs** - System event logs
- **Logs** - Application logs
- **Packages** - Package information
- **Referrals** - Referral tracking
- **Rents** - Rental information

### Row Level Security (RLS)

If you have RLS enabled, you may need to create policies for each table. Here's an example policy for read access:

```sql
CREATE POLICY "Allow anonymous read access" ON "TableName"
FOR SELECT USING (true);
```

## Usage

1. **Configure Environment**: Set up your `.env.local` file with Supabase credentials
2. **Start the App**: Run `npm run dev` and open the browser
3. **Select Table**: Choose a table from the dropdown menu
4. **Monitor Data**: View the selected table's data in a clean, sortable table
5. **Real-time Updates**: Data automatically refreshes when changes occur

## Features

### Smart Data Display

The application intelligently displays different data types:

- **Objects**: Displayed as formatted JSON
- **Booleans**: Color-coded badges (green for true, red for false)
- **Null values**: Clearly marked as "null"
- **Strings/Numbers**: Displayed as-is
- **Timestamps**: Formatted for readability

### Real-time Updates

- Automatic refresh when data changes in the database
- Visual indicators for new/changed data
- Console logging for debugging

## Security Notes

- Credentials are stored in environment variables (`.env.local`)
- No credentials are sent to any external servers
- All communication is direct between your browser and Supabase
- The `.env.local` file should be added to `.gitignore` for security

## Customization

### Adding New Tables

To add support for new tables, update the `AVAILABLE_TABLES` array in `src/components/TableSelector.tsx`:

```typescript
const AVAILABLE_TABLES = [
  'Boosts',
  'YourNewTable', // Add your new table here
  // ... other tables
]
```

### Adding More Features

- **Filtering**: Add filter controls to the table
- **Pagination**: Implement pagination for large datasets
- **Export**: Add CSV/JSON export functionality
- **Search**: Add search functionality across table data
- **Column Sorting**: Add click-to-sort functionality

## Troubleshooting

### Common Issues

1. **"Error: relation does not exist"**: Check that your table name is correct and exists in your database
2. **"Error: permission denied"**: Check your RLS policies for the specific table
3. **No data showing**: Verify your table has data and is accessible
4. **Environment variables not working**: Make sure `.env.local` is in the project root
5. **Table not in dropdown**: Add the table name to the `AVAILABLE_TABLES` array

### Debug Mode

Open your browser's developer console to see real-time change logs and error messages.

## Development

### Project Structure

```
src/
├── app/
│   └── page.tsx          # Main application page
├── components/
│   ├── TableSelector.tsx # Table selection dropdown
│   └── GenericTable.tsx  # Generic table display component
├── lib/
│   └── supabase.ts       # Supabase client configuration
└── types/
    └── story.ts          # Database type definitions
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## License

This project is open source and available under the MIT License.
