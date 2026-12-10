"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Container,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  OutlinedInput,
  Button,
  IconButton,
  Typography,
  Box,
  InputAdornment,
  CircularProgress,
  Tooltip,
  Fade
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

export default function ManageBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search and Pagination States
  const [searchTerm, setSearchTerm] = useState('');
  const [page, setPage] = useState(0); 
  const [rowsPerPage, setRowsPerPage] = useState(5);

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const res = await fetch('/api/blogs');
      const data = await res.json();
      setBlogs(data);
    } catch (error) {
      console.error("Failed to fetch blogs:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Are you sure you want to delete this blog?")) return;
    
    try {
      await fetch(`/api/blogs/${id}`, { method: 'DELETE' });
      fetchBlogs(); 
    } catch (error) {
      console.error("Failed to delete:", error);
    }
  };

  // --- Filtering & Pagination Logic ---
  const filteredBlogs = blogs.filter((blog) =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const paginatedBlogs = filteredBlogs.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  useEffect(() => {
    setPage(0);
  }, [searchTerm]);

  return (
    <Container maxWidth="lg" sx={{ py: 6, mt: 10 }}>
      <Fade in timeout={700}>
        <Paper 
          elevation={4} 
          sx={{ 
            p: { xs: 3, md: 5 }, 
            borderRadius: 2, 
            backgroundColor: '#121212', 
            color: '#fff', 
            border: '1px solid rgba(255, 255, 255, 0.12)' 
          }}
        >
          {/* Header Section */}
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4, flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
            <Typography variant="h4" component="h1" fontWeight="bold">
              Manage Blogs
            </Typography>
            <Link href="/admin/blogs/create" passHref>
              <Button 
                variant="contained" 
                startIcon={<AddIcon />}
                disableElevation
                sx={{ 
                  textTransform: 'none', 
                  px: 3, 
                  py: 1, 
                  fontWeight: 'bold',
                  backgroundColor: '#2426A8',
                  color: '#f5f4f4',
                  '&:hover': { backgroundColor: '#64b5f6' }
                }}
              >
                Create New Blog
              </Button>
            </Link>
          </Box>

          {/* Search Bar (Using OutlinedInput avoids the TextField InputProps error) */}
          <Box sx={{ mb: 2 }}>
            <OutlinedInput
              fullWidth
              placeholder="Search blogs by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              startAdornment={
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'rgba(255,255,255,0.7)' }} />
                </InputAdornment>
              }
              sx={{ 
                color: '#fff', 
                backgroundColor: '#1e1e1e',
                '& .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.2)' },
                '&:hover .MuiOutlinedInput-notchedOutline': { borderColor: 'rgba(255,255,255,0.5)' },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': { borderColor: '#2426A8' }
              }}
            />
          </Box>

          {/* Data Table */}
          <TableContainer 
            component={Paper} 
            elevation={0} 
            sx={{ 
              backgroundColor: '#07080a', 
              mt: '10px', 
              borderRadius: 2, 
              border: '1px solid rgba(255, 255, 255, 0.12)',
              overflow: 'hidden' 
            }}
          >
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 'bold', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>Blog Title</TableCell>
                  <TableCell sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 'bold', borderBottom: '1px solid rgba(255,255,255,0.12)' }} width="20%">Date Created</TableCell>
                  <TableCell sx={{ color: 'rgba(255,255,255,0.7)', fontWeight: 'bold', borderBottom: '1px solid rgba(255,255,255,0.12)' }} width="15%" align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              
              <TableBody>
                {loading ? (
                  <TableRow>
                    <TableCell colSpan={3} align="center" sx={{ py: 6, borderBottom: 'none' }}>
                      <CircularProgress size={30} sx={{ color: '#2426A8' }} />
                    </TableCell>
                  </TableRow>
                ) : paginatedBlogs.length > 0 ? (
                  paginatedBlogs.map((blog) => (
                    <TableRow key={blog._id} hover sx={{ '&:hover': { backgroundColor: 'rgba(255,255,255,0.05) !important' } }}>
                      <TableCell sx={{ color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.12)', fontWeight: 500 }}>{blog.title}</TableCell>
                      <TableCell sx={{ color: '#fff', borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                        {new Date(blog.createdAt).toLocaleDateString(undefined, {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric'
                        })}
                      </TableCell>
                      <TableCell align="right" sx={{ borderBottom: '1px solid rgba(255,255,255,0.12)' }}>
                        <Link href={`/admin/blogs/edit/${blog._id}`} passHref>
                          <Tooltip title="Edit">
                            <IconButton sx={{ color: '#2426A8' }} size="small">
                              <EditIcon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        </Link>
                        <Tooltip title="Delete">
                          <IconButton 
                            sx={{ color: '#f44336', ml: 1 }}
                            size="small" 
                            onClick={() => handleDelete(blog._id)}
                          >
                            <DeleteIcon fontSize="small" />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={3} align="center" sx={{ py: 6, color: 'rgba(255,255,255,0.7)', borderBottom: 'none' }}>
                      No blogs match your search.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>

            {/* Pagination Controls */}
            <TablePagination
              rowsPerPageOptions={[5, 10, 25]}
              component="div"
              count={filteredBlogs.length}
              rowsPerPage={rowsPerPage}
              page={page}
              onPageChange={handleChangePage}
              onRowsPerPageChange={handleChangeRowsPerPage}
              sx={{ 
                color: '#fff', 
                borderTop: '1px solid rgba(255, 255, 255, 0.12)',
                '& .MuiTablePagination-selectIcon': { color: '#fff' },
                '& .MuiIconButton-root.Mui-disabled': { color: 'rgba(255,255,255,0.3)' },
                '& .MuiIconButton-root': { color: '#fff' }
              }}
            />
          </TableContainer>
        </Paper>
      </Fade>
    </Container>
  );
}