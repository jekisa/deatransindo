import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

// GET - Fetch all shipments or single shipment
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    const db = await getDatabase();
    const shipmentsCollection = db.collection('shipments');

    if (id) {
      // Fetch single shipment
      const shipment = await shipmentsCollection.findOne({
        _id: new ObjectId(id),
      });

      if (!shipment) {
        return NextResponse.json(
          { success: false, error: 'Shipment not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({ success: true, data: shipment });
    }

    // Fetch all shipments with optional filtering
    const status = searchParams.get('status');
    const serviceType = searchParams.get('service_type');
    const search = searchParams.get('search');
    const sortBy = searchParams.get('sortBy');
    const sortOrder = searchParams.get('sortOrder') || 'asc';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const skip = (page - 1) * limit;

    const filter = {};
    if (status) filter.current_status = status;
    if (serviceType) filter.service_type = serviceType;

    // Add search filter — escape user input to prevent ReDoS
    if (search) {
      const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const searchRegex = new RegExp(escaped, 'i');
      filter.$or = [
        { tracking_number: searchRegex },
        { service_type: searchRegex },
        { current_status: searchRegex },
        { customer_phone: searchRegex },
        { current_location: searchRegex },
      ];
    }

    // Build sort object — whitelist allowed fields to prevent NoSQL injection
    const ALLOWED_SORT_FIELDS = [
      'tracking_number', 'service_type', 'current_status',
      'created_at', 'updated_at', 'estimated_arrival', 'delivered_at',
    ];
    let sortObj = { created_at: -1 }; // Default sort
    if (sortBy && ALLOWED_SORT_FIELDS.includes(sortBy)) {
      sortObj = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };
    }

    const shipments = await shipmentsCollection
      .find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .toArray();

    const total = await shipmentsCollection.countDocuments(filter);

    return NextResponse.json({
      success: true,
      data: shipments,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('GET shipments error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// POST - Create new shipment
export async function POST(request) {
  try {
    const body = await request.json();

    // Validate required fields
    const requiredFields = [
      'tracking_number',
      'service_type',
      'current_status',
      'estimated_arrival',
    ];

    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { success: false, error: `Missing required field: ${field}` },
          { status: 400 }
        );
      }
    }

    const db = await getDatabase();
    const shipmentsCollection = db.collection('shipments');

    // Check if tracking number already exists
    const existing = await shipmentsCollection.findOne({
      tracking_number: body.tracking_number,
    });

    if (existing) {
      return NextResponse.json(
        { success: false, error: 'Tracking number already exists' },
        { status: 400 }
      );
    }

    // Create shipment document
    const shipment = {
      ...body,
      created_at: new Date(),
      updated_at: new Date(),
    };

    const result = await shipmentsCollection.insertOne(shipment);

    const createdShipment = await shipmentsCollection.findOne({
      _id: result.insertedId,
    });

    return NextResponse.json(
      {
        success: true,
        data: createdShipment,
        message: 'Shipment created successfully',
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('POST shipments error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// PUT - Update shipment
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Shipment ID is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const shipmentsCollection = db.collection('shipments');

    // Get the current shipment to check status change
    const currentShipment = await shipmentsCollection.findOne({
      _id: new ObjectId(id),
    });

    if (!currentShipment) {
      return NextResponse.json(
        { success: false, error: 'Shipment not found' },
        { status: 404 }
      );
    }

    // Prepare update data
    const updates = {
      ...updateData,
      updated_at: new Date(),
    };

    // If status is changing to DELIVERED and it wasn't DELIVERED before, set delivered_at
    if (
      updateData.current_status === 'DELIVERED' &&
      currentShipment.current_status !== 'DELIVERED'
    ) {
      updates.delivered_at = new Date();
    }

    // Update shipment
    const result = await shipmentsCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updates },
      { returnDocument: 'after' }
    );

    return NextResponse.json({
      success: true,
      data: result,
      message: 'Shipment updated successfully',
    });
  } catch (error) {
    console.error('PUT shipments error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// DELETE - Delete shipment
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Shipment ID is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const shipmentsCollection = db.collection('shipments');

    const result = await shipmentsCollection.deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Shipment not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Shipment deleted successfully',
    });
  } catch (error) {
    console.error('DELETE shipments error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
