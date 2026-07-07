import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';

// This endpoint should be called by a cron job daily
// You can use:
// 1. Vercel Cron Jobs (if deployed on Vercel)
// 2. External services like cron-job.org
// 3. GitHub Actions scheduled workflows

export async function GET(request) {
  try {
    // CRON_SECRET is required — set it in your environment variables
    const cronSecret = process.env.CRON_SECRET;
    const authHeader = request.headers.get('authorization');

    if (!cronSecret || authHeader !== `Bearer ${cronSecret}`) {
      return NextResponse.json(
        { success: false, error: 'Unauthorized' },
        { status: 401 }
      );
    }

    const db = await getDatabase();
    const shipmentsCollection = db.collection('shipments');

    // Calculate the date 5 days ago
    const fiveDaysAgo = new Date();
    fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);

    // Delete shipments that are DELIVERED for more than 5 days
    const result = await shipmentsCollection.deleteMany({
      current_status: 'DELIVERED',
      delivered_at: { $exists: true, $lte: fiveDaysAgo },
    });

    console.log(
      `[Cron Cleanup] Deleted ${result.deletedCount} delivered shipments older than 5 days`
    );

    return NextResponse.json({
      success: true,
      message: `Cleaned up ${result.deletedCount} delivered shipment(s)`,
      deletedCount: result.deletedCount,
      cleanupDate: fiveDaysAgo.toISOString(),
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('[Cron Cleanup] Error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
