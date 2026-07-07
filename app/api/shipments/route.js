import { NextResponse } from 'next/server';

// Mock data - Replace with actual database queries
const mockShipments = [
  {
    id: 'SHIP001',
    origin: 'Shanghai, China',
    destination: 'Jakarta, Indonesia',
    status: 'In Transit',
    method: 'Sea Freight',
    estimatedArrival: '2025-11-05',
    weight: '2500 kg',
  },
  {
    id: 'SHIP002',
    origin: 'Tokyo, Japan',
    destination: 'Surabaya, Indonesia',
    status: 'Delivered',
    method: 'Air Freight',
    estimatedArrival: '2025-10-28',
    weight: '850 kg',
  },
  {
    id: 'SHIP003',
    origin: 'Seoul, South Korea',
    destination: 'Bandung, Indonesia',
    status: 'Processing',
    method: 'Sea Freight',
    estimatedArrival: '2025-11-10',
    weight: '3200 kg',
  },
  {
    id: 'SHIP004',
    origin: 'Singapore',
    destination: 'Jakarta, Indonesia',
    status: 'In Transit',
    method: 'Air Freight',
    estimatedArrival: '2025-10-30',
    weight: '450 kg',
  },
  {
    id: 'SHIP005',
    origin: 'Hong Kong',
    destination: 'Medan, Indonesia',
    status: 'Customs Clearance',
    method: 'Sea Freight',
    estimatedArrival: '2025-11-02',
    weight: '1800 kg',
  },
  {
    id: 'SHIP006',
    origin: 'Guangzhou, China',
    destination: 'Semarang, Indonesia',
    status: 'In Transit',
    method: 'Sea Freight',
    estimatedArrival: '2025-11-08',
    weight: '4100 kg',
  },
  {
    id: 'SHIP007',
    origin: 'Bangkok, Thailand',
    destination: 'Jakarta, Indonesia',
    status: 'Processing',
    method: 'Air Freight',
    estimatedArrival: '2025-10-31',
    weight: '650 kg',
  },
];

// GET /api/shipments
export async function GET(request) {
  try {
    // Simulate database query delay
    await new Promise((resolve) => setTimeout(resolve, 500));

    // You can add query parameters for filtering, sorting, pagination
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');
    const method = searchParams.get('method');

    let filteredShipments = mockShipments;

    // Filter by status if provided
    if (status) {
      filteredShipments = filteredShipments.filter(
        (shipment) => shipment.status.toLowerCase() === status.toLowerCase()
      );
    }

    // Filter by method if provided
    if (method) {
      filteredShipments = filteredShipments.filter(
        (shipment) => shipment.method.toLowerCase() === method.toLowerCase()
      );
    }

    return NextResponse.json({
      success: true,
      data: filteredShipments,
      count: filteredShipments.length,
    });
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch shipments',
        message: error.message,
      },
      { status: 500 }
    );
  }
}

// POST /api/shipments - Create new shipment
export async function POST(request) {
  try {
    const body = await request.json();

    // Validate required fields
    const requiredFields = [
      'origin',
      'destination',
      'method',
      'weight',
      'estimatedArrival',
    ];
    const missingFields = requiredFields.filter((field) => !body[field]);

    if (missingFields.length > 0) {
      return NextResponse.json(
        {
          success: false,
          error: 'Missing required fields',
          missingFields,
        },
        { status: 400 }
      );
    }

    // Generate shipment ID
    const newShipment = {
      id: `SHIP${String(mockShipments.length + 1).padStart(3, '0')}`,
      ...body,
      status: 'Processing',
    };

    // In a real application, save to database here
    mockShipments.push(newShipment);

    return NextResponse.json(
      {
        success: true,
        data: newShipment,
        message: 'Shipment created successfully',
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to create shipment',
        message: error.message,
      },
      { status: 500 }
    );
  }
}
