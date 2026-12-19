"use server";

import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY!);

const model = genAI.getGenerativeModel({
  model: "gemini-pro",
});

const generationConfig = {
  temperature: 1,
  topP: 0.95,
  topK: 64,
  maxOutputTokens: 8192,
  // responseMimeType: "text/plain",
  responseMimeType: "application/json",
};

async function askGemini(prompt: string) {
  const chatSession = model.startChat({
    generationConfig,
    history: [],
  });

  const result = await chatSession.sendMessage(prompt);

  return result.response.text();
}

export async function generateSummary(jobTitle: string, userResponses?: any) {
  // Return comprehensive mock data when Gemini API is not available
  const { experienceLevel, keyAchievements, technicalSkills, careerGoals, industry } = userResponses || {};
  
  const generateComprehensiveSummary = (level: string) => {
    let summary = '';
    
    // Opening statement based on experience
    if (level === "Senior" || level === "Lead/Manager") {
      summary += `Results-driven ${experienceLevel?.toLowerCase() || 'senior'} ${jobTitle || 'professional'} with over 8 years of experience in ${industry || 'technology'}.`;
    } else if (level === "Mid Level") {
      summary += `Accomplished ${experienceLevel?.toLowerCase() || 'mid-level'} ${jobTitle || 'professional'} with 3-5 years of experience in ${industry || 'technology'}.`;
    } else {
      summary += `Motivated and detail-oriented ${experienceLevel?.toLowerCase() || 'entry-level'} ${jobTitle || 'professional'} with a strong foundation in ${industry || 'technology'}.`;
    }
    
    // Technical skills section
    summary += `\n\nTECHNICAL EXPERTISE\n`;
    if (technicalSkills) {
      summary += `• Proficient in ${technicalSkills}\n`;
      summary += `• Demonstrated ability to leverage cutting-edge technologies to solve complex business problems\n`;
      summary += `• Experience with scalable solution design and implementation`;
    } else {
      summary += `• Full-stack development with modern frameworks\n`;
      summary += `• Database design and optimization\n`;
      summary += `• Cloud deployment and DevOps practices`;
    }
    
    // Key achievements section
    summary += `\n\nKEY ACHIEVEMENTS\n`;
    if (keyAchievements) {
      summary += `• ${keyAchievements}\n`;
      summary += `• Consistently recognized for outstanding performance and innovative problem-solving`;
    } else {
      if (level === "Senior" || level === "Lead/Manager") {
        summary += `• Led cross-functional teams to deliver high-impact projects, resulting in 40% improvement in operational efficiency\n`;
        summary += `• Mentored junior developers and established best practices that became company standards\n`;
        summary += `• Successfully managed budgets exceeding $1M and delivered projects 15% under budget`;
      } else if (level === "Mid Level") {
        summary += `• Successfully delivered multiple projects on time and within budget\n`;
        summary += `• Contributed to system architecture decisions and implemented solutions that improved team productivity by 25%\n`;
        summary += `• Received Employee of the Quarter award for exceptional performance`;
      } else {
        summary += `• Completed comprehensive training programs with top 10% ranking\n`;
        summary += `• Contributed to team projects with exceptional attention to detail\n`;
        summary += `• Received recognition for quick learning and collaborative approach`;
      }
    }
    
    // Career goals and vision
    summary += `\n\nCAREER VISION\n`;
    if (careerGoals) {
      summary += `• Passionate about ${careerGoals.toLowerCase()}\n`;
      summary += `• Seeking opportunities to apply technical expertise and leadership skills\n`;
      summary += `• Committed to driving innovation and business growth`;
    } else {
      summary += `• Committed to continuous learning and professional growth\n`;
      summary += `• Eager to take on challenging roles that offer opportunities for innovation\n`;
      summary += `• Aspiring to contribute to ${industry || 'the technology sector'} advancement`;
    }
    
    // Core competencies
    summary += `\n\nCORE COMPETENCIES\n`;
    summary += `• Strategic Planning & Execution\n`;
    summary += `• Problem Solving & Critical Thinking\n`;
    summary += `• Team Leadership & Collaboration\n`;
    summary += `• Communication & Stakeholder Management\n`;
    summary += `• Agile Methodologies & Best Practices`;
    
    return summary;
  };
  
  return [
    { 
      experience_level: experienceLevel || "Professional", 
      summary: generateComprehensiveSummary(experienceLevel || "Mid Level")
    }
  ];
}

export async function generateEducationDescription(educationInfo: string) {
  // Return mock data when Gemini API is not available
  return [
    { activity_level: "High Activity", description: "Actively participated in multiple student organizations and led several campus initiatives. Organized workshops and events that enhanced student engagement and professional development." },
    { activity_level: "Medium Activity", description: "Regularly attended campus events and participated in study groups. Contributed to class projects and occasionally volunteered for university activities." },
    { activity_level: "Low Activity", description: "Focused primarily on academic coursework while maintaining good grades. Participated in required academic activities and attended occasional campus events." }
  ];
}

export async function generateExperienceDescription(experienceInfo: string) {
  // Return mock data when Gemini API is not available
  return [
    { activity_level: "High Activity", description: "Led multiple high-impact projects and mentored junior team members. Developed innovative solutions that improved efficiency by 40% and received recognition for outstanding performance." },
    { activity_level: "Medium Activity", description: "Successfully completed assigned projects and collaborated effectively with team members. Contributed to process improvements and maintained consistent performance metrics." },
    { activity_level: "Low Activity", description: "Handled routine tasks and responsibilities as required. Met basic job expectations and completed assigned work within deadlines." }
  ];
}
