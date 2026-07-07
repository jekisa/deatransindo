# TanStack Table & Query Implementation Guide

This document explains the TanStack Table and TanStack Query implementation in your Deatransindo project.

## 📦 Packages Installed

- `@tanstack/react-table` - Headless table library for React
- `@tanstack/react-query` - Powerful data fetching and state management

## 🏗️ Project Structure

```
app/
├── layout.js                    # Root layout with QueryClientProvider
├── tracking/
│   ├── page.js                  # Demo tracking page
│   └── tracking.module.css      # Tracking page styles
└── api/
    └── shipments/
        └── route.js             # API endpoint for shipments

components/
├── Providers.js                 # TanStack Query provider wrapper
├── ShipmentTable.js             # Table component with TanStack Table
└── ShipmentTable.module.css     # Table styles
```

## 🚀 Features Implemented

### TanStack Query Features
- ✅ Data fetching with caching
- ✅ Automatic refetching
- ✅ Loading and error states
- ✅ Query invalidation
- ✅ Stale time configuration

### TanStack Table Features
- ✅ Sorting (click column headers)
- ✅ Global filtering/searching
- ✅ Pagination
- ✅ Custom cell rendering
- ✅ Responsive design
- ✅ Custom styling with CSS modules

## 📖 Usage Examples

### 1. Basic Query Usage

```javascript
import { useQuery } from '@tanstack/react-query';

const { data, isLoading, isError, error } = useQuery({
  queryKey: ['shipments'],
  queryFn: fetchShipments,
});
```

### 2. Query with Parameters

```javascript
const { data } = useQuery({
  queryKey: ['shipments', status, method],
  queryFn: () => fetchShipments({ status, method }),
  staleTime: 60 * 1000, // 1 minute
});
```

### 3. Mutation (Create/Update/Delete)

```javascript
import { useMutation, useQueryClient } from '@tanstack/react-query';

const queryClient = useQueryClient();

const mutation = useMutation({
  mutationFn: createShipment,
  onSuccess: () => {
    // Invalidate and refetch
    queryClient.invalidateQueries({ queryKey: ['shipments'] });
  },
});

// Usage
mutation.mutate(newShipmentData);
```

### 4. TanStack Table Setup

```javascript
const table = useReactTable({
  data: data ?? [],
  columns,
  state: {
    sorting,
    globalFilter: filtering,
  },
  onSortingChange: setSorting,
  onGlobalFilterChange: setFiltering,
  getCoreRowModel: getCoreRowModel(),
  getPaginationRowModel: getPaginationRowModel(),
  getSortedRowModel: getSortedRowModel(),
  getFilteredRowModel: getFilteredRowModel(),
});
```

### 5. Rendering Table

```javascript
<table>
  <thead>
    {table.getHeaderGroups().map((headerGroup) => (
      <tr key={headerGroup.id}>
        {headerGroup.headers.map((header) => (
          <th key={header.id}>
            {flexRender(
              header.column.columnDef.header,
              header.getContext()
            )}
          </th>
        ))}
      </tr>
    ))}
  </thead>
  <tbody>
    {table.getRowModel().rows.map((row) => (
      <tr key={row.id}>
        {row.getVisibleCells().map((cell) => (
          <td key={cell.id}>
            {flexRender(
              cell.column.columnDef.cell,
              cell.getContext()
            )}
          </td>
        ))}
      </tr>
    ))}
  </tbody>
</table>
```

## 🔌 API Integration

### Example API Endpoint (`/api/shipments`)

```javascript
// GET /api/shipments
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');

  // Your database query here
  const shipments = await db.shipments.find({ status });

  return NextResponse.json({
    success: true,
    data: shipments,
  });
}

// POST /api/shipments
export async function POST(request) {
  const body = await request.json();
  const newShipment = await db.shipments.create(body);

  return NextResponse.json({
    success: true,
    data: newShipment,
  }, { status: 201 });
}
```

### Fetch Function Example

```javascript
const fetchShipments = async ({ status, method } = {}) => {
  const params = new URLSearchParams();
  if (status) params.append('status', status);
  if (method) params.append('method', method);

  const response = await fetch(`/api/shipments?${params}`);

  if (!response.ok) {
    throw new Error('Failed to fetch shipments');
  }

  const result = await response.json();
  return result.data;
};
```

## 🎨 Customization

### Adding New Columns

```javascript
const columns = [
  {
    accessorKey: 'id',
    header: 'ID',
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: (info) => (
      <span className={getStatusClass(info.getValue())}>
        {info.getValue()}
      </span>
    ),
  },
  // Add more columns...
];
```

### Custom Styling

Edit `ShipmentTable.module.css` to customize:
- Table colors
- Badge styles
- Status indicators
- Hover effects
- Pagination buttons

### Filtering Options

```javascript
// Add column-specific filtering
const columns = [
  {
    accessorKey: 'status',
    header: 'Status',
    filterFn: 'equals', // 'includes', 'startsWith', etc.
  },
];
```

## 🧪 Testing the Implementation

1. **Navigate to tracking page:**
   ```
   http://localhost:3000/tracking
   ```

2. **Test features:**
   - Click column headers to sort
   - Use search box to filter
   - Navigate through pages
   - Check responsive design on mobile

3. **Test API directly:**
   ```
   GET http://localhost:3000/api/shipments
   GET http://localhost:3000/api/shipments?status=In%20Transit
   GET http://localhost:3000/api/shipments?method=Air%20Freight
   ```

## 📚 Additional Resources

- [TanStack Query Docs](https://tanstack.com/query/latest/docs/react/overview)
- [TanStack Table Docs](https://tanstack.com/table/latest/docs/introduction)
- [Next.js API Routes](https://nextjs.org/docs/app/building-your-application/routing/route-handlers)

## 🔄 Next Steps

1. **Connect to Real Database:**
   - Replace mock data in `/api/shipments/route.js`
   - Use MongoDB, MySQL, or your preferred database

2. **Add More Features:**
   - Column visibility toggle
   - Export to CSV/Excel
   - Advanced filtering UI
   - Row selection
   - Inline editing

3. **Optimize Performance:**
   - Add virtual scrolling for large datasets
   - Implement server-side pagination
   - Add data caching strategies

4. **Add Mutations:**
   - Create shipment form
   - Update shipment status
   - Delete shipments
   - Bulk operations

## 💡 Tips

- Use `queryKey` arrays to organize cache
- Leverage `staleTime` to reduce unnecessary refetches
- Use `refetchInterval` for real-time updates
- Implement optimistic updates for better UX
- Add error boundaries for robust error handling
