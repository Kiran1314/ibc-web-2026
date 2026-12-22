'use client';
import { useEffect, useState, use } from 'react';
import BlogForm from '../../components/BlogForm';
import { Alert, CircularProgress, Box, Container } from '@mui/material';

export default function EditBlogPage({ params }) {
  const resolvedParams = use(params);
  const [blogData, setBlogData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setBlogData(null);
    setError('');
    setLoading(true);

    async function fetchBlog() {
      try {
        const response = await fetch(`/api/blogs/${resolvedParams.id}`, { cache: 'no-store' });
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || 'Failed to load blog post.');
        }
        if (!data || typeof data !== 'object' || Array.isArray(data) || !data._id) {
          throw new Error('The blog post response was invalid.');
        }

        if (active) setBlogData(data);
      } catch (fetchError) {
        if (active) {
          setError(fetchError instanceof Error ? fetchError.message : 'Failed to load blog post.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchBlog();
    return () => {
      active = false;
    };
  }, [resolvedParams.id]);

  if (loading) return <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}><CircularProgress /></Box>;
  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 6, mt: 10 }}>
        <Alert severity="error">{error}</Alert>
      </Container>
    );
  }
  if (!blogData) return null;

  return <BlogForm key={blogData._id} initialData={blogData} isEditing={true} />;
}