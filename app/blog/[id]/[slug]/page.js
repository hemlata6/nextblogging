import { fetchBlogDetails, stripHtml, extractFirstImage } from '../../../lib/api';

// Generate dynamic metadata for SEO and social sharing
export async function generateMetadata({ params }) {
  const { id } = params;
  const blogData = await fetchBlogDetails(id);

  if (!blogData || !blogData.blog) {
    return {
      title: 'Blog Not Found - Aurous Academy',
      description: 'The requested blog post could not be found.',
    };
  }

  const blog = blogData.blog;
  const blogDescription = stripHtml(blog.blog);
  const blogImage = extractFirstImage(blog.blog) || 'https://aurousacademy.com/assets/logo-DUJINxlD.svg';
  const blogUrl = `https://aurousacademy.com/blog/${id}/${params.slug || 'blog-details'}`;

  return {
    title: `${blog.title} - Aurous Academy Blog`,
    description: blogDescription || 'Read the latest insights from Aurous Academy',
    keywords: blog.tags || 'IIT JEE, NEET, Coaching, Education, Bhopal',
    authors: [{ name: 'Aurous Academy' }],
    openGraph: {
      title: blog.title,
      description: blogDescription,
      url: blogUrl,
      siteName: 'Aurous Academy',
      images: [
        {
          url: blogImage,
          width: 1200,
          height: 630,
          alt: blog.title,
        },
      ],
      locale: 'en_IN',
      type: 'article',
      publishedTime: blog.createdAt,
      authors: ['Aurous Academy'],
    },
    twitter: {
      card: 'summary_large_image',
      title: blog.title,
      description: blogDescription,
      images: [blogImage],
      creator: '@AurousAcademy',
    },
    alternates: {
      canonical: blogUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

// Server-side data fetching
export default async function BlogDetailsPage({ params }) {
  const { id, slug } = params;
  const blogData = await fetchBlogDetails(id);

  if (!blogData || !blogData.blog) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          backdropFilter: 'blur(20px)',
          padding: '40px',
          borderRadius: '20px',
          textAlign: 'center',
          color: 'white'
        }}>
          <h1 style={{ fontSize: '32px', marginBottom: '16px' }}>Blog Not Found</h1>
          <p style={{ fontSize: '18px', opacity: 0.8 }}>The requested blog post could not be found.</p>
        </div>
      </div>
    );
  }

  // Import the client component
  const BlogDetailsClient = (await import('./BlogDetailsClient')).default;

  return <BlogDetailsClient blogItem={blogData} />;
}
