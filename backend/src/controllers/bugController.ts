import { Request, Response, NextFunction } from 'express';
import Bug from '../models/Bug';

export const listBugs = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { status, priority, search, page = '1', limit = '12' } = req.query;
    const filters: any = {};

    if (status) filters.status = status;
    if (priority) filters.priority = priority;
    if (search) {
      filters.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const pageNumber = parseInt(page as string, 10) || 1;
    const pageSize = parseInt(limit as string, 10) || 12;

    const total = await Bug.countDocuments(filters);
    const bugs = await Bug.find(filters)
      .sort({ createdAt: -1 })
      .skip((pageNumber - 1) * pageSize)
      .limit(pageSize)
      .populate('reporter', 'name email role');

    res.json({ bugs, total, page: pageNumber, limit: pageSize });
  } catch (error) {
    next(error);
  }
};

export const createBug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { title, description, priority, status, screenshot } = req.body;
    const reporter = req.user?.id;
    if (!title || !description || !reporter) {
      return res.status(400).json({ message: 'Title, description and reporter are required' });
    }

    const bug = await Bug.create({ title, description, priority, status, screenshot, reporter });
    const createdBug = await bug.populate('reporter', 'name email role');
    res.status(201).json(createdBug);
  } catch (error) {
    next(error);
  }
};

export const updateBug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const update = req.body;
    const bug = await Bug.findByIdAndUpdate(id, update, { new: true }).populate('reporter', 'name email role');
    if (!bug) return res.status(404).json({ message: 'Bug not found' });
    res.json(bug);
  } catch (error) {
    next(error);
  }
};

export const deleteBug = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const bug = await Bug.findByIdAndDelete(id);
    if (!bug) return res.status(404).json({ message: 'Bug not found' });
    res.json({ message: 'Bug deleted successfully' });
  } catch (error) {
    next(error);
  }
};
