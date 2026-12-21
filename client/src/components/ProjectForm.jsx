
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ImagePlus,
  X,
  Plus,
  Save,
  LoaderCircle,
  Upload,
} from "lucide-react";

import {
  getAdminProjects,
  uploadProjectImages,
  createProject,
  updateProject,
} from "../services/projectService";

const initialForm = {
  title: "",
  description: "",
  category: "Full Stack",
  technologies: [],
  liveUrl: "",
  githubUrl: "",
  featured: false,
  status: "draft",
};

const categories = [
  "Full Stack",
  "AI & Full Stack",
  "Frontend",
  "Backend",
  "AI / Machine Learning",
  "Other",
];

export default function ProjectForm() {
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditing = Boolean(id);

  const [form, setForm] = useState(initialForm);
  const [technologyInput, setTechnologyInput] = useState("");

  const [coverFile, setCoverFile] = useState(null);
  const [galleryFiles, setGalleryFiles] = useState([]);

  const [coverPreview, setCoverPreview] = useState("");
  const [galleryPreviews, setGalleryPreviews] = useState([]);

  const [existingGallery, setExistingGallery] = useState([]);
  const [loadingProject, setLoadingProject] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  // Load existing project when editing
  useEffect(() => {
    if (!id) return;

    const loadProject = async () => {
      try {
        setLoadingProject(true);

        const data = await getAdminProjects();
        const project = data.projects?.find(
          (item) => item._id === id
        );

        if (!project) {
          throw new Error("Project not found.");
        }

        setForm({
          title: project.title || "",
          description: project.description || "",
          category: project.category || "Full Stack",
          technologies: project.technologies || [],
          liveUrl: project.liveUrl || "",
          githubUrl: project.githubUrl || "",
          featured: Boolean(project.featured),
          status: project.status || "draft",
        });

        setCoverPreview(project.coverImage?.url || "");
        setExistingGallery(project.gallery || []);
      } catch (err) {
        setError(err.message || "Unable to load project.");
      } finally {
        setLoadingProject(false);
      }
    };

    loadProject();
  }, [id]);

  // Clean up temporary image preview URLs
  useEffect(() => {
    return () => {
      if (coverPreview.startsWith("blob:")) {
        URL.revokeObjectURL(coverPreview);
      }

      galleryPreviews.forEach((url) => {
        URL.revokeObjectURL(url);
      });
    };
  }, [coverPreview, galleryPreviews]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleCoverChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid cover image.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError("Cover image must be smaller than 5 MB.");
      e.target.value = "";
      return;
    }

    setError("");
    setCoverFile(file);
    setCoverPreview(URL.createObjectURL(file));
  };

  const handleGalleryChange = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (selectedFiles.length + galleryFiles.length > 8) {
      setError("You can upload a maximum of 8 new gallery images.");
      e.target.value = "";
      return;
    }

    const invalidFile = selectedFiles.find(
      (file) =>
        !file.type.startsWith("image/") ||
        file.size > 5 * 1024 * 1024
    );

    if (invalidFile) {
      setError("Every gallery image must be an image smaller than 5 MB.");
      e.target.value = "";
      return;
    }

    setError("");

    setGalleryFiles((previous) => [...previous, ...selectedFiles]);

    setGalleryPreviews((previous) => [
      ...previous,
      ...selectedFiles.map((file) => URL.createObjectURL(file)),
    ]);

    e.target.value = "";
  };

  const removeGalleryImage = (index) => {
    setGalleryFiles((previous) =>
      previous.filter((_, i) => i !== index)
    );

    setGalleryPreviews((previous) =>
      previous.filter((_, i) => i !== index)
    );
  };

  const addTechnology = () => {
    const technology = technologyInput.trim();

    if (
      technology &&
      !form.technologies.some(
        (item) => item.toLowerCase() === technology.toLowerCase()
      )
    ) {
      setForm((previous) => ({
        ...previous,
        technologies: [...previous.technologies, technology],
      }));
    }

    setTechnologyInput("");
  };

  const removeTechnology = (technology) => {
    setForm((previous) => ({
      ...previous,
      technologies: previous.technologies.filter(
        (item) => item !== technology
      ),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.title.trim() || !form.description.trim()) {
      setError("Please enter the project title and description.");
      return;
    }

    if (!isEditing && !coverFile) {
      setError("Please upload a cover image.");
      return;
    }

    if (galleryFiles.length > 0 && !coverFile) {
      setError(
        "Please select a cover image too when uploading new gallery images."
      );
      return;
    }

    try {
      setSaving(true);

      let coverImage;
      let gallery = existingGallery;

      // Upload images when a new cover is selected
      if (coverFile) {
        const uploadResult = await uploadProjectImages(
          coverFile,
          galleryFiles
        );

        coverImage = uploadResult.coverImage;

        gallery = [
          ...existingGallery,
          ...(uploadResult.gallery || []),
        ];
      }

      const projectData = {
        ...form,
        title: form.title.trim(),
        description: form.description.trim(),
        technologies: form.technologies,
        liveUrl: form.liveUrl.trim(),
        githubUrl: form.githubUrl.trim(),
        ...(coverImage ? { coverImage } : {}),
        ...(coverFile ? { gallery } : {}),
      };

      if (isEditing) {
        await updateProject(id, projectData);
      } else {
        await createProject(projectData);
      }

      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(err.message || "Unable to save project.");
    } finally {
      setSaving(false);
    }
  };

  if (loadingProject) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50 dark:bg-[#080d18]">
        <LoaderCircle className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 text-gray-900 dark:bg-[#080d18] dark:text-white sm:px-8">
      <div className="mx-auto max-w-4xl">

        <button
          type="button"
          onClick={() => navigate("/admin/dashboard")}
          className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-blue-600 dark:text-gray-400"
        >
          <ArrowLeft size={18} />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-blue-600">
            Portfolio Management
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            {isEditing ? "Edit Project" : "Add New Project"}
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Add the details and screenshots of your project.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-7">

          {/* Basic information */}
          <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-[#111827] sm:p-7">
            <h2 className="text-lg font-bold">Basic Information</h2>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Project Title *
              </label>

              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                required
                maxLength={100}
                placeholder="e.g. JEV Market Radar"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 dark:border-white/10 dark:bg-[#0b1220]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Description *
              </label>

              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                required
                maxLength={2000}
                rows={5}
                placeholder="Explain what your project does..."
                className="w-full resize-y rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-blue-500 dark:border-white/10 dark:bg-[#0b1220]"
              />

              <p className="mt-1 text-right text-xs text-gray-400">
                {form.description.length}/2000
              </p>
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Category *
              </label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-[#0b1220]"
              >
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </section>

          {/* Technologies */}
          <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-[#111827] sm:p-7">
            <h2 className="text-lg font-bold">Technologies Used</h2>

            <div className="flex gap-2">
              <input
                value={technologyInput}
                onChange={(e) => setTechnologyInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addTechnology();
                  }
                }}
                placeholder="e.g. React, MongoDB"
                className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-[#0b1220]"
              />

              <button
                type="button"
                onClick={addTechnology}
                className="rounded-xl bg-blue-600 px-4 text-white transition hover:bg-blue-700"
              >
                <Plus size={20} />
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {form.technologies.map((technology) => (
                <span
                  key={technology}
                  className="inline-flex items-center gap-2 rounded-lg bg-blue-500/10 px-3 py-2 text-sm font-semibold text-blue-600"
                >
                  {technology}

                  <button
                    type="button"
                    onClick={() => removeTechnology(technology)}
                    aria-label={`Remove ${technology}`}
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}

              {form.technologies.length === 0 && (
                <p className="text-sm text-gray-400">
                  No technologies added yet.
                </p>
              )}
            </div>
          </section>

          {/* Images */}
          <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-[#111827] sm:p-7">
            <h2 className="text-lg font-bold">Project Images</h2>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Cover Image *
              </label>

              <label className="flex min-h-44 cursor-pointer flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 text-center transition hover:border-blue-500 dark:border-white/20 dark:bg-[#0b1220]">
                {coverPreview ? (
                  <img
                    src={coverPreview}
                    alt="Project cover preview"
                    className="h-56 w-full object-cover"
                  />
                ) : (
                  <>
                    <ImagePlus size={34} className="mb-3 text-blue-600" />
                    <span className="text-sm font-semibold">
                      Click to upload cover image
                    </span>
                    <span className="mt-1 text-xs text-gray-400">
                      JPG, PNG or WebP · Maximum 5 MB
                    </span>
                  </>
                )}

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleCoverChange}
                  className="hidden"
                />
              </label>

              {isEditing && (
                <p className="mt-2 text-xs text-gray-400">
                  Leave the existing cover unchanged or select a new cover.
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Gallery Images
              </label>

              <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-gray-300 p-5 text-sm font-semibold text-blue-600 transition hover:border-blue-500 dark:border-white/20">
                <Upload size={19} />
                Select Gallery Images
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleGalleryChange}
                  className="hidden"
                />
              </label>

              <p className="mt-2 text-xs text-gray-400">
                Up to 8 new images, maximum 5 MB each.
              </p>

              {existingGallery.length > 0 && (
                <>
                  <p className="mb-3 mt-5 text-sm font-semibold">
                    Existing Gallery
                  </p>

                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {existingGallery.map((image, index) => (
                      <img
                        key={image.publicId || index}
                        src={image.url}
                        alt={`Existing project screenshot ${index + 1}`}
                        className="h-28 w-full rounded-lg object-cover"
                      />
                    ))}
                  </div>
                </>
              )}

              {galleryPreviews.length > 0 && (
                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {galleryPreviews.map((preview, index) => (
                    <div key={preview} className="relative">
                      <img
                        src={preview}
                        alt={`New gallery preview ${index + 1}`}
                        className="h-28 w-full rounded-lg object-cover"
                      />

                      <button
                        type="button"
                        onClick={() => removeGalleryImage(index)}
                        aria-label="Remove gallery image"
                        className="absolute right-2 top-2 rounded-full bg-black/70 p-1 text-white"
                      >
                        <X size={15} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* Links */}
          <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-[#111827] sm:p-7">
            <h2 className="text-lg font-bold">Project Links</h2>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                GitHub URL
              </label>

              <input
                type="url"
                name="githubUrl"
                value={form.githubUrl}
                onChange={handleChange}
                placeholder="https://github.com/username/project"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-[#0b1220]"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Live Demo URL
              </label>

              <input
                type="url"
                name="liveUrl"
                value={form.liveUrl}
                onChange={handleChange}
                placeholder="https://your-project.com"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-[#0b1220]"
              />
            </div>
          </section>

          {/* Publishing */}
          <section className="space-y-5 rounded-2xl border border-gray-200 bg-white p-5 dark:border-white/10 dark:bg-[#111827] sm:p-7">
            <h2 className="text-lg font-bold">Publishing Settings</h2>

            <div>
              <label className="mb-2 block text-sm font-semibold">
                Project Status
              </label>

              <select
                name="status"
                value={form.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none focus:border-blue-500 dark:border-white/10 dark:bg-[#0b1220]"
              >
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select>
            </div>

            <label className="flex cursor-pointer items-center gap-3">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm((previous) => ({
                    ...previous,
                    featured: e.target.checked,
                  }))
                }
                className="h-5 w-5 accent-blue-600"
              />

              <span className="text-sm font-semibold">
                Feature this project on my portfolio
              </span>
            </label>
          </section>

          {error && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400"
            >
              {error}
            </div>
          )}

          {/* Actions */}
          <div className="flex flex-wrap justify-end gap-3 pb-10">
            <button
              type="button"
              onClick={() => navigate("/admin/dashboard")}
              disabled={saving}
              className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold transition hover:border-gray-500 dark:border-white/20"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {saving ? (
                <>
                  <LoaderCircle className="animate-spin" size={18} />
                  Saving...
                </>
              ) : (
                <>
                  <Save size={18} />
                  {isEditing ? "Update Project" : "Save Project"}
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
