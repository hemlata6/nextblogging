const BASE_URL = "https://prodapi.classiolabs.com/";

// Fetch all blogs for listing page
export async function fetchAllBlogs() {
  try {
    const response = await fetch(`${BASE_URL}blog/getAllBlogs`, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch blogs');
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching blogs:', error);
    return null;
  }
}

// Fetch single blog details
export async function fetchBlogDetails(blogId) {
  try {
    const response = await fetch(`${BASE_URL}student/course/fetchCourseContent/${blogId}`, {
      cache: 'no-store', // Always fetch fresh data for SSR
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log(`API Response Status: ${response.status}`);
    console.log(`API URL: ${BASE_URL}student/course/fetchCourseContent/${blogId}`);

    if (!response.ok) {
      const errorText = await response.text();
      console.log(`API Error Response: ${errorText}`);
      throw new Error(`Failed to fetch blog: ${response.status}`);
    }

    const data = await response.json();
    console.log('API Data received:', data);
    
    // Handle the response structure - API returns data in content.blog
    if (data.content && data.content.blog) {
      return {
        blog: data.content.blog,
        createdAt: data.content.createdAt
      };
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching blog:', error);
    return null;
  }
}

// Function to strip HTML tags and get plain text
export function stripHtml(html) {
  if (!html) return '';
  return html.replace(/<[^>]*>/g, '').substring(0, 160);
}

// Function to extract first image from HTML content
export function extractFirstImage(html) {
  if (!html) return null;
  const imgRegex = /<img[^>]+src="([^">]+)"/;
  const match = html.match(imgRegex);
  return match ? match[1] : null;
}

// Function to create URL-friendly slug from title
export function createSlug(title) {
  if (!title) return 'blog-details';
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
