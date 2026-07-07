import { NextResponse } from 'next/server';
import { getDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

// GET - Fetch all contact submissions or single submission
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    const db = await getDatabase();
    const contactCollection = db.collection('contact_submissions');

    if (id) {
      // Fetch single submission
      const submission = await contactCollection.findOne({
        _id: new ObjectId(id),
      });

      if (!submission) {
        return NextResponse.json(
          { success: false, error: 'Submission not found' },
          { status: 404 }
        );
      }

      return NextResponse.json({ success: true, data: submission });
    }

    // Fetch all submissions with optional filtering
    const status = searchParams.get('status');
    const search = searchParams.get('search');
    const sortBy = searchParams.get('sortBy');
    const sortOrder = searchParams.get('sortOrder') || 'asc';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const skip = (page - 1) * limit;

    const filter = {};
    if (status) filter.status = status;

    // Add search filter if search term is provided
    if (search) {
      const searchRegex = new RegExp(search, 'i');
      filter.$or = [
        { name: searchRegex },
        { email: searchRegex },
        { phone: searchRegex },
        { company: searchRegex },
        { service: searchRegex },
        { message: searchRegex },
      ];
    }

    // Build sort object
    let sortObj = { submitted_at: -1 }; // Default sort
    if (sortBy) {
      sortObj = { [sortBy]: sortOrder === 'desc' ? -1 : 1 };
    }

    const submissions = await contactCollection
      .find(filter)
      .sort(sortObj)
      .skip(skip)
      .limit(limit)
      .toArray();

    const total = await contactCollection.countDocuments(filter);

    return NextResponse.json({
      success: true,
      data: submissions,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('GET contact submissions error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// PUT - Update contact submission (mark as read, replied, etc.)
export async function PUT(request) {
  try {
    const body = await request.json();
    const { id, ...updateData } = body;

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Submission ID is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const contactCollection = db.collection('contact_submissions');

    // If marking as read and read_at is not set, set it now
    if (updateData.status === 'read' && !updateData.read_at) {
      updateData.read_at = new Date();
    }

    // If marking as replied and replied_at is not set, set it now
    if (updateData.status === 'replied' && !updateData.replied_at) {
      updateData.replied_at = new Date();
    }

    const result = await contactCollection.findOneAndUpdate(
      { _id: new ObjectId(id) },
      { $set: updateData },
      { returnDocument: 'after' }
    );

    if (!result) {
      return NextResponse.json(
        { success: false, error: 'Submission not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: result,
      message: 'Submission updated successfully',
    });
  } catch (error) {
    console.error('PUT contact submissions error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

// DELETE - Delete contact submission
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { success: false, error: 'Submission ID is required' },
        { status: 400 }
      );
    }

    const db = await getDatabase();
    const contactCollection = db.collection('contact_submissions');

    const result = await contactCollection.deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return NextResponse.json(
        { success: false, error: 'Submission not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Submission deleted successfully',
    });
  } catch (error) {
    console.error('DELETE contact submissions error:', error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
