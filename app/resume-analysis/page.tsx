"use client";

import Header from "@/components/layout/Header";
import Footer from "@/components/common/Footer";
import { useState } from "react";
import { FileText, Target, TrendingUp, AlertCircle, CheckCircle, BarChart3, Brain, Search } from "lucide-react";

interface AnalysisResult {
  matchScore: number;
  atsScore: number;
  matchedKeywords: string[];
  missingKeywords: string[];
  suggestions: string[];
  keywordAnalysis: {
    keyword: string;
    resumeCount: number;
    jobCount: number;
    matched: boolean;
  }[];
}

const ResumeAnalysis = () => {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [activeTab, setActiveTab] = useState<"overview" | "keywords" | "suggestions">("overview");

  const analyzeResume = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      alert("Please enter both resume text and job description");
      return;
    }

    setIsAnalyzing(true);
    
    // Simulate API call with animation
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Extract keywords from both texts
    const resumeWords = resumeText.toLowerCase().match(/\b\w{3,}\b/g) || [];
    const jobWords = jobDescription.toLowerCase().match(/\b\w{3,}\b/g) || [];
    
    // Common technical and professional keywords to prioritize
    const importantKeywords = [
      "javascript", "react", "node", "python", "java", "sql", "aws", "docker",
      "machine learning", "ai", "data science", "analytics", "leadership",
      "management", "communication", "project", "development", "engineering",
      "design", "marketing", "sales", "strategy", "research", "analysis"
    ];

    // Count keyword occurrences
    const keywordAnalysis = importantKeywords.map(keyword => {
      const resumeCount = resumeWords.filter(word => word.includes(keyword.toLowerCase())).length;
      const jobCount = jobWords.filter(word => word.includes(keyword.toLowerCase())).length;
      return {
        keyword,
        resumeCount,
        jobCount,
        matched: resumeCount > 0 && jobCount > 0
      };
    }).filter(k => k.jobCount > 0);

    // Calculate scores
    const matchedKeywords = keywordAnalysis.filter(k => k.matched).map(k => k.keyword);
    const missingKeywords = keywordAnalysis.filter(k => !k.matched && k.jobCount > 0).map(k => k.keyword);
    
    const matchScore = Math.round((matchedKeywords.length / keywordAnalysis.length) * 100);
    
    // ATS score based on various factors
    const atsFactors = {
      keywordMatch: matchScore * 0.4,
      length: resumeText.length > 500 && resumeText.length < 2000 ? 20 : 10,
      structure: resumeText.includes("experience") && resumeText.includes("education") ? 20 : 10,
      format: !resumeText.includes("###") && !resumeText.includes("***") ? 20 : 10
    };
    const atsScore = Math.round(Object.values(atsFactors).reduce((a, b) => a + b, 0));

    // Generate suggestions
    const suggestions = [];
    if (matchScore < 60) {
      suggestions.push("Add more relevant keywords from the job description to improve matching");
    }
    if (resumeText.length < 500) {
      suggestions.push("Expand your resume with more detailed experience descriptions");
    }
    if (resumeText.length > 2000) {
      suggestions.push("Consider shortening your resume for better ATS readability");
    }
    if (!resumeText.toLowerCase().includes("quantifiable") && !resumeText.toLowerCase().includes("achieved")) {
      suggestions.push("Add quantifiable achievements and metrics to demonstrate impact");
    }
    if (missingKeywords.length > 0) {
      suggestions.push(`Consider adding these keywords: ${missingKeywords.slice(0, 3).join(", ")}`);
    }

    setAnalysisResult({
      matchScore,
      atsScore,
      matchedKeywords,
      missingKeywords,
      suggestions,
      keywordAnalysis
    });

    setIsAnalyzing(false);
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-500";
    if (score >= 60) return "text-yellow-500";
    return "text-red-500";
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 80) return "bg-green-500";
    if (score >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center mb-4">
            <Brain className="w-8 h-8 text-blue-600 mr-2" />
            <h1 className="text-4xl font-bold text-gray-900">AI Resume Analyzer</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Get instant AI-powered analysis of your resume against any job description
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Resume Input */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <FileText className="w-5 h-5 text-blue-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-800">Your Resume</h3>
            </div>
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              placeholder="Paste your resume text here..."
              className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <div className="mt-2 text-sm text-gray-500">
              {resumeText.length} characters
            </div>
          </div>

          {/* Job Description Input */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center mb-4">
              <Target className="w-5 h-5 text-blue-600 mr-2" />
              <h3 className="text-lg font-semibold text-gray-800">Job Description</h3>
            </div>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job description here..."
              className="w-full h-64 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            />
            <div className="mt-2 text-sm text-gray-500">
              {jobDescription.length} characters
            </div>
          </div>
        </div>

        {/* Analyze Button */}
        <div className="text-center mb-12">
          <button
            onClick={analyzeResume}
            disabled={isAnalyzing}
            className="bg-blue-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed flex items-center mx-auto"
          >
            {isAnalyzing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Search className="w-5 h-5 mr-2" />
                Analyze Resume
              </>
            )}
          </button>
        </div>

        {/* Results */}
        {analysisResult && (
          <div className="space-y-8">
            {/* Score Overview */}
            <div className="bg-white rounded-lg shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Analysis Results</h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                {/* Match Score */}
                <div className="text-center">
                  <div className="flex items-center justify-center mb-4">
                    <Target className="w-8 h-8 text-blue-600 mr-2" />
                    <h4 className="text-lg font-semibold text-gray-700">Keyword Match</h4>
                  </div>
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <svg className="transform -rotate-90 w-32 h-32">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="#e5e7eb"
                        strokeWidth="12"
                        fill="none"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 56}`}
                        strokeDashoffset={`${2 * Math.PI * 56 * (1 - analysisResult.matchScore / 100)}`}
                        className={`${getScoreColor(analysisResult.matchScore)} transition-all duration-1000`}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className={`text-3xl font-bold ${getScoreColor(analysisResult.matchScore)}`}>
                        {analysisResult.matchScore}%
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600">Keywords matched</p>
                </div>

                {/* ATS Score */}
                <div className="text-center">
                  <div className="flex items-center justify-center mb-4">
                    <BarChart3 className="w-8 h-8 text-blue-600 mr-2" />
                    <h4 className="text-lg font-semibold text-gray-700">ATS Compatibility</h4>
                  </div>
                  <div className="relative w-32 h-32 mx-auto mb-4">
                    <svg className="transform -rotate-90 w-32 h-32">
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="#e5e7eb"
                        strokeWidth="12"
                        fill="none"
                      />
                      <circle
                        cx="64"
                        cy="64"
                        r="56"
                        stroke="currentColor"
                        strokeWidth="12"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 56}`}
                        strokeDashoffset={`${2 * Math.PI * 56 * (1 - analysisResult.atsScore / 100)}`}
                        className={`${getScoreColor(analysisResult.atsScore)} transition-all duration-1000`}
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className={`text-3xl font-bold ${getScoreColor(analysisResult.atsScore)}`}>
                        {analysisResult.atsScore}%
                      </span>
                    </div>
                  </div>
                  <p className="text-gray-600">ATS ready score</p>
                </div>
              </div>

              {/* Tabs */}
              <div className="border-b border-gray-200 mb-6">
                <nav className="flex space-x-8">
                  <button
                    onClick={() => setActiveTab("overview")}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === "overview"
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    Overview
                  </button>
                  <button
                    onClick={() => setActiveTab("keywords")}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === "keywords"
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    Keyword Analysis
                  </button>
                  <button
                    onClick={() => setActiveTab("suggestions")}
                    className={`py-2 px-1 border-b-2 font-medium text-sm ${
                      activeTab === "suggestions"
                        ? "border-blue-500 text-blue-600"
                        : "border-transparent text-gray-500 hover:text-gray-700"
                    }`}
                  >
                    Suggestions
                  </button>
                </nav>
              </div>

              {/* Tab Content */}
              {activeTab === "overview" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="bg-green-50 rounded-lg p-6">
                    <div className="flex items-center mb-3">
                      <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                      <h4 className="font-semibold text-green-800">Matched Keywords</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.matchedKeywords.map((keyword, index) => (
                        <span
                          key={index}
                          className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="bg-red-50 rounded-lg p-6">
                    <div className="flex items-center mb-3">
                      <AlertCircle className="w-5 h-5 text-red-600 mr-2" />
                      <h4 className="font-semibold text-red-800">Missing Keywords</h4>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.missingKeywords.map((keyword, index) => (
                        <span
                          key={index}
                          className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm"
                        >
                          {keyword}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "keywords" && (
                <div className="space-y-4">
                  {analysisResult.keywordAnalysis.map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                      <div className="flex items-center">
                        {item.matched ? (
                          <CheckCircle className="w-5 h-5 text-green-600 mr-3" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-red-600 mr-3" />
                        )}
                        <span className="font-medium text-gray-800">{item.keyword}</span>
                      </div>
                      <div className="flex items-center space-x-4 text-sm text-gray-600">
                        <span>Resume: {item.resumeCount}</span>
                        <span>Job: {item.jobCount}</span>
                        <span className={`font-medium ${item.matched ? "text-green-600" : "text-red-600"}`}>
                          {item.matched ? "Matched" : "Missing"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === "suggestions" && (
                <div className="space-y-4">
                  {analysisResult.suggestions.map((suggestion, index) => (
                    <div key={index} className="flex items-start p-4 bg-blue-50 rounded-lg">
                      <TrendingUp className="w-5 h-5 text-blue-600 mr-3 mt-1 flex-shrink-0" />
                      <p className="text-gray-800">{suggestion}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ResumeAnalysis;
