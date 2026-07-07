# Admin Dashboard Documentation

## Overview

The Admin Dashboard provides a comprehensive interface for managing shipments and contact form submissions. Built with TanStack Table and TanStack Query for optimal performance and real-time data management.

**🔐 Secured with Authentication**: Username/password login with automatic 30-minute session timeout.

## Features

### 🔒 Authentication & Security
- **Secure Login**: Username/password authentication
- **Session Management**: 30-minute automatic timeout with activity tracking
- **Auto-logout**: Automatic logout after inactivity period
- **Session Timer**: Real-time display of remaining session time
- **Manual Logout**: Logout button in dashboard header
- **Route Protection**: Middleware guards for all admin pages and APIs

**Default Login Credentials:**
- Username: `admin`
- Password: `admin123`
- ⚠️ **IMPORTANT**: Change these in production via environment variables!

### Shipments Management
- **Create**: Add new shipment records with tracking numbers
- **Read**: View all shipments with sorting and filtering
- **Update**: Edit shipment details, status, and locations
- **Delete**: Remove shipment records
- **Search**: Filter shipments by any field
- **Pagination**: Navigate through large datasets efficiently

### Contact Submissions Management
- **View**: Read contact form submissions
- **Update Status**: Mark as read/replied
- **Delete**: Remove submissions
- **Auto-read**: Automatically marks submissions as read when viewed
- **Search**: Filter by name, email, company, etc.

## Database Structure

### Shipments Collection (`shipments`)
```javascript
{
  _id: ObjectId,
  tracking_number: String,
  service_type: String, // 'Sea Freight', 'Air Freight', 'Land Freight'
  customer_phone: String,
  current_status: String, // 'LOADING_ORIGIN', 'DEPARTED_ORIGIN', etc.
  current_location: String,
  departure_status: String, // 'on_time', 'delayed'
  delay_reason: String,
  actual_departure: Date,
  actual_arrival: Date,
  estimated_arrival: Date,
  created_at: Date,
  updated_at: Date
}
```

### Contact Submissions Collection (`contact_submissions`)
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  company: String,
  service: String,
  message: String,
  status: String, // 'unread', 'read', 'replied'
  ip_address: String,
  user_agent: String,
  submitted_at: Date,
  read_at: Date,
  replied_at: Date
}
```

## Setup Instructions

### 1. Environment Variables

Create or update `.env.local` in the project root:

```env
# MongoDB Connection
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/deatrans_db?retryWrites=true&w=majority

# Admin Authentication
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

Replace with your actual MongoDB connection string and **change the default admin credentials** for production!

### 2. Database Name

The system uses the database name: `deatrans_db`

Make sure this database exists in your MongoDB cluster, or the system will create it automatically when you insert the first record.

### 3. Collections

The following collections will be created automatically:
- `shipments`
- `contact_submissions`

## Usage

### Logging In

1. Navigate to: `http://localhost:3000/admin`
2. You will be redirected to the login page: `http://localhost:3000/admin/login`
3. Enter your credentials:
   - **Username**: `admin` (or your custom username)
   - **Password**: `admin123` (or your custom password)
4. Click "Sign In"
5. You will be redirected to the dashboard

### Accessing the Dashboard

After logging in, you can access: `http://localhost:3000/admin`

**Session Information:**
- Your session will remain active for **30 minutes** of inactivity
- Any interaction (clicks, typing, scrolling) resets the timer
- A session timer is displayed in the top-right corner
- You will be automatically logged out after 30 minutes of inactivity
- Click the "Logout" button in the header to manually end your session

### Creating a Shipment

1. Click the "+ Create Shipment" button
2. Fill in required fields:
   - Tracking Number (required)
   - Service Type (required)
   - Current Status (required)
   - Estimated Arrival (required)
3. Optional fields:
   - Customer Phone
   - Current Location
   - Departure Status
   - Delay Reason
   - Actual Arrival
4. Click "Save"

### Editing a Shipment

1. Click "Edit" on any shipment row
2. Modify the fields
3. Click "Save"

### Deleting Records

1. Click "Delete" on any row
2. Confirm the deletion

### Viewing Contact Submissions

1. Switch to "Contact Submissions" tab
2. Click "View" on any submission
3. The status will automatically change to "read"
4. Update status to "replied" when you've responded

### Searching and Filtering

1. Use the search box to filter by any field
2. Click column headers to sort
3. Use pagination to navigate through pages

## API Endpoints

### Shipments API

#### GET `/api/admin/shipments`
- **Query Params**:
  - `page` (optional): Page number
  - `limit` (optional): Items per page
  - `id` (optional): Get single shipment
  - `status` (optional): Filter by status
- **Response**:
```javascript
{
  success: true,
  data: [...],
  pagination: { page, limit, total, totalPages }
}
```

#### POST `/api/admin/shipments`
- **Body**: Shipment object
- **Response**: Created shipment

#### PUT `/api/admin/shipments`
- **Body**: { id, ...updateData }
- **Response**: Updated shipment

#### DELETE `/api/admin/shipments?id=xxx`
- **Response**: { success: true }

### Contact Submissions API

#### GET `/api/admin/contact-submissions`
- Similar to shipments GET

#### PUT `/api/admin/contact-submissions`
- **Body**: { id, status, ... }
- **Auto-sets**: `read_at` when status is 'read', `replied_at` when status is 'replied'

#### DELETE `/api/admin/contact-submissions?id=xxx`

## Tech Stack

- **Next.js 15.5.5** - App Router
- **React 19.1.0** - UI Components
- **TanStack Query** - Data fetching and caching
- **TanStack Table** - Headless table functionality
- **MongoDB** - Database
- **CSS Modules** - Styling

## Features in Detail

### Real-time Updates
- Uses TanStack Query mutations with automatic cache invalidation
- Data refreshes immediately after create/update/delete operations

### Optimistic Updates
- UI updates instantly while waiting for server response
- Provides smooth user experience

### Error Handling
- All API errors are caught and displayed
- User-friendly error messages
- Console logging for debugging

### Responsive Design
- Mobile-friendly table with horizontal scrolling
- Responsive form layouts
- Touch-friendly buttons

### Status Badges
Shipment statuses are color-coded:
- **Loading Origin** - Orange gradient
- **Departed Origin** - Blue gradient
- **In Transit** - Teal gradient
- **Arrived Destination** - Purple gradient
- **Customs Clearance** - Yellow gradient
- **Out for Delivery** - Pink gradient
- **Delivered** - Green gradient

Contact submission statuses:
- **Unread** - Orange (same as Loading Origin)
- **Read** - Purple (same as Arrived)
- **Replied** - Green (same as Delivered)

## Security Considerations

### Important: Add Authentication

The admin dashboard currently has NO authentication. Before deploying to production, you must add authentication:

**Recommended options:**
1. **NextAuth.js** - Full-featured authentication
2. **Simple password protection** - Basic auth
3. **Middleware protection** - Route-level auth

### Example: Simple Middleware Protection

Create `middleware.js` in project root:

```javascript
import { NextResponse } from 'next/server';

export function middleware(request) {
  const authHeader = request.headers.get('authorization');

  if (!authHeader || authHeader !== `Bearer ${process.env.ADMIN_SECRET}`) {
    return new NextResponse('Unauthorized', {
      status: 401,
      headers: {
        'WWW-Authenticate': 'Basic realm="Admin Area"',
      },
    });
  }

  return NextResponse.next();
}

export const config = {
  matcher: '/admin/:path*',
};
```

Add to `.env.local`:
```env
ADMIN_SECRET=your-secure-secret-here
```

## Troubleshooting

### MongoDB Connection Failed
1. Check your `MONGODB_URI` in `.env.local`
2. Verify MongoDB cluster is running
3. Check network connectivity
4. Ensure IP whitelist in MongoDB Atlas includes your IP

### Data Not Showing
1. Check browser console for errors
2. Verify database name is `deatrans_db`
3. Check if collections have data
4. Try refreshing the page

### Modal Not Closing
1. Check for JavaScript errors in console
2. Ensure mutations are completing successfully

### Pagination Not Working
1. Verify API is returning pagination data
2. Check total count in database

## Future Enhancements

Potential features to add:
- [ ] Bulk operations (delete multiple, export)
- [ ] Advanced filtering (date ranges, multiple statuses)
- [ ] Dashboard statistics and charts
- [ ] Email notifications for new contacts
- [ ] Shipment tracking history/timeline
- [ ] CSV/Excel export functionality
- [ ] User roles and permissions
- [ ] Audit log for changes

## Support

For issues or questions:
1. Check the console for error messages
2. Verify MongoDB connection
3. Check API responses in Network tab
4. Review this documentation

## License

This admin dashboard is part of the Deatransindo project.
