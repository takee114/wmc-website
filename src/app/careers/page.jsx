"use client";
import SecondNavBar from "@/components/SecondNavBar";
import React from "react";
import toast from "react-hot-toast";

function MainComponent() {
  const [files, setFiles] = React.useState([]);
  const [dragActive, setDragActive] = React.useState(false);
  const fileInputRef = React.useRef(null);

  // Form fields state
  const [formData, setFormData] = React.useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    cv: "",
  });

  const allowedTypes = [
    "application/pdf",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    "image/jpeg",
    "image/jpg",
    "image/png",
  ];
  const maxSize = 10 * 1024 * 1024; // 10MB

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateFile = (file) => {
    if (!allowedTypes.includes(file.type)) {
      return "File type not supported. Please upload PDF, DOCX, JPG, or PNG files.";
    }
    if (file.size > maxSize) {
      return "File size exceeds 10MB limit.";
    }
    return null;
  };

  const handleFiles = (newFiles) => {
    const validFiles = [];
    const errors = [];

    Array.from(newFiles).forEach((file) => {
      const error = validateFile(file);
      if (error) {
        errors.push(`${file.name}: ${error}`);
      } else {
        validFiles.push({
          id: Date.now() + Math.random(),
          file,
          name: file.name,
          size: file.size,
          progress: 0,
          status: "pending",
        });
      }
    });

    if (errors.length > 0) {
      toast.error(errors.join("\n"));
    }

    if (validFiles.length > 0) {
      setFiles((prev) => [...prev, ...validFiles]);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  };

  const handleFileInput = (e) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const removeFile = (id) => {
    setFiles((prev) => prev.filter((file) => file.id !== id));
  };

  const formatFileSize = (bytes) => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Simulated upload progress
  const simulateUpload = (fileId) => {
    const interval = setInterval(() => {
      setFiles((prev) =>
        prev.map((file) => {
          if (file.id === fileId) {
            if (file.progress >= 100) {
              clearInterval(interval);
              return { ...file, progress: 100, status: "completed" };
            }
            const newProgress = Math.min(file.progress + Math.random() * 20, 100);
            return {
              ...file,
              progress: newProgress,
              status: "uploading",
            };
          }
          return file;
        })
      );
    }, 300);
  };

  const uploadAllFiles = () => {
    files
      .filter((file) => file.status === "pending")
      .forEach((file) => {
        simulateUpload(file.id);
      });
    toast.success("Uploading started...");
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate fields
    if (!formData.name || !formData.email || !formData.phone || !formData.subject || !formData.cv) {
      toast.error("Please fill out all required fields.");
      return;
    }

    // Validate files
    if (files.length === 0) {
      toast.error("Please upload at least one document.");
      return;
    }

    if (files.some((f) => f.status !== "completed")) {
      toast.error("Please wait until all files finish uploading.");
      return;
    }

    // Simulate submit
    toast.promise(
      new Promise((resolve) => setTimeout(() => resolve("success"), 1500)),
      {
        loading: "Submitting application...",
        success: "Application submitted successfully! 🎉",
        error: "Submission failed. Please try again.",
      }
    );

    // Reset form after successful submit
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      cv: "",
    });
    setFiles([]);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-6">
      <SecondNavBar />
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-2xl shadow-xl p-10">
          <h1 className="text-3xl font-extrabold text-[#0A3161] mb-4 text-center tracking-wide">
            CAREERS
          </h1>
          <p className="text-base md:text-lg leading-relaxed text-gray-700 text-center mb-10">
            We'd love to have you join our team! Please use the form below to apply.
            Feel free to send in your resume even if you don't see the position
            you're looking for listed.
          </p>

          {/* ✅ Wrap everything in a form */}
          <form onSubmit={handleSubmit}>
            {/* Email Subject */}
            <div className="mb-6">
              <label
                htmlFor="subject"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email Subject Line *
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1362A1] focus:border-[#1362A1] transition-colors duration-200"
                placeholder="e.g., Application for Registered Nurse"
                required
              />
            </div>

            {/* Cover Letter */}
            <div className="mb-6">
              <label
                htmlFor="cv"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Cover Letter *
              </label>
              <textarea
                id="cv"
                name="cv"
                rows="4"
                value={formData.cv}
                onChange={handleInputChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1362A1] focus:border-[#1362A1] transition-colors duration-200"
                placeholder="Tell us a little about yourself and the role you are interested in."
                required
              ></textarea>
            </div>

            {/* Name, Email, Phone */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1362A1] focus:border-[#1362A1] transition-colors duration-200"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1362A1] focus:border-[#1362A1] transition-colors duration-200"
                  placeholder="Enter your email address"
                  required
                />
              </div>
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#1362A1] focus:border-[#1362A1] transition-colors duration-200"
                  placeholder="Enter your phone number"
                  required
                />
              </div>
            </div>

            {/* Resume Upload Section */}
            <h3 className="text-xl font-semibold text-[#0A3161] mb-6 flex items-center gap-2">
              <i className="fas fa-file-upload text-[#1362A1]"></i>
              Resume & Documents
            </h3>

            {/* Drag and Drop */}
            <div
              className={`relative border-2 border-dashed rounded-xl p-12 text-center transition-all duration-200 cursor-pointer ${
                dragActive
                  ? "border-[#1362A1] bg-blue-50"
                  : "border-gray-300 hover:border-[#B98C2E] hover:bg-gray-50"
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                onChange={handleFileInput}
                accept=".pdf,.docx,.jpg,.jpeg,.png"
                className="hidden"
              />

              <div className="space-y-4">
                <div className="mx-auto w-16 h-16 bg-[#1362A1] bg-opacity-10 rounded-full flex items-center justify-center">
                  <i className="fas fa-cloud-upload-alt text-3xl text-[#1362A1]"></i>
                </div>
                <div>
                  <p className="text-lg font-medium text-[#0A3161]">
                    Drag & drop your resume here or click to browse
                  </p>
                  <p className="text-sm text-gray-500 mt-2">
                    PDF, DOCX, JPG, PNG files up to 10MB each
                  </p>
                  <p className="text-xs text-[#1C603B] mt-2 font-medium">
                    You can upload multiple documents (Resume, Cover Letter, Certifications, etc.)
                  </p>
                </div>
              </div>
            </div>

            {/* Selected Files */}
            {files.length > 0 && (
              <div className="mt-8">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-[#0A3161]">
                    Selected Files ({files.length})
                  </h3>
                  {files.some((file) => file.status === "pending") && (
                    <button
                      type="button"
                      onClick={uploadAllFiles}
                      className="bg-[#1362A1] text-white px-6 py-2 rounded-lg hover:bg-[#0A3161] transition-colors duration-200 flex items-center gap-2"
                    >
                      <i className="fas fa-upload"></i>
                      Upload All
                    </button>
                  )}
                </div>

                <div className="space-y-3">
                  {files.map((fileItem) => (
                    <div
                      key={fileItem.id}
                      className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <div className="flex-shrink-0">
                            <i
                              className={`fas ${
                                fileItem.file.type.includes("pdf")
                                  ? "fa-file-pdf text-[#8A181A]"
                                  : fileItem.file.type.includes("word")
                                  ? "fa-file-word text-[#1362A1]"
                                  : "fa-file-image text-[#1C603B]"
                              } text-xl`}
                            ></i>
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-sm font-medium text-gray-900 truncate">
                              {fileItem.name}
                            </p>
                            <p className="text-xs text-gray-500">
                              {formatFileSize(fileItem.size)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span
                            className={`text-xs px-2 py-1 rounded-full ${
                              fileItem.status === "completed"
                                ? "bg-[#1C603B] bg-opacity-10 text-[#1C603B]"
                                : fileItem.status === "uploading"
                                ? "bg-[#1362A1] bg-opacity-10 text-[#1362A1]"
                                : "bg-gray-100 text-gray-800"
                            }`}
                          >
                            {fileItem.status === "completed"
                              ? "Completed"
                              : fileItem.status === "uploading"
                              ? "Uploading..."
                              : "Pending"}
                          </span>

                          <button
                            type="button"
                            onClick={() => removeFile(fileItem.id)}
                            className="text-[#8A181A] hover:text-red-700 p-1"
                            title="Remove file"
                          >
                            <i className="fas fa-times"></i>
                          </button>
                        </div>
                      </div>

                      {/* Progress */}
                      {(fileItem.status === "uploading" ||
                        fileItem.status === "completed") && (
                        <div className="mt-2">
                          <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                            <span>Progress</span>
                            <span>{Math.round(fileItem.progress)}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all duration-300 ${
                                fileItem.status === "completed"
                                  ? "bg-[#1C603B]"
                                  : "bg-[#1362A1]"
                              }`}
                              style={{ width: `${fileItem.progress}%` }}
                            ></div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Submit */}
            <div className="mt-8 flex justify-center">
              <button
                type="submit"
                className="bg-[#1C603B] text-white px-8 py-3 rounded-lg hover:bg-[#0A3161] transition-colors duration-200 flex items-center gap-2 text-lg font-medium"
              >
                <i className="fas fa-paper-plane"></i>
                Submit Application
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default MainComponent;
