import Header from "@/components/layout/Header";
import Footer from "@/components/common/Footer";
import { Users, Target, Lightbulb, Award, CheckCircle, ArrowRight } from "lucide-react";

const About = () => {
  const features = [
    {
      icon: Lightbulb,
      title: "AI-Powered Innovation",
      description: "Leveraging cutting-edge artificial intelligence to transform how professionals create and optimize their resumes."
    },
    {
      icon: Users,
      title: "User-Centric Design",
      description: "Built with job seekers in mind, our platform makes resume creation intuitive and effective."
    },
    {
      icon: Target,
      title: "Career Success Focus",
      description: "We're dedicated to helping you land your dream job with professional, impactful resumes."
    },
    {
      icon: Award,
      title: "Industry Recognition",
      description: "Trusted by thousands of professionals and recommended by career coaches worldwide."
    }
  ];

  const stats = [
    { number: "50K+", label: "Resumes Created" },
    { number: "95%", label: "Success Rate" },
    { number: "4.8/5", label: "User Rating" },
    { number: "24/7", label: "AI Support" }
  ];

  const team = [
    {
      name: "Sarah Johnson",
      role: "CEO & Co-Founder",
      description: "Former HR tech executive with 15+ years in recruitment technology."
    },
    {
      name: "Michael Chen",
      role: "CTO & Co-Founder",
      description: "AI/ML expert passionate about revolutionizing the job application process."
    },
    {
      name: "Emily Davis",
      role: "Head of Product",
      description: "Product leader focused on creating intuitive user experiences."
    },
    {
      name: "David Wilson",
      role: "Head of Design",
      description: "Creative director ensuring beautiful and functional design."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-blue-600 to-blue-800 text-white py-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About ResuMate
            </h1>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto opacity-90">
              Your AI-powered career companion, dedicated to helping professionals create compelling resumes that stand out in today's competitive job market.
            </p>
          </div>
        </section>

        {/* Mission Section */}
        <section className="py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                To democratize career advancement by providing intelligent, accessible tools that help every professional present their best self to potential employers.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <div key={index} className="text-center">
                    <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="bg-white py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="text-3xl md:text-4xl font-bold text-blue-600 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <div className="prose prose-gray max-w-none">
                <p className="text-gray-600 leading-relaxed mb-4">
                  ResuMate was born from a simple observation: talented professionals often struggle to effectively showcase their skills and experience on paper. Our founders, having spent years in recruitment and technology, witnessed countless qualified candidates miss opportunities due to poorly crafted resumes.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  In 2023, we set out to change that. By combining artificial intelligence with deep industry knowledge, we created a platform that doesn't just format resumes—it helps professionals tell their career stories in compelling ways that resonate with recruiters and hiring managers.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Today, ResuMate helps thousands of job seekers worldwide land their dream roles, from entry-level positions to executive leadership. We're proud to be part of our users' career journeys and remain committed to innovation that makes career advancement accessible to everyone.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="bg-gray-100 py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Meet Our Team</h2>
              <p className="text-xl text-gray-600">The passionate people behind ResuMate</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <div key={index} className="bg-white rounded-lg shadow-lg p-6 text-center">
                  <div className="w-24 h-24 bg-gray-300 rounded-full mx-auto mb-4"></div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-1">{member.name}</h3>
                  <p className="text-blue-600 text-sm mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-blue-600 text-white py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold mb-4">Ready to Transform Your Career?</h2>
            <p className="text-xl mb-8 opacity-90">
              Join thousands of professionals who have already advanced their careers with ResuMate.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors flex items-center mx-auto">
              Get Started Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;
