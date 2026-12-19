"use client";

import React, { useState, useRef } from "react";
import { Button } from "../../../ui/button";
import { Upload, Loader2, FileText } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";
import Tesseract from 'tesseract.js';

interface ResumeImageUploadProps {
  onTextExtracted: (text: string) => void;
  onDataParsed: (data: any) => void;
}

const ResumeImageUpload: React.FC<ResumeImageUploadProps> = ({ 
  onTextExtracted, 
  onDataParsed 
}) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  // Preprocess image for better OCR
  const preprocessImage = (file: File): Promise<string> => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d')!;
      const img = new Image();
      
      img.onload = () => {
        // Convert to grayscale and increase contrast
        canvas.width = img.width;
        canvas.height = img.height;
        
        ctx.filter = 'contrast(1.5) brightness(1.2) grayscale(1)';
        ctx.drawImage(img, 0, 0);
        
        // Convert to data URL
        resolve(canvas.toDataURL('image/jpeg', 0.95));
      };
      
      img.src = URL.createObjectURL(file);
    });
  };

  // Enhanced parsing with multiple strategies
  const parseResumeData = (text: string) => {
    console.log("=== Starting Resume Parsing ===");
    console.log("Raw text length:", text.length);
    
    const lines = text.split('\n')
      .map(line => line.trim())
      .filter(line => line.length > 0);
    
    console.log("Total lines:", lines.length);
    console.log("First 10 lines:", lines.slice(0, 10));
    
    const data: any = {
      firstName: '',
      lastName: '',
      jobTitle: '',
      address: '',
      phone: '',
      email: '',
      summary: ''
    };

    // Regex patterns
    const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/gi;
    const phoneRegex = /(?:\+?1[-.\s]?)?(?:\(?([0-9]{3})\)?[-.\s]?)?([0-9]{3})[-.\s]?([0-9]{4})/g;
    const indianPhoneRegex = /(?:\+91[-.\s]?)?[6-9]\d{9}/g;
    
    // Job title keywords
    const jobTitleKeywords = [
      'engineer', 'developer', 'manager', 'director', 'analyst', 'specialist', 
      'consultant', 'coordinator', 'administrator', 'designer', 'architect',
      'frontend', 'backend', 'full stack', 'software', 'web', 'mobile',
      'data scientist', 'product manager', 'project manager', 'business analyst',
      'ui designer', 'ux designer', 'devops', 'qa engineer', 'tester',
      'react', 'javascript', 'python', 'java', 'node', 'angular'
    ];
    
    // Section headers to exclude from name detection
    const sectionHeaders = [
      'SUMMARY', 'PROFILE', 'OBJECTIVE', 'EXPERIENCE', 'EDUCATION', 
      'SKILLS', 'CONTACT', 'PROJECTS', 'ACHIEVEMENTS', 'CERTIFICATIONS',
      'STRENGTHS', 'QUALIFICATIONS', 'HOBBIES', 'INTERESTS', 'LANGUAGES',
      'REFERENCES', 'PERSONAL', 'DETAILS', 'INFORMATION'
    ];

    // Strategy 1: Extract emails
    const emailMatches = text.match(emailRegex);
    if (emailMatches && emailMatches.length > 0) {
      data.email = emailMatches[0].trim();
      console.log("Found email:", data.email);
    }

    // Strategy 2: Extract phone numbers
    const phoneMatches = text.match(phoneRegex) || text.match(indianPhoneRegex);
    if (phoneMatches && phoneMatches.length > 0) {
      data.phone = phoneMatches[0].trim();
      console.log("Found phone:", data.phone);
    }

    // Strategy 3: Extract name with multiple approaches
    let nameFound = false;
    
    // Approach A: Look for name in first 5 lines
    for (let i = 0; i < Math.min(lines.length, 5); i++) {
      const line = lines[i];
      const upperLine = line.toUpperCase();
      
      // Skip if it's a section header
      if (sectionHeaders.some(header => upperLine.includes(header))) {
        continue;
      }
      
      // Skip if it contains email or phone
      if (emailRegex.test(line) || phoneRegex.test(line)) {
        continue;
      }
      
      // Skip if it has too many numbers
      if ((line.match(/\d/g) || []).length > 2) {
        continue;
      }
      
      // Look for 2-3 capitalized words
      const words = line.split(/\s+/).filter(word => 
        word.length > 1 && 
        /^[A-Z][a-z]+$/.test(word) &&
        !sectionHeaders.includes(word.toUpperCase())
      );
      
      if (words.length >= 2 && words.length <= 3) {
        data.firstName = words[0];
        data.lastName = words.slice(1).join(' ');
        nameFound = true;
        console.log("Found name (Approach A):", data.firstName, data.lastName);
        break;
      }
    }
    
    // Approach B: If no name found, try pattern matching
    if (!nameFound) {
      const namePattern = /\b[A-Z][a-z]+\s+[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?\b/g;
      const nameMatches = text.match(namePattern);
      
      if (nameMatches && nameMatches.length > 0) {
        for (const match of nameMatches) {
          const upperMatch = match.toUpperCase();
          if (!sectionHeaders.some(header => upperMatch.includes(header))) {
            const words = match.split(/\s+/);
            if (words.length >= 2) {
              data.firstName = words[0];
              data.lastName = words.slice(1).join(' ');
              console.log("Found name (Approach B):", data.firstName, data.lastName);
              nameFound = true;
              break;
            }
          }
        }
      }
    }

    // Strategy 4: Extract job title
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const lowerLine = line.toLowerCase();
      
      // Skip if we found name here and it's early in document
      if (nameFound && i < 3) continue;
      
      if (jobTitleKeywords.some(keyword => lowerLine.includes(keyword))) {
        // Clean up the job title
        let jobTitle = line.replace(/^\W+|\W+$/g, '');
        
        // Remove common prefixes
        jobTitle = jobTitle.replace(/^(i am|as a|working as|currently)\s+/i, '');
        jobTitle = jobTitle.replace(/\s+(with|at|in|for|and)\s+.+$/i, '');
        
        if (jobTitle.length > 3 && jobTitle.length < 100) {
          data.jobTitle = jobTitle;
          console.log("Found job title:", data.jobTitle);
          break;
        }
      }
    }

    // Strategy 5: Extract address
    const addressPatterns = [
      /\d+\s+[^,\n]+,\s*[^,\n]+,\s*[A-Z]{2}\s*\d{5}/i,
      /\d+\s+[^,\n]+,\s*[^,\n]+/i,
      /[^,\n]+\s+(street|st|avenue|ave|road|rd|drive|dr|lane|ln|boulevard|blvd)\s+[^,\n]+/i
    ];
    
    for (const pattern of addressPatterns) {
      const match = text.match(pattern);
      if (match && !data.address) {
        data.address = match[0].trim();
        console.log("Found address:", data.address);
        break;
      }
    }

    // Strategy 6: Extract summary
    const summaryText = [];
    let inSummarySection = false;
    
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const upperLine = line.toUpperCase();
      
      // Check for summary section start
      if (upperLine.includes('SUMMARY') || upperLine.includes('PROFILE') || upperLine.includes('OBJECTIVE')) {
        inSummarySection = true;
        continue;
      }
      
      // Check for section end
      if (inSummarySection && (
        upperLine.includes('EXPERIENCE') || 
        upperLine.includes('EDUCATION') || 
        upperLine.includes('SKILLS') ||
        upperLine.includes('PROJECTS')
      )) {
        break;
      }
      
      // Collect summary content
      if (inSummarySection && line.length > 10) {
        summaryText.push(line);
      }
    }
    
    // If no formal summary, get first substantial paragraph
    if (summaryText.length === 0) {
      for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        if (
          line.length > 30 && 
          !emailRegex.test(line) &&
          !phoneRegex.test(line) &&
          !sectionHeaders.some(header => line.toUpperCase().includes(header))
        ) {
          summaryText.push(line);
          if (summaryText.length >= 3) break;
        }
      }
    }
    
    if (summaryText.length > 0) {
      data.summary = summaryText.join(' ').substring(0, 500);
      console.log("Found summary:", data.summary.substring(0, 100) + "...");
    }

    console.log("=== Final Parsed Data ===");
    console.log(data);
    console.log("=== End Parsing ===");
    
    return data;
  };

  const handleImageUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('image/')) {
      toast({
        title: "Invalid file type",
        description: "Please upload an image file (JPG, PNG, etc.)",
        variant: "destructive",
      });
      return;
    }

    // Validate file size
    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: "File too large",
        description: "Please upload an image smaller than 10MB",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);
    setUploadProgress(0);

    try {
      console.log("=== Starting OCR Processing ===");
      console.log("File name:", file.name);
      console.log("File size:", file.size);
      console.log("File type:", file.type);

      // Preprocess the image
      console.log("Preprocessing image...");
      const processedImageUrl = await preprocessImage(file);
      
      // Convert data URL to blob for Tesseract
      const response = await fetch(processedImageUrl);
      const blob = await response.blob();
      
      console.log("Starting OCR recognition...");
      
      const result = await Tesseract.recognize(
        blob,
        'eng',
        {
          logger: (m) => {
            console.log("OCR Status:", m.status, m.progress);
            if (m.status === 'recognizing text') {
              setUploadProgress(Math.round(m.progress * 100));
            }
          },
        }
      );

      const extractedText = result.data.text;
      console.log("=== OCR Results ===");
      console.log("Confidence:", result.data.confidence);
      console.log("Raw extracted text:", extractedText);
      console.log("Text length:", extractedText.length);
      
      onTextExtracted(extractedText);

      // Parse the extracted text
      const parsedData = parseResumeData(extractedText);
      onDataParsed(parsedData);

      toast({
        title: "Processing Complete!",
        description: `Extracted data with ${result.data.confidence.toFixed(1)}% confidence. Please review the filled information.`,
      });
    } catch (error) {
      console.error('OCR Error:', error);
      toast({
        title: "Processing failed",
        description: "Failed to process the image. Please try with a clearer, higher-quality image.",
        variant: "destructive",
      });
    } finally {
      setIsProcessing(false);
      setUploadProgress(0);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  return (
    <div className="mb-6 p-4 border-2 border-dashed border-gray-300 rounded-lg bg-gray-50">
      <div className="text-center">
        <FileText className="mx-auto h-12 w-12 text-gray-400 mb-3" />
        <h3 className="text-lg font-semibold text-gray-700 mb-2">
          Upload Resume Image
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          Upload a clear picture of your resume to automatically fill in the form fields
        </p>
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
          id="resume-image-upload"
        />
        
        <Button
          onClick={() => fileInputRef.current?.click()}
          disabled={isProcessing}
          className="bg-blue-600 hover:bg-blue-700 text-white"
        >
          {isProcessing ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Processing... {uploadProgress}%
            </>
          ) : (
            <>
              <Upload className="mr-2 h-4 w-4" />
              Choose Image
            </>
          )}
        </Button>
        
        {isProcessing && (
          <div className="mt-3">
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div 
                className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
          </div>
        )}
        
        <p className="text-xs text-gray-400 mt-3">
          For best results: Use clear, high-resolution images with good lighting
        </p>
      </div>
    </div>
  );
};

export default ResumeImageUpload;
