"use client";

import { useState } from "react";
import { Input } from "./ui/input";

export default function UploadFile() {
  const [loading, setLoading] = useState(false);
  const [uploadedUrl, setUploadedUrl] = useState("");
  const [isImage, setIsImage] = useState(false);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];

    if (!file) return;

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("file", file);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      console.log(data);

      setUploadedUrl(data.fileUrl);
      if (file.type.startsWith("image/")) {
        setIsImage(true);
      } else {
        setIsImage(false);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4 max-w-md mx-auto">
      <Input type="file" onChange={handleUpload} />

      {loading && <p>Uploading...</p>}

      {uploadedUrl && (
        <div>
          {isImage ? (
            <img src={uploadedUrl} alt="Uploaded" className="w-64 rounded" />
          ) : (
            <p>
              File uploaded successfully. Preview is not available for this file
              type.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
