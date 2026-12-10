import { NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { connectToDatabase } from '@/lib/mongodb';
import Blog from '@/models/Blog';
import slugify from 'slugify';

export async function GET(request, { params }) {
  const resolvedParams = await params;
  await connectToDatabase();
  const blog = await Blog.findById(resolvedParams.id);
  
  if (!blog) return NextResponse.json({ error: 'Blog not found' }, { status: 404 });
  return NextResponse.json(blog);
}

export async function PUT(request, { params }) {
  const resolvedParams = await params;
  await connectToDatabase();
  const data = await request.json();
  
  // Update slug if title changed, or keep existing
  if (data.title && !data.slug) {
    data.slug = slugify(data.title, { lower: true, strict: true });
  }

  try {
    const updatedBlog = await Blog.findByIdAndUpdate(resolvedParams.id, data, { new: true });
    revalidatePath('/blogs');
    return NextResponse.json(updatedBlog, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

export async function DELETE(request, { params }) {
  const resolvedParams = await params;
  await connectToDatabase();
  try {
    await Blog.findByIdAndDelete(resolvedParams.id);
    revalidatePath('/blogs');
    return NextResponse.json({ message: 'Blog deleted successfully' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}