import Header from "@/components/layout/Header";
import Footer from "@/components/common/Footer";
import { Calendar, Clock, User, ArrowRight } from "lucide-react";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "10 Resume Tips That Will Get You Hired in 2024",
      excerpt: "Discover the latest resume trends and best practices that recruiters are looking for this year.",
      author: "Sarah Johnson",
      date: "March 15, 2024",
      readTime: "5 min read",
      category: "Resume Tips",
      image: "/api/placeholder/400/250"
    },
    {
      id: 2,
      title: "How AI is Revolutionizing the Job Search Process",
      excerpt: "Learn how artificial intelligence is changing the way we find jobs and how companies hire talent.",
      author: "Michael Chen",
      date: "March 12, 2024",
      readTime: "7 min read",
      category: "AI & Technology",
      image: "/api/placeholder/400/250"
    },
    {
      id: 3,
      title: "From Resume to Interview: A Complete Guide",
      excerpt: "Step-by-step guide on how to turn your impressive resume into a successful job interview.",
      author: "Emily Davis",
      date: "March 8, 2024",
      readTime: "8 min read",
      category: "Career Advice",
      image: "/api/placeholder/400/250"
    },
    {
      id: 4,
      title: "The Future of Remote Work: What Job Seekers Need to Know",
      excerpt: "Understanding the evolving landscape of remote work and how to position yourself for success.",
      author: "David Wilson",
      date: "March 5, 2024",
      readTime: "6 min read",
      category: "Remote Work",
      image: "/api/placeholder/400/250"
    },
    {
      id: 5,
      title: "LinkedIn Optimization: Make Your Profile Stand Out",
      excerpt: "Essential tips for optimizing your LinkedIn profile to attract recruiters and opportunities.",
      author: "Lisa Anderson",
      date: "March 1, 2024",
      readTime: "4 min read",
      category: "Social Media",
      image: "/api/placeholder/400/250"
    },
    {
      id: 6,
      title: "Salary Negotiation Strategies for 2024",
      excerpt: "Proven techniques to negotiate better compensation packages and benefits.",
      author: "Robert Taylor",
      date: "February 28, 2024",
      readTime: "9 min read",
      category: "Salary & Benefits",
      image: "/api/placeholder/400/250"
    }
  ];

  const categories = ["All", "Resume Tips", "AI & Technology", "Career Advice", "Remote Work", "Social Media", "Salary & Benefits"];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">ResuMate Blog</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Insights, tips, and trends to help you advance your career
          </p>
        </div>

        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {categories.map((category) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                category === "All"
                  ? "bg-blue-600 text-white"
                  : "bg-white text-gray-700 hover:bg-gray-100 border border-gray-300"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogPosts.map((post) => (
            <article key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="aspect-w-16 aspect-h-9 bg-gray-200">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center text-sm text-gray-500 mb-3">
                  <span className="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded">
                    {post.category}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 hover:text-blue-600 cursor-pointer">
                  {post.title}
                </h3>
                <p className="text-gray-600 mb-4 line-clamp-3">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <User className="w-4 h-4 mr-1" />
                    <span>{post.author}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-1" />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </div>
                <button className="flex items-center text-blue-600 hover:text-blue-800 font-medium">
                  Read more
                  <ArrowRight className="w-4 h-4 ml-1" />
                </button>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 text-center">
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Load More Articles
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
