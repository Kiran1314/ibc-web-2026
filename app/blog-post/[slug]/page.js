import { connectToDatabase } from '@/lib/mongodb';
import Blog from '@/models/Blog';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import BlogPostClient from './BlogPostClient'; // The client-side animation wrapper

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  await connectToDatabase();
  const blog = await Blog.findOne({ slug: resolvedParams.slug });
  
  if (!blog) return { title: 'Not Found' };

  return {
    title: `${blog.title} | IBC Studio`,
    description: blog.metaDescription,
    keywords: blog.metaKeywords,
    openGraph: {
      type: blog.ogType || 'website',
      url: `https://www.ibcstudio.com/blog-post/${blog.slug}`,
      title: blog.ogTitle || blog.title,
      description: blog.ogDescription || blog.metaDescription,
      siteName: blog.ogSiteName || 'IBC Studio',
    },
  };
}

export default async function BlogPostPage({ params }) {
  const resolvedParams = await params;
  await connectToDatabase();
  const blog = await Blog.findOne({ slug: resolvedParams.slug });

  if (!blog) notFound();

  // Format date
  const dateStr = new Date(blog.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long' });

  // Define the strict anti-hyphenation and anti-breaking styles to apply everywhere
  const antiSplitStyles = "word-break: normal; overflow-wrap: normal; white-space: normal; -webkit-hyphens: none; hyphens: none; font-size: 17px; line-height: 1.8; color: var(--txt2); margin-top: 20px;";

  // Transform Quill's standard HTML into your exact inline styled HTML
  const formattedContent = blog.content
    .replace(/&nbsp;|&#0*160;|&#x0*a0;|\u00a0/gi, ' ')
    // 1. Target justified paragraphs specifically to ensure they get anti-split styles
    .replace(
      /<p class="ql-align-justify">/g, 
      `<p style="text-align: justify; text-justify: inter-word; ${antiSplitStyles}">`
    )
    // 2. Target centered paragraphs
    .replace(
      /<p class="ql-align-center">/g, 
      `<p style="text-align: center; ${antiSplitStyles}">`
    )
    // 3. Target right-aligned paragraphs
    .replace(
      /<p class="ql-align-right">/g, 
      `<p style="text-align: right; ${antiSplitStyles}">`
    )
    // 4. Target plain paragraphs (must come AFTER the specific alignment classes above)
    .replace(
      /<p>/g, 
      `<p style="${antiSplitStyles}">`
    )
    // 5. Wrap Blockquotes with strict anti-splitting rules applied to their inner P tags
    .replace(
      /<blockquote>/g, 
      `<div class="article-callout" style="width: 100%; margin: 38px 0; border-left: 3px solid var(--sage); padding-left: 20px;"><p style="margin: 0; font-style: italic; font-size: 18px; color: #fff; word-break: normal; overflow-wrap: normal; white-space: normal; -webkit-hyphens: none; hyphens: none;">`
    )
    .replace(/<\/blockquote>/g, '</p></div>');

  return (
    <BlogPostClient>
      <div className="pw" style={{ width: '100%' }}> 
        <article> 
          {/* ARTICLE HERO MAIN BANNER SECTION */} 
          <div 
            className="article-hero reveal" 
            style={{ 
              paddingTop: 'clamp(120px, 12vh, 160px)', 
              paddingBottom: '48px', 
              width: '100%' 
            }} 
          > 
            <div className="article-wrap" style={{ width: '100%', maxWidth: '760px', margin: '0 auto' }}> 
              <a href="/blogs" className="article-back" style={{ textDecoration: 'none' }}> 
                &larr; Back to Blogs 
              </a> 
              <div className="article-kicker" style={{ marginTop: '18px' }}>
                {blog.tag || 'Featured Article'}
              </div> 
              
              <h1 
                style={{ 
                  fontSize: 'clamp(32px, 5vw, 66px)', 
                  letterSpacing: '-.04em', 
                  lineHeight: '1.05', 
                  marginBottom: '20px', 
                  wordBreak: 'normal', 
                  wordWrap: 'normal',
                  overflowWrap: 'normal',
                  whiteSpace: 'normal',
                  WebkitHyphens: 'none',
                  hyphens: 'none'
                }} 
              > 
                {blog.title}
              </h1> 
              
              <p 
                className="article-standfirst" 
                style={{ 
                  wordBreak: 'normal', 
                  wordWrap: 'normal',
                  overflowWrap: 'normal',
                  whiteSpace: 'normal',
                  WebkitHyphens: 'none',
                  hyphens: 'none'
                }}
              > 
                {blog.metaDescription}
              </p> 
              
              <div className="article-meta" style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginTop: '28px', color: 'var(--dim)', fontSize: '14px' }}> 
                <span>{dateStr}</span> 
                <span>5 min read</span> 
                <span>IBC Studio Editorial</span> 
              </div> 
              
              <div 
                className="article-cover" 
                style={{ 
                  width: '100%', 
                  marginTop: '42px', 
                  position: 'relative', 
                  height: '420px', 
                  borderRadius: '12px', 
                  overflow: 'hidden',
                  background: 'linear-gradient(135deg,#0d1117,#1a1a2e 55%,#16213e)'
                }}
              >
                <Image
                  src={blog.image || '/assets/images/default-blog.jpg'}
                  alt={blog.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 760px"
                  style={{ objectFit: 'cover' }}
                  priority
                />
              </div>
            </div> 
          </div> 

          {/* ARTICLE BODY WRAPPER */} 
          <div 
            className="article-body reveal" 
            style={{ 
              paddingBottom: '86px', 
              width: '100%' 
            }} 
          > 
            <div 
              className="article-content" 
              style={{ width: '100%', maxWidth: '760px', margin: '0 auto'  }}
              dangerouslySetInnerHTML={{ __html: formattedContent }}
            />
          </div> 
        </article> 
      </div> 
    </BlogPostClient>
  );
}