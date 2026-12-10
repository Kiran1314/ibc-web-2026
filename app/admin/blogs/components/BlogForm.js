'use client';

import React, { useState, useEffect } from 'react';
import { Container, TextField, Button, Typography, Box, Fade, Paper, Alert, Snackbar } from '@mui/material';
import slugify from 'slugify';
import { useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import 'react-quill-new/dist/quill.snow.css';

const ReactQuill = dynamic(() => import('react-quill-new'), { ssr: false });

export default function BlogForm({ initialData = null, isEditing = false }) {
  const router = useRouter();
  const [formData, setFormData] = useState({
    title: '', slug: '', image: '', tag: '', content: '',
    metaDescription: '', metaKeywords: '', ogTitle: '', ogDescription: ''
  });
  const [status, setStatus] = useState({ open: false, error: false, message: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (initialData) setFormData(initialData);
  }, [initialData]);

  const handleTitleChange = (e) => {
    const title = e.target.value;
    setFormData((prev) => ({
      ...prev, title,
      slug: slugify(title, { lower: true, strict: true }),
      ogTitle: title,
    }));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const url = isEditing ? `/api/blogs/${initialData._id}` : '/api/blogs';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save blog post.');

      setStatus({ open: true, error: false, message: `Blog post ${isEditing ? 'updated' : 'published'} successfully!` });
      setTimeout(() => router.push('/admin/blogs'), 1500);
    } catch (err) {
      setStatus({ open: true, error: true, message: err.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: 6 , mt: 10}}>
      {/* 
        Injecting custom styles into the Admin Editor so the WYSIWYG experience 
        exactly matches the public frontend design requirements.
      */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Work+Sans:wght@400;600;700&display=swap');
        
        /* Mimic the article-content wrapper constraints inside the editor */
        .ql-editor {
          font-family: 'Work Sans', sans-serif !important;
          font-style: normal !important;
          font-weight: 400 !important;
          width: 100% !important;
          max-width: 760px !important;
          margin: 0 auto !important;
        }
        
        /* Exact P tag requirements with justified text and darker words for editor readability */
        .ql-editor p {
          text-align: justify !important;
          word-break: normal !important;
          overflow-wrap: break-word !important;
          font-size: 17px !important;
          line-height: 1.8 !important;
          color: #1a1a1a !important; /* Darker words in the editor */
          margin-bottom: 24px;
        }
        
        /* Force empty editor lines to retain height */
        .ql-editor p:has(br):empty,
        .ql-editor p:empty {
          min-height: 1.8em;
          margin-bottom: 24px;
        }

        /* Exact article-callout requirements mapped to the Quote tool */
        .ql-editor blockquote {
          width: 100% !important;
          margin: 38px 0 !important;
          border-left: 3px solid var(--sage, #6c8a7b) !important;
          padding-left: 20px !important;
          font-style: italic !important;
          font-size: 18px !important;
          color: #1a1a1a !important; /* Darker words in the editor */
        }
      `}</style>

      <Fade in timeout={700}>
        <Paper elevation={4} sx={{ p: { xs: 3, md: 5, mt:40 }, borderRadius: 2, backgroundColor: '#121212', color: '#fff', border: '1px solid rgba(255, 255, 255, 0.12)' }}>
          <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
            {isEditing ? 'Edit Blog Post' : 'Create New Blog Post'}
          </Typography>

          <Box component="form" onSubmit={handleSubmit} sx={{ display: 'flex', flexDirection: 'column', gap: 2.5, '& .MuiInputBase-root': { color: '#fff', backgroundColor: '#1e1e1e' }, '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.7)' }, '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.2)' } }}>
            <TextField label="Blog Title" name="title" value={formData.title} onChange={handleTitleChange} required fullWidth />
            <TextField label="URL Slug" name="slug" value={formData.slug} onChange={handleChange} required fullWidth />
            
            <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
              <TextField label="Thumbnail Image URL" name="image" value={formData.image} onChange={handleChange} required fullWidth />
              <TextField label="Tag / Category" name="tag" value={formData.tag} onChange={handleChange} required fullWidth />
            </Box>

            <Box sx={{ mb: 4, mt: 2, backgroundColor: '#fcfcfc', borderRadius: 1, overflow: 'hidden' }}>
              {/* Added light background to contrast with the dark text specified for the editor */}
              <ReactQuill 
                theme="snow" 
                value={formData.content} 
                onChange={(content) => setFormData({ ...formData, content })} 
                modules={{
                  toolbar: [
                    [{ 'header': [2, 3, false] }],
                    ['bold', 'italic', 'underline', 'strike', 'blockquote'],
                    [{ 'align': [] }], // Enables left, center, right, and justify tools
                    [{ 'list': 'ordered'}, { 'list': 'bullet' }],
                    [{ 'indent': '-1'}, { 'indent': '+1' }],
                    ['link', 'image', 'video'],
                    ['clean']
                  ],
                }}
                style={{ height: '500px', paddingBottom: '42px', color: '#000' }}
              />
            </Box>

            <Typography variant="h6" sx={{ mt: 2, color: '#3033db' }}>SEO & OpenGraph</Typography>
            <TextField label="Meta Description" name="metaDescription" value={formData.metaDescription} onChange={handleChange} multiline rows={2} required fullWidth />
            <TextField label="Meta Keywords" name="metaKeywords" value={formData.metaKeywords} onChange={handleChange} required fullWidth />
            <TextField label="OG Title" name="ogTitle" value={formData.ogTitle} onChange={handleChange} required fullWidth />
            <TextField label="OG Description" name="ogDescription" value={formData.ogDescription} onChange={handleChange} multiline rows={2} required fullWidth />

            <Button type="submit" variant="contained" size="large" disabled={loading} sx={{ mt: 2, py: 1.4, fontWeight: 'bold', color: '#f5f4f4', backgroundColor: '#2426A8', '&:hover': { backgroundColor: '#3638e4' } }}>
              {loading ? 'Saving...' : (isEditing ? 'Update Blog' : 'Publish Blog')}
            </Button>
          </Box>
        </Paper>
      </Fade>

      <Snackbar open={status.open} autoHideDuration={6000} onClose={() => setStatus({ ...status, open: false })}>
        <Alert severity={status.error ? 'error' : 'success'} sx={{ width: '100%' }}>{status.message}</Alert>
      </Snackbar>
    </Container>
  );
}