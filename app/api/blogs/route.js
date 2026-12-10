import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { connectToDatabase } from '@/lib/mongodb';
import Blog from '@/models/Blog';
import slugify from 'slugify';

export async function GET() {
  await connectToDatabase();
  const blogs = await Blog.find({}).sort({ createdAt: -1 });
  return NextResponse.json(blogs);
}

export async function POST(request) {
  await connectToDatabase();
  const data = await request.json();
  
  // Auto-generate slug if not provided
  const slug = data.slug || slugify(data.title, { lower: true, strict: true });
  
  try {
    const newBlog = await Blog.create({ ...data, slug });
    revalidatePath('/blogs');
    return NextResponse.json(newBlog, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}