import { NextRequest, NextResponse } from 'next/server';
import dbConnect from '@/app/lib/db';
import Book from '@/app/lib/models/Book';

export async function GET(request: NextRequest) {
  try {
    await dbConnect();
    const books = await Book.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: books }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Error fetching books' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const body = await request.json();

    const book = await Book.create({
      title: body.title,
      author: body.author,
      description: body.description || '',
    });

    return NextResponse.json({ success: true, data: book }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Error creating book' },
      { status: 400 }
    );
  }
}
