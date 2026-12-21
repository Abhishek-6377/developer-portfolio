
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Plus,
  Pencil,
  Trash2,
  LogOut,
  FolderKanban,
  Globe,
  FileEdit,
  RefreshCw,
} from "lucide-react";

import {
  getAdminProjects,
  adminLogout,
  isAdminLoggedIn,
  deleteProject,
} from "../services/projectService";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");

  const fetchProjects = async () => {
    try {
      setLoading(true);
      setError("");

      if (!isAdminLoggedIn()) {
        navigate("/admin", { replace: true });
        return;
      }

      const data = await getAdminProjects();
      setProjects(data.projects || []);
    } catch (err) {
      setError(err.message || "Unable to load projects.");

      if (
        err.message?.toLowerCase().includes("session") ||
        err.message?.toLowerCase().includes("token")
      ) {
        adminLogout();
        navigate("/admin", { replace: true });
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const handleLogout = () => {
    adminLogout();
    navigate("/admin", { replace: true });
  };

  const handleDelete = async (project) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${project.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      setDeletingId(project._id);
      await deleteProject(project._id);

      setProjects((previous) =>
        previous.filter((item) => item._id !== project._id)
      );
    } catch (err) {
      alert(err.message || "Unable to delete project.");
    } finally {
      setDeletingId("");
    }
  };

  const publishedCount = projects.filter(
    (project) => project.status === "published"
  ).length;

  const draftCount = projects.filter(
    (project) => project.status === "draft"
  ).length;

  const stats = [
    {
      label: "Total Projects",
      value: projects.length,
      icon: FolderKanban,
      color: "text-blue-600 bg-blue-500/10",
    },
    {
      label: "Published",
      value: publishedCount,
      icon: Globe,
      color: "text-green-600 bg-green-500/10",
    },
    {
      label: "Drafts",
      value: draftCount,
      icon: FileEdit,
      color: "text-orange-600 bg-orange-500/10",
    },
  ];

  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 text-gray-900 dark:bg-[#080d18] dark:text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-600">
              Portfolio Management
            </p>
            <h1 className="text-3xl font-bold sm:text-4xl">
              Admin Dashboard
            </h1>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              Manage your projects and portfolio content.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={fetchProjects}
              disabled={loading}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold transition hover:border-blue-500 dark:border-white/10 dark:bg-[#111827]"
            >
              <RefreshCw size={17} />
              Refresh
            </button>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold transition hover:border-red-500 hover:text-red-500 dark:border-white/10 dark:bg-[#111827]"
            >
              <LogOut size={17} />
              Logout
            </button>
          </div>
        </header>

        {/* Statistics */}
        <section className="mb-10 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.label}
                className="rounded-2xl border border-gray-200 bg-white p-6 dark:border-white/10 dark:bg-[#111827]"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {stat.label}
                    </p>
                    <h2 className="mt-2 text-3xl font-bold">
                      {stat.value}
                    </h2>
                  </div>

                  <div className={`rounded-xl p-3 ${stat.color}`}>
                    <Icon size={24} />
                  </div>
                </div>
              </div>
            );
          })}
        </section>

        {/* Project management */}
        <section className="overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-white/10 dark:bg-[#111827]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-200 p-5 dark:border-white/10 sm:p-6">
            <div>
              <h2 className="text-xl font-bold">Your Projects</h2>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Add, update or remove portfolio projects.
              </p>
            </div>

            <button
              onClick={() => navigate("/admin/projects/new")}
              className="flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              <Plus size={19} />
              Add Project
            </button>
          </div>

          <div className="p-5 sm:p-6">
            {loading ? (
              <div className="py-16 text-center text-gray-500">
                <RefreshCw className="mx-auto mb-3 animate-spin" size={28} />
                Loading projects...
              </div>
            ) : error ? (
              <div className="py-12 text-center">
                <p className="mb-4 text-red-500">{error}</p>
                <button
                  onClick={fetchProjects}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-white"
                >
                  Try Again
                </button>
              </div>
            ) : projects.length === 0 ? (
              <div className="py-16 text-center">
                <FolderKanban
                  size={42}
                  className="mx-auto mb-4 text-gray-400"
                />
                <h3 className="text-lg font-semibold">No projects yet</h3>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Add your first project to get started.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {projects.map((project) => (
                  <article
                    key={project._id}
                    className="flex flex-col gap-5 rounded-2xl border border-gray-200 p-4 dark:border-white/10 sm:flex-row sm:items-center"
                  >
                    <img
                      src={project.coverImage?.url}
                      alt={project.title}
                      className="h-40 w-full rounded-xl bg-gray-100 object-cover dark:bg-gray-800 sm:h-24 sm:w-36"
                    />

                    <div className="min-w-0 flex-1">
                      <div className="mb-2 flex flex-wrap items-center gap-2">
                        <h3 className="font-bold">{project.title}</h3>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            project.status === "published"
                              ? "bg-green-500/10 text-green-600"
                              : "bg-orange-500/10 text-orange-600"
                          }`}
                        >
                          {project.status}
                        </span>

                        {project.featured && (
                          <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-600">
                            Featured
                          </span>
                        )}
                      </div>

                      <p className="line-clamp-2 text-sm text-gray-500 dark:text-gray-400">
                        {project.description}
                      </p>

                      <p className="mt-2 text-xs text-gray-400">
                        {project.category} ·{" "}
                        {project.technologies?.length || 0} technologies
                      </p>
                    </div>

                    <div className="flex shrink-0 gap-2">
                      <button
                        onClick={() =>
                          navigate(`/admin/projects/edit/${project._id}`)
                        }
                        title="Edit project"
                        className="rounded-xl border border-gray-200 p-3 transition hover:border-blue-500 hover:text-blue-600 dark:border-white/10"
                      >
                        <Pencil size={18} />
                      </button>

                      <button
                        onClick={() => handleDelete(project)}
                        disabled={deletingId === project._id}
                        title="Delete project"
                        className="rounded-xl border border-gray-200 p-3 text-red-500 transition hover:border-red-500 disabled:opacity-50 dark:border-white/10"
                      >
                        {deletingId === project._id ? (
                          <RefreshCw size={18} className="animate-spin" />
                        ) : (
                          <Trash2 size={18} />
                        )}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
