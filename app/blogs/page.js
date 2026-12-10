import Image from 'next/image';
import Link from 'next/link';
import PageEffects from '@/components/PageEffects';
import { connectToDatabase } from '@/lib/mongodb';
import Blog from '@/models/Blog';

export const metadata = {
  title: 'Insights & Trends: Pro Tech, AI & Video Media Hub | IBC Studio',
  description: 'Stay ahead of the curve with insights on media production, AI, localization, photography, audio, and digital platforms from IBC Studio.',
  keywords: [
    'video production',
    'AI video production UAE',
    'media production trends',
    'audio production Dubai',
    'photography UAE',
    'IBC Studio blog',
  ],
  openGraph: {
    type: 'website',
    url: 'https://www.ibcstudio.com/blogs',
    title: 'Insights & Trends: Pro Tech, AI & Video Media Hub',
    description: 'Insights on media production, AI, photography, audio, and brand storytelling from IBC Studio.',
    siteName: 'IBC Studio',
  },
};

function BlogThumbnail({ src, alt, featured = false, priority = false }) {
  // Fallback for missing images to prevent layout breaks
  const imageSrc = src || 'https://firebasestorage.googleapis.com/v0/b/ibc-studio.appspot.com/o/Images%2FBlogpost_thumb%2FWhat%20Makes%20a%20Great%20Product%20Photograph.webp?alt=media';
  
  return (
    <div className={featured ? 'bfthumb' : 'bthumb'}>
      <Image
        src={imageSrc}
        alt={alt || 'Blog thumbnail'}
        fill
        sizes={featured ? '(max-width: 768px) 100vw, 50vw' : '(max-width: 768px) 100vw, 33vw'}
        style={{ objectFit: 'cover' }}
        priority={priority}
        unoptimized
      />
    </div>
  );
}

function BlogCard({ post }) {
  return (
    <Link href={post.url} className="bcard reveal" style={{ textDecoration: 'none', display: 'block' }}>
      <BlogThumbnail src={post.image} alt={post.title} />
      <div className="bc">
        <span className="btag">{post.tag}</span>
        <h3 style={{ color: '#fff' }}>{post.title}</h3>
        <p>{post.desc}</p>
        <div className="bmeta">
          <span className="bdate">{post.date}</span>
          <span className="brm">Read →</span>
        </div>
      </div>
    </Link>
  );
}

function SectionLabel({ children }) {
  return (
    <div className="blogs-section-label">
      {children}
    </div>
  );
}

// Helper to format dates
const formatDate = (dateString) => {
  const options = { year: 'numeric', month: 'long' };
  return new Date(dateString).toLocaleDateString('en-US', options);
};

export default async function BlogsPage() {
  await connectToDatabase();
  
  // Fetch all blogs, sorted newest first
  const rawBlogs = await Blog.find({}).sort({ createdAt: -1 }).lean();
  
  // Map MongoDB documents to the format required by the UI
  const formattedBlogs = rawBlogs.map((blog) => ({
    slug: blog.slug,
    url: `/blog-post/${blog.slug}`,
    tag: blog.tag || 'Insights',
    title: blog.title,
    desc: blog.metaDescription || 'Read more about this topic in our latest article.',
    date: formatDate(blog.createdAt),
    image: blog.image, 
  }));

  // Distribute blogs into their respective UI sections based on index
  const featuredArticle = formattedBlogs[0] || null;
  const secondaryFeaturedArticles = formattedBlogs.slice(1, 3);
  const latestBlogs = formattedBlogs.slice(3, 6);
  const olderBlogs = formattedBlogs.slice(6);

  return (
    <>
      <div className="page active" id="pg-blogs">
        <main className="pw" id="main-content">
          <div className="sec reveal" style={{ paddingTop: '130px', paddingBottom: '36px' }}>
            <div className="lbl ph-eyebrow">Insights &amp; Ideas</div>
            <h1 className="title ph-title">The IBC Studio Blog</h1>
            <p className="desc ph-desc">
              Perspectives on media, production, AI, and the future of brand storytelling.
            </p>
          </div>

          {/* Featured Section (Only renders if at least 1 blog exists) */}
          {featuredArticle && (
            <section className="bfeat" aria-label="Featured articles">
              <Link href={featuredArticle.url} className="bfcard reveal" style={{ textDecoration: 'none', display: 'block' }}>
                <BlogThumbnail
                  src={featuredArticle.image}
                  alt={featuredArticle.title}
                  featured
                  priority
                />
                <div className="bfbody">
                  <span className="btag">{featuredArticle.tag}</span>
                  <h2 style={{ color: '#fff' }}>{featuredArticle.title}</h2>
                  <p>{featuredArticle.desc}</p>
                  <div className="bmeta" style={{ marginTop: '18px', paddingTop: '18px', borderTop: '1px solid var(--border)' }}>
                    <span className="bdate">{featuredArticle.date}</span>
                    <span className="brm">Read Article →</span>
                  </div>
                </div>
              </Link>

              {secondaryFeaturedArticles.length > 0 && (
                <div className="blogs-feature-stack">
                  {secondaryFeaturedArticles.map((post) => (
                    <Link key={post.url} href={post.url} className="bfcard reveal" style={{ flex: '1', textDecoration: 'none' }}>
                      <BlogThumbnail src={post.image} alt={post.title} />
                      <div className="bc blogs-small-feature-body">
                        <span className="btag">{post.tag}</span>
                        <h3 style={{ color: '#fff' }}>{post.title}</h3>
                        <div className="bmeta">
                          <span className="bdate">{post.date}</span>
                          <span className="brm">Read →</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* Latest Articles Section */}
          {latestBlogs.length > 0 && (
            <section className="blogs-article-section" aria-labelledby="latest-articles-title">
              <SectionLabel>
                <h2 id="latest-articles-title">Latest Articles</h2>
              </SectionLabel>
              <div className="bgrid blogs-article-grid">
                {latestBlogs.map((post) => <BlogCard key={post.slug} post={post} />)}
              </div>
            </section>
          )}

          {/* All Articles / Older Blogs Section */}
          {olderBlogs.length > 0 && (
            <section className="blogs-article-section" aria-labelledby="all-articles-title">
              <SectionLabel>
                <h2 id="all-articles-title">All Articles</h2>
              </SectionLabel>
              <div className="bgrid blogs-article-grid">
                {olderBlogs.map((post) => <BlogCard key={post.slug} post={post} />)}
              </div>
            </section>
          )}
        </main>
      </div>
      <PageEffects />
    </>
  );
}