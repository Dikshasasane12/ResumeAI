import Header from "@/components/layout/Header";
import Footer from "@/components/common/Footer";
import { HelpCircle, Upload, FileText, Settings, MessageCircle, Book } from "lucide-react";

const HelpCenter = () => {
  const helpCategories = [
    {
      icon: Upload,
      title: "Getting Started",
      description: "Learn how to create your account and upload your first resume",
      articles: [
        "Creating your ResuMate account",
        "Uploading your resume",
        "Understanding the dashboard"
      ]
    },
    {
      icon: FileText,
      title: "Resume Building",
      description: "Master the art of creating professional resumes with AI assistance",
      articles: [
        "AI-powered resume optimization",
        "Choosing the right template",
        "Adding sections and content"
      ]
    },
    {
      icon: Settings,
      title: "Account Settings",
      description: "Manage your profile and preferences",
      articles: [
        "Updating personal information",
        "Privacy settings",
        "Export options"
      ]
    },
    {
      icon: MessageCircle,
      title: "Support",
      description: "Get help when you need it",
      articles: [
        "Contact support team",
        "Report an issue",
        "Feature requests"
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Help Center</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions and learn how to make the most of ResuMate
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {helpCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div key={index} className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
                <div className="flex items-center mb-4">
                  <Icon className="w-8 h-8 text-blue-600 mr-3" />
                  <h3 className="text-xl font-semibold text-gray-800">{category.title}</h3>
                </div>
                <p className="text-gray-600 mb-4">{category.description}</p>
                <ul className="space-y-2">
                  {category.articles.map((article, articleIndex) => (
                    <li key={articleIndex} className="flex items-center text-gray-700 hover:text-blue-600 cursor-pointer">
                      <Book className="w-4 h-4 mr-2" />
                      <span>{article}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="bg-blue-50 rounded-lg p-8 text-center">
          <HelpCircle className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Still need help?</h2>
          <p className="text-gray-600 mb-6">
            Our support team is here to assist you with any questions or issues.
          </p>
          <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
            Contact Support
          </button>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HelpCenter;
