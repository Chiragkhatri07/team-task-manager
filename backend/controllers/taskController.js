import Task from '../models/Task.js';
import Project from '../models/Project.js';

export const createTask = async (req, res, next) => {
  try {
    const { title, description, projectId, assignedTo, dueDate } = req.body;

    const project = await Project.findById(projectId);
    if (!project) {
      res.status(404);
      throw new Error('Project not found');
    }

    if (!project.members.includes(assignedTo)) {
      res.status(400);
      throw new Error('Assigned user must be a member of the project');
    }

    const task = new Task({
      title,
      description,
      projectId,
      assignedTo,
      dueDate,
    });

    const createdTask = await task.save();
    res.status(201).json(createdTask);
  } catch (error) {
    next(error);
  }
};

export const getTasks = async (req, res, next) => {
  try {
    let tasks;
    if (req.user.role === 'admin') {
      // Admin sees all tasks for their projects
      const projects = await Project.find({ members: req.user._id });
      const projectIds = projects.map(p => p._id);
      tasks = await Task.find({ projectId: { $in: projectIds } })
        .populate('projectId', 'name')
        .populate('assignedTo', 'name');
    } else {
      // Member sees only tasks assigned to them
      tasks = await Task.find({ assignedTo: req.user._id })
        .populate('projectId', 'name')
        .populate('assignedTo', 'name');
    }
    res.json(tasks);
  } catch (error) {
    next(error);
  }
};

export const updateTaskStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    const task = await Task.findById(req.params.id);

    if (!task) {
      res.status(404);
      throw new Error('Task not found');
    }

    // Admins can update any task, members only their own
    if (req.user.role !== 'admin' && task.assignedTo.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to update this task');
    }

    task.status = status;
    const updatedTask = await task.save();
    res.json(updatedTask);
  } catch (error) {
    next(error);
  }
};
