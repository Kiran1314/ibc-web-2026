'use client';
import { useEffect, useState, use } from 'react';
import BlogForm from '../../components/BlogForm';
import { CircularProgress, Box } from '@mui/material';

export default function EditBlogPage({ params }) {
  const resolvedParams = use(params);
  const [blogData, setBlogData] = useState(null);

  useEffect(() => {
    fetch(`/api/blogs/${resolvedParams.id}`)
      .then((res) => res.json())
      .then((data) => setBlogData(data));
  }, [resolvedParams.id]);

  if (!blogData) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;

  return <BlogForm initialData={blogData} isEditing={true} />;
}