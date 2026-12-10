import mongoose from 'mongoose';

const BlogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  content: { type: String, required: true },
  image: { type: String, required: true },  
  tag: { type: String, default: 'Blog' },  
  metaDescription: { type: String, required: true },
  metaKeywords: { type: String, required: true },
  ogTitle: { type: String, required: true },
  ogDescription: { type: String, required: true },
  ogType: { type: String, default: 'website' },
  ogSiteName: { type: String, default: 'IBC Studio' },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.models.Blog || mongoose.model('Blog', BlogSchema);