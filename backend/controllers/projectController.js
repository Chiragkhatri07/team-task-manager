import Project from '../models/Project.js';
import User from '../models/User.js';

export const createProject = async (req, res, next) => {
  try {
    const { name } = req.body;
    const project = new Project({
      name,
      createdBy: req.user._id,
      members: [req.user._id],
    });

    const createdProject = await project.save();
    res.status(201).json(createdProject);
  } catch (error) {
    next(error);
  }
};

export const getProjects = async (req, res, next) => {
  try {
    // If admin, show all projects? Or just projects they are a member of.
    // The requirement says "User's projects". We will fetch projects where user is a member.
    const projects = await Project.find({ members: req.user._id }).populate('members', 'name email');
    res.json(projects);
  } catch (error) {
    next(error);
  }
};

export const addMember = async (req, res, next) => {
  try {
    const { email } = req.body;
    const project = await Project.findById(req.params.id);

    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    const user = await User.findOne({ email });
    if (!user) {
      res.status(404);
      throw new Error('User to add not found');
    }

    if (project.members.includes(user._id)) {
      res.status(400);
      throw new Error('User is already a member');
    }

    project.members.push(user._id);
    await project.save();

    res.json(project);
  } catch (error) {
    next(error);
  }
};
