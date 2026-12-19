"use client";

import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { generateSummary } from "@/lib/actions/gemini.actions";
import { updateResume } from "@/lib/actions/resume.actions";
import { useFormContext } from "@/lib/context/FormProvider";
import { Brain, Loader2 } from "lucide-react";
import React, { useRef, useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { SummaryValidationSchema } from "@/lib/validations/resume"; // Sesuaikan path

const SummaryForm = ({ params }: { params: { id: string } }) => {
  const listRef = useRef<HTMLDivElement>(null);
  const { formData, handleInputChange } = useFormContext();
  const [summary, setSummary] = useState(formData?.summary || "");
  const [isLoading, setIsLoading] = useState(false);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [aiGeneratedSummaryList, setAiGeneratedSummaryList] = useState<any[]>(
    []
  );
  const [showQuestionnaire, setShowQuestionnaire] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(formData?.summary || "");
  const [userResponses, setUserResponses] = useState({
    experienceLevel: '',
    keyAchievements: '',
    technicalSkills: '',
    careerGoals: '',
    industry: '',
  });
  const { toast } = useToast();

  const form = useForm<z.infer<typeof SummaryValidationSchema>>({
    resolver: zodResolver(SummaryValidationSchema),
    mode: "onChange",
    defaultValues: {
      summary: formData?.summary || "",
    },
  });

  useEffect(() => {
    if (formData?.summary) {
      form.reset({ summary: formData.summary });
    }
  }, [formData, form]);

  const handleSummaryChange = (newSummary: string) => {
    setSummary(newSummary);
    setEditText(newSummary);

    handleInputChange({
      target: { name: "summary", value: newSummary },
    });
    
    // Also update the form field
    form.setValue("summary", newSummary);
  };

  const handleEditToggle = () => {
    if (isEditing) {
      // Save the edited text
      handleSummaryChange(editText);
    }
    setIsEditing(!isEditing);
  };

  const formatSummaryForDisplay = (text: string) => {
    if (!text) return "";
    return text;
  };

  const generateSummaryFromAI = async () => {
    setShowQuestionnaire(true);
  };

  const handleQuestionnaireSubmit = async () => {
    setIsAiLoading(true);
    setShowQuestionnaire(false);
    
    const result = await generateSummary(formData?.jobTitle, userResponses);
    setAiGeneratedSummaryList(result);
    setIsAiLoading(false);

    setTimeout(() => {
      listRef?.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 100);
  };

  const handleResponseChange = (field: string, value: string) => {
    setUserResponses(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const onSave = async (data: z.infer<typeof SummaryValidationSchema>) => {
    setIsLoading(true);
    const updates = { summary: data.summary };
    const result = await updateResume({ resumeId: params.id, updates });

    if (result.success) {
      toast({
        title: "Information saved.",
        description: "Summary updated successfully.",
        className: "bg-white",
      });
    } else {
      toast({
        title: "Uh Oh! Something went wrong.",
        description: result?.error,
        variant: "destructive",
        className: "bg-white",
      });
    }
    setIsLoading(false);
  };

  return (
    <div>
      <div className="p-5 shadow-lg rounded-lg border-t-primary-700 border-t-4 bg-white">
        <h2 className="text-lg font-semibold leading-none tracking-tight">
          Summary
        </h2>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Add summary about your job
        </p>

        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSave)} className="mt-5 space-y-2">
            <FormField
              control={form.control}
              name="summary"
              render={({ field }) => (
                <FormItem>
                  <div className="flex justify-between items-end">
                    <FormLabel className="text-slate-700 font-semibold text-md">
                      Summary:
                    </FormLabel>
                    <Button
                      variant="outline"
                      onClick={generateSummaryFromAI}
                      type="button"
                      size="sm"
                      className="border-primary text-primary flex gap-2"
                      disabled={isAiLoading}
                    >
                      {isAiLoading ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Brain className="h-4 w-4" />
                      )}{" "}
                      Generate from AI
                    </Button>
                  </div>
                  <FormControl>
                    <div>
                      {isEditing ? (
                        <Textarea
                          className={`no-focus min-h-[20em] font-mono text-sm ${
                            form.formState.errors.summary ? "error" : ""
                          }`}
                          value={editText}
                          onChange={(e) => {
                            setEditText(e.target.value);
                            field.onChange(e);
                          }}
                          style={{ whiteSpace: 'pre-wrap', lineHeight: '1.5' }}
                        />
                      ) : (
                        <div 
                          className="min-h-[20em] p-4 border border-gray-300 rounded-md bg-white text-sm leading-relaxed font-mono"
                          style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}
                        >
                          {summary || 'Click "Edit Summary" to add your professional summary...'}
                        </div>
                      )}
                      <div className="mt-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={handleEditToggle}
                          className="text-xs"
                        >
                          {isEditing ? "Save Summary" : "Edit Summary"}
                        </Button>
                      </div>
                    </div>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <div className="flex justify-end">
              <Button
                className="mt-3 bg-primary-700 hover:bg-primary-800 text-white"
                type="submit"
                disabled={isLoading || !form.formState.isValid}
              >
                {isLoading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" /> &nbsp; Saving
                  </>
                ) : (
                  "Save"
                )}
              </Button>
            </div>
          </form>
        </Form>
      </div>

      {/* Questionnaire Modal */}
      {showQuestionnaire && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4">Tell us more about yourself</h2>
            <p className="text-gray-600 mb-6">This will help us generate a better, more personalized summary for your resume.</p>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What is your experience level?
                </label>
                <select
                  value={userResponses.experienceLevel}
                  onChange={(e) => handleResponseChange('experienceLevel', e.target.value)}
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                >
                  <option value="">Select experience level</option>
                  <option value="Fresher">Fresher (0-2 years)</option>
                  <option value="Mid Level">Mid Level (2-5 years)</option>
                  <option value="Senior">Senior (5-10 years)</option>
                  <option value="Lead/Manager">Lead/Manager (10+ years)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What are your key achievements? (Optional)
                </label>
                <textarea
                  value={userResponses.keyAchievements}
                  onChange={(e) => handleResponseChange('keyAchievements', e.target.value)}
                  placeholder="e.g., Led a team that increased revenue by 30%, Developed an award-winning project..."
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent h-24"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What are your main technical skills?
                </label>
                <textarea
                  value={userResponses.technicalSkills}
                  onChange={(e) => handleResponseChange('technicalSkills', e.target.value)}
                  placeholder="e.g., JavaScript, React, Node.js, Python, Machine Learning..."
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent h-24"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What are your career goals?
                </label>
                <textarea
                  value={userResponses.careerGoals}
                  onChange={(e) => handleResponseChange('careerGoals', e.target.value)}
                  placeholder="e.g., Become a senior software architect, Lead a development team, Work on AI/ML projects..."
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent h-24"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  What industry/field do you work in?
                </label>
                <input
                  type="text"
                  value={userResponses.industry}
                  onChange={(e) => handleResponseChange('industry', e.target.value)}
                  placeholder="e.g., Software Development, Data Science, Finance, Healthcare..."
                  className="w-full p-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-3 mt-6">
              <Button
                variant="outline"
                onClick={() => setShowQuestionnaire(false)}
                className="border-gray-300"
              >
                Cancel
              </Button>
              <Button
                onClick={handleQuestionnaireSubmit}
                className="bg-primary-700 hover:bg-primary-800 text-white"
                disabled={!userResponses.experienceLevel || !userResponses.technicalSkills || !userResponses.industry}
              >
                Generate Summary
              </Button>
            </div>
          </div>
        </div>
      )}

      {aiGeneratedSummaryList.length > 0 && (
        <div className="my-5" ref={listRef}>
          <h2 className="font-bold text-lg">Suggestions</h2>
          {aiGeneratedSummaryList?.map((item: any, index: number) => (
            <div
              key={index}
              onClick={() => {
                if (!isAiLoading && item?.summary) {
                  handleSummaryChange(item.summary);
                }
              }}
              className={`p-6 shadow-lg my-4 rounded-lg border-t-4 hover:border-primary-500 transition-all hover:shadow-xl ${
                isAiLoading ? "cursor-not-allowed opacity-50" : "cursor-pointer"
              }`}
              aria-disabled={isAiLoading}
            >
              <div className="flex justify-between items-start mb-3">
                <h3 className="font-bold text-lg text-primary-700">
                  Professional Summary
                </h3>
                <span className="text-sm bg-primary-100 text-primary-700 px-3 py-1 rounded-full">
                  {item?.experience_level || 'Custom'}
                </span>
              </div>
              <div 
                className="text-gray-700 leading-relaxed text-sm bg-gray-50 p-4 rounded border font-mono"
                style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}
              >
                {item?.summary}
              </div>
              <div className="mt-4 pt-3 border-t border-gray-200">
                <p className="text-sm text-gray-500 italic">
                  Click to use this summary
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default SummaryForm;
