import express from "express";

import {
  uploadProjectImages,
  getPublishedProjects,
  getAllProjects,
  getProjectBySlug,
  createProject,
  updateProject,
  deleteProject,
} from "../controllers/projectController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";
import { projectImageUpload } from "../middleware/uploadMiddleware.js";

const router = express.Router();

// Public routes
router.get("/", getPublishedProjects);
router.get("/:slug", getProjectBySlug);

// Protected admin routes
router.get("/admin/all", protectAdmin, getAllProjects);
router.post(
  "/upload-images",
  protectAdmin,
  projectImageUpload,
  uploadProjectImages
);
router.post("/", protectAdmin, createProject);
router.put("/:id", protectAdmin, updateProject);
router.delete("/:id", protectAdmin, deleteProject);

export default router;