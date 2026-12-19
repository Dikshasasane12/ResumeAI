import { useFormContext } from "@/lib/context/FormProvider";
import { themeColors } from "@/lib/utils";
import React from "react";

const SummaryPreview = () => {
  const { formData } = useFormContext();

  const formatSummaryForPreview = (text: string) => {
    if (!text) return "";
    
    return text.split('\n').map((line, index) => {
      // Bold headers (all caps lines) - Style them like other section headers
      if (line.match(/^[A-Z\s\d-]+$/) && line.length < 50) {
        return (
          <div key={index}>
            <div 
              className="text-center font-bold text-sm mb-2 mt-4"
              style={{
                color: formData?.themeColor || themeColors[0],
              }}
            >
              {line}
            </div>
            <hr
              style={{
                borderColor: formData?.themeColor || themeColors[0],
              }}
            />
          </div>
        );
      }
      
      // Bullet points
      if (line.startsWith('•')) {
        return (
          <div key={index} className="text-xs ml-4 mb-1 flex items-start">
            <span className="mr-2">•</span>
            <span>{line.substring(1).trim()}</span>
          </div>
        );
      }
      
      // Regular text
      if (line.trim()) {
        return (
          <div key={index} className="text-xs mb-1 text-justify">
            {line}
          </div>
        );
      }
      
      // Empty line for spacing
      return <div key={index} className="h-2"></div>;
    });
  };

  return (
    <div className="my-6">
      <h2
        className="text-center font-bold text-sm mb-2"
        style={{
          color: formData?.themeColor || themeColors[0],
        }}
      >
        Professional Summary
      </h2>
      <hr
        style={{
          borderColor: formData?.themeColor || themeColors[0],
        }}
      />
      <div className="text-justify mt-3">
        {formatSummaryForPreview(formData?.summary || "")}
      </div>
    </div>
  );
};

export default SummaryPreview;
