import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { verifyAdminRequest } from '@/lib/auth';

// POST - Cleanup delivered shipments older than 5 days (admin only)
export async function POST(request) {
  try {
    const payload = await verifyAdminRequest(request);
    if (!payload) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const shipmentsCollection = db.collection('shipments');

    // Calculate the date 5 days ago
    const fiveDaysAgo = new Date();
    fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);

    // Find and delete shipments that:
    // 1. Have status DELIVERED
    // 2. Have delivered_at timestamp set
    // 3. delivered_at is older than 5 days
    const result = await shipmentsCollection.deleteMany({
      current_status: 'DELIVERED',
      delivered_at: { $exists: true, $lte: fiveDaysAgo },
    });

    return NextResponse.json({
      success: true,
      message: `Cleaned up ${result.deletedCount} delivered shipment(s)`,
      deletedCount: result.deletedCount,
      cleanupDate: fiveDaysAgo.toISOString(),
    });
  } catch (error) {
    console.error('Cleanup shipments error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// GET - Preview shipments that would be deleted (admin only)
export async function GET(request) {
  try {
    const payload = await verifyAdminRequest(request);
    if (!payload) {
      return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 });
    }

    const db = await getDatabase();
    const shipmentsCollection = db.collection('shipments');

    // Calculate the date 5 days ago
    const fiveDaysAgo = new Date();
    fiveDaysAgo.setDate(fiveDaysAgo.getDate() - 5);

    // Find shipments that would be deleted
    const shipments = await shipmentsCollection
      .find({
        current_status: 'DELIVERED',
        delivered_at: { $exists: true, $lte: fiveDaysAgo },
      })
      .sort({ delivered_at: 1 })
      .toArray();

    return NextResponse.json({
      success: true,
      count: shipments.length,
      shipments: shipments.map((s) => ({
        tracking_number: s.tracking_number,
        delivered_at: s.delivered_at,
        days_since_delivery: Math.floor(
          (new Date() - new Date(s.delivered_at)) / (1000 * 60 * 60 * 24)
        ),
      })),
      cleanupThreshold: fiveDaysAgo.toISOString(),
    });
  } catch (error) {
    console.error('Preview cleanup error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
