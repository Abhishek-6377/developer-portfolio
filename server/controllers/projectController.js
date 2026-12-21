import Project from "../models/Project.js";
import slugify from "slugify";
import cloudinary from "../config/cloudinary.js";

const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder: "developer-portfolio/projects",
        resource_type: "image",
      },
      (error, result) => {
        if (error) return reject(error);

        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    );

    stream.end(file.buffer);
  });
};

const deleteCloudinaryImage = async (image) => {
  if (image?.publicId) {
    await cloudinary.uploader.destroy(image.publicId);
  }
};

// Upload project images
export const uploadProjectImages = async (req, res) => {
  try {
    if (!req.files?.coverImage?.length) {
      return res.status(400).json({
        success: false,
        message: "A cover image is required.",
      });
    }

    const coverImage = await uploadToCloudinary(
      req.files.coverImage[0]
    );

    const galleryFiles = req.files.gallery || [];

    const gallery = await Promise.all(
      galleryFiles.map(uploadToCloudinary)
    );

    return res.status(200).json({
      success: true,
      message: "Images uploaded successfully.",
      coverImage,
      gallery,
    });
  } catch (error) {
    console.error("Image upload error:", error.message);

    return res.status(500).json({
      success: false,
      message: "Image upload failed.",
    });
  }
};

// Public: get published projects
export const getPublishedProjects = async (req, res) => {
  try {
    const projects = await Project.find({ status: "published" })
      .sort({ featured: -1, createdAt: -1 });

    res.json({
      success: true,
      projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch projects.",
    });
  }
};

// Admin: get all projects
export const getAllProjects = async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });

    res.json({
      success: true,
      projects,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch projects.",
    });
  }
};

// Public: get one published project
export const getProjectBySlug = async (req, res) => {
  try {
    const project = await Project.findOne({
      slug: req.params.slug,
      status: "published",
    });

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    res.json({
      success: true,
      project,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Unable to fetch project.",
    });
  }
};

// Admin: create project
export const createProject = async (req, res) => {
  try {
    const {
      title,
      description,
      technologies,
      category,
      liveUrl,
      githubUrl,
      coverImage,
      gallery,
      featured,
      status,
    } = req.body;

    if (!title || !description || !category || !coverImage?.url || !coverImage?.publicId) {
      return res.status(400).json({
        success: false,
        message: "Title, description, category and cover image are required.",
      });
    }

    const slug = slugify(title, {
      lower: true,
      strict: true,
      trim: true,
    });

    const existingProject = await Project.findOne({ slug });

    if (existingProject) {
      return res.status(409).json({
        success: false,
        message: "A project with this title already exists. Choose another title.",
      });
    }

    const project = await Project.create({
      title,
      slug,
      description,
      technologies: Array.isArray(technologies) ? technologies : [],
      category,
      liveUrl: liveUrl || "",
      githubUrl: githubUrl || "",
      coverImage,
      gallery: Array.isArray(gallery) ? gallery : [],
      featured: Boolean(featured),
      status: status === "published" ? "published" : "draft",
    });

    res.status(201).json({
      success: true,
      message: "Project created successfully.",
      project,
    });
  } catch (error) {
    console.error("Create project error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to create project.",
    });
  }
};

// Admin: update project
export const updateProject = async (req, res) => {
  try {
    const updates = { ...req.body };

    delete updates._id;
    delete updates.slug;
    delete updates.createdAt;
    delete updates.updatedAt;

    if (updates.title) {
      updates.slug = slugify(updates.title, {
        lower: true,
        strict: true,
        trim: true,
      });

      const duplicate = await Project.findOne({
        slug: updates.slug,
        _id: { $ne: req.params.id },
      });

      if (duplicate) {
        return res.status(409).json({
          success: false,
          message: "Another project already uses this title.",
        });
      }
    }

    const project = await Project.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    res.json({
      success: true,
      message: "Project updated successfully.",
      project,
    });
  } catch (error) {
    console.error("Update project error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to update project.",
    });
  }
};

// Admin: delete project and its Cloudinary images
export const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: "Project not found.",
      });
    }

    const images = [
      project.coverImage,
      ...project.gallery,
    ];

    await Promise.allSettled(
      images.map(deleteCloudinaryImage)
    );

    await project.deleteOne();

    res.json({
      success: true,
      message: "Project deleted successfully.",
    });
  } catch (error) {
    console.error("Delete project error:", error.message);

    res.status(500).json({
      success: false,
      message: "Unable to delete project.",
    });
  }
};