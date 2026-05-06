import express from 'express';
import { createProject, getProjects, addMember } from '../controllers/projectController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getProjects)
  .post(protect, admin, createProject);

router.post('/:id/add-member', protect, admin, addMember);

export default router;
