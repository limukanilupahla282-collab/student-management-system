
"use client";

import { Suspense, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Camera, UserRound } from "lucide-react";

import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";

function EditStudentContent() {
  const { id } = useParams();
  const router = useRouter();

  const [formData, setFormData] = useState({
    firstName: "",
    surname: "",
    age: "",
    email: "",
  });

  const [currentImage, setCurrentImage] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Fetch existing student information
  useEffect(() => {
    async function fetchStudent() {
      try {
        const response = await fetch(`/api/students/${id}`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Could not load student.");
        }

        const student = data.student;

        setFormData({
          firstName: student.firstName,
          surname: student.surname,
          age: String(student.age),
          email: student.email,
        });

        setCurrentImage(student.image || "");
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    if (id) fetchStudent();
  }, [id]);

  // Create preview for a newly selected image
  useEffect(() => {
    if (!selectedImage) {
      setPreviewUrl("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedImage);
    setPreviewUrl(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedImage]);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  // Validate selected profile photo
  function handleImageChange(event) {
    const file = event.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
    ];

    if (!allowedTypes.includes(file.type)) {
      setError("Please select a JPEG, PNG, WebP or GIF image.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5MB.");
      event.target.value = "";
      return;
    }

    setError("");
    setSelectedImage(file);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    setSaving(true);
    setError("");

    try {
      let imagePath = currentImage;

      // Upload a replacement photo if one was selected
      if (selectedImage) {
        const uploadData = new FormData();
        uploadData.append("image", selectedImage);

        const uploadResponse = await fetch("/api/upload", {
          method: "POST",
          body: uploadData,
        });

        const uploadResult = await uploadResponse.json();

        if (!uploadResponse.ok) {
          throw new Error(
            uploadResult.message || "Image upload failed."
          );
        }

        imagePath = uploadResult.image;
      }

      // Update student information
      const response = await fetch(`/api/students/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          age: Number(formData.age),
          image: imagePath || null,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not update student.");
      }

      router.push("/students");
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      <Sidebar />

      <main className="flex-1 min-w-0">
        <Header />

        <div className="p-4 sm:p-6 lg:p-8">
          <Link
            href="/students"
            className="inline-flex items-center gap-2 text-sm text-indigo-600 mb-5"
          >
            <ArrowLeft size={17} />
            Back to Students
          </Link>

          <h1 className="text-2xl font-bold text-slate-800">
            Edit Student
          </h1>

          <p className="text-sm text-slate-500 mt-1 mb-6">
            Update the student's information and profile photo.
          </p>

          <div className="max-w-2xl bg-white rounded-xl shadow-sm p-4 sm:p-6">
            {loading ? (
              <p>Loading student details...</p>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Profile photo */}
                <div>
                  <label className="block text-sm font-medium mb-3">
                    Student Profile Photo
                  </label>

                  <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
                    <div className="w-24 h-24 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center overflow-hidden border border-slate-200">
                      {previewUrl || currentImage ? (
                        <img
                          src={previewUrl || currentImage}
                          alt="Student profile"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <UserRound size={35} />
                      )}
                    </div>

                    <div>
                      <label className="flex items-center gap-2 bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg cursor-pointer hover:bg-indigo-100">
                        <Camera size={17} />
                        Change Photo

                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp,image/gif"
                          onChange={handleImageChange}
                          className="hidden"
                        />
                      </label>

                      <p className="text-xs text-slate-500 mt-2">
                        JPEG, PNG, WebP or GIF. Maximum 5MB.
                      </p>

                      {selectedImage && (
                        <p className="text-xs text-green-600 mt-1">
                          New photo selected.
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    First Name
                  </label>

                  <input
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg p-3"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Surname
                  </label>

                  <input
                    name="surname"
                    value={formData.surname}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg p-3"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Age
                  </label>

                  <input
                    type="number"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    required
                    min="1"
                    className="w-full border rounded-lg p-3"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg p-3"
                  />
                </div>

                {error && (
                  <p className="text-sm text-red-600 bg-red-50 p-3 rounded-lg">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={saving}
                  className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                >
                  {saving ? "Saving Changes..." : "Update Student"}
                </button>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default function EditStudentPage() {
  return (
    <Suspense fallback={<p className="p-6">Loading edit form...</p>}>
      <EditStudentContent />
    </Suspense>
  );
}
