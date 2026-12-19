"use client";

import React, { useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import "react-quill/dist/quill.snow.css";

interface RichTextEditorProps {
  onRichTextEditorChange: (value: any) => void;
  defaultValue: string;
}

const RichTextEditor = ({
  onRichTextEditorChange,
  defaultValue,
}: RichTextEditorProps) => {
  const [value, setValue] = useState(defaultValue);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setValue(defaultValue);
  }, [defaultValue]);

  const modules = useMemo(
    () => ({
      toolbar: {
        container: [
          [{ header: [3, 4, 5, false] }],
          ["bold", "italic", "underline", "strike", "blockquote"],
          [{ color: [] }],
          [{ list: "ordered" }, { list: "bullet" }],
          ["link"],
          ["clean"],
        ],
      },
      clipboard: {
        matchVisual: true,
      },
    }),
    []
  );

  if (!mounted) {
    return (
      <div className="mt-2 border border-gray-300 rounded-md p-4 min-h-[150px] bg-gray-50">
        Loading editor...
      </div>
    );
  }

  const QuillEditor = dynamic(() => import("react-quill"), { ssr: false });

  return (
    <QuillEditor
      theme="snow"
      value={value}
      modules={modules}
      onChange={(e: any) => {
        setValue(e);
        onRichTextEditorChange({ target: { name: "workSummary", value: e } });
      }}
      className="mt-2"
      style={{ borderColor: "#E5E7EB" }}
    />
  );
};

export default RichTextEditor;
