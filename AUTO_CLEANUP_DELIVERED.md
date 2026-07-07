# Automatic Cleanup of Delivered Shipments

This system automatically deletes shipments that have been in DELIVERED status for more than 5 days.

## How It Works

### 1. Tracking Delivery Time
When a shipment's status is changed to `DELIVERED`, the system automatically records the timestamp in the `delivered_at` field. This happens in the shipment update API endpoint.

### 2. Automatic Cleanup
A cron job runs daily at 2:00 AM (UTC) to clean up old delivered shipments. It deletes any shipment where:
- `current_status` is `DELIVERED`
- `delivered_at` timestamp exists
- `delivered_at` is older than 5 days

## API Endpoints

### 1. Cron Endpoint (Automated)
**URL:** `/api/cron/cleanup-delivered`
**Method:** `GET`
**Purpose:** Automatically called by Vercel Cron or external scheduler

**Authentication:**
- Optional: Set `CRON_SECRET` environment variable
- Include `Authorization: Bearer YOUR_SECRET` header

**Response:**
```json
{
  "success": true,
  "message": "Cleaned up 5 delivered shipment(s)",
  "deletedCount": 5,
  "cleanupDate": "2025-11-01T00:00:00.000Z",
  "timestamp": "2025-11-06T02:00:00.000Z"
}
```

### 2. Manual Cleanup (Admin)
**URL:** `/api/admin/shipments/cleanup`
**Method:** `POST`
**Purpose:** Manually trigger cleanup from admin dashboard

**Response:**
```json
{
  "success": true,
  "message": "Cleaned up 3 delivered shipment(s)",
  "deletedCount": 3,
  "cleanupDate": "2025-11-01T00:00:00.000Z"
}
```

### 3. Preview Cleanup
**URL:** `/api/admin/shipments/cleanup`
**Method:** `GET`
**Purpose:** Preview which shipments will be deleted without actually deleting them

**Response:**
```json
{
  "success": true,
  "count": 3,
  "shipments": [
    {
      "tracking_number": "SHIP001",
      "delivered_at": "2025-10-28T10:30:00.000Z",
      "days_since_delivery": 9
    }
  ],
  "cleanupThreshold": "2025-11-01T00:00:00.000Z"
}
```

## Deployment Options

### Option 1: Vercel Cron Jobs (Recommended for Vercel)
The `vercel.json` file is already configured to run the cleanup daily at 2:00 AM UTC.

**Setup:**
1. Deploy to Vercel
2. Cron jobs automatically activate on Pro plans
3. (Optional) Set `CRON_SECRET` environment variable in Vercel dashboard

**Vercel Configuration:**
```json
{
  "crons": [
    {
      "path": "/api/cron/cleanup-delivered",
      "schedule": "0 2 * * *"
    }
  ]
}
```

### Option 2: External Cron Service (Any Hosting)
Use services like cron-job.org, EasyCron, or UptimeRobot.

**Setup:**
1. Create a cron job to call: `https://yourdomain.com/api/cron/cleanup-delivered`
2. Set schedule: Daily at 2:00 AM
3. (Optional) Add `Authorization: Bearer YOUR_SECRET` header
4. Set `CRON_SECRET` environment variable on your server

### Option 3: GitHub Actions (Any Hosting)
Create `.github/workflows/cleanup-delivered.yml`:

```yaml
name: Cleanup Delivered Shipments

on:
  schedule:
    - cron: '0 2 * * *'  # Daily at 2:00 AM UTC
  workflow_dispatch:  # Allow manual trigger

jobs:
  cleanup:
    runs-on: ubuntu-latest
    steps:
      - name: Trigger Cleanup
        run: |
          curl -X GET "https://yourdomain.com/api/cron/cleanup-delivered" \
            -H "Authorization: Bearer ${{ secrets.CRON_SECRET }}"
```

### Option 4: Server-side Cron (Linux/Unix)
Add to crontab:
```bash
0 2 * * * curl -X GET "https://yourdomain.com/api/cron/cleanup-delivered" -H "Authorization: Bearer YOUR_SECRET"
```

## Environment Variables

Add to `.env.local` or deployment environment:

```bash
# Optional: Secret token for cron endpoint authentication
CRON_SECRET=your_random_secret_token_here
```

## Testing

### Test the timestamp recording:
1. Go to admin dashboard
2. Update a shipment status to DELIVERED
3. Check database - `delivered_at` field should be set

### Test manual cleanup:
```bash
# Preview what will be deleted
curl -X GET "http://localhost:3000/api/admin/shipments/cleanup"

# Manually trigger cleanup
curl -X POST "http://localhost:3000/api/admin/shipments/cleanup"
```

### Test cron endpoint:
```bash
# Without authentication
curl -X GET "http://localhost:3000/api/cron/cleanup-delivered"

# With authentication
curl -X GET "http://localhost:3000/api/cron/cleanup-delivered" \
  -H "Authorization: Bearer your_secret_token"
```

## Monitoring

Check logs for cleanup execution:
- Vercel: Check Function Logs in dashboard
- Other platforms: Check server logs for `[Cron Cleanup]` entries

## Customization

To change the cleanup period (default: 5 days):

Edit in both files:
- `/app/api/admin/shipments/cleanup/route.js`
- `/app/api/cron/cleanup-delivered/route.js`

Change this line:
```javascript
fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5); // Change 5 to desired days
```

## Security Notes

1. **Cron Secret:** Always set `CRON_SECRET` in production to prevent unauthorized cleanup calls
2. **Admin Access:** Manual cleanup endpoint should be protected by admin authentication
3. **Backup:** Consider backing up shipment data before implementing auto-cleanup
4. **Logging:** Monitor cleanup logs to ensure expected behavior

## Database Fields

New field added to shipments collection:
- `delivered_at` (Date): Timestamp when status changed to DELIVERED
- Only set when status changes from non-DELIVERED to DELIVERED
- Immutable once set (won't change on subsequent updates)
