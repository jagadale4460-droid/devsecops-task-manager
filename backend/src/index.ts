import express from 'express';
import type { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { randomInt } from 'node:crypto';
import connectDB from './config/db.js';
import Task from './models/task.js';
import { isValidTaskTitle } from './utils/validation.js';

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173'
}));

app.use(express.json({ limit: '10kb' }));

// Health check API
app.get('/health', (_req: Request, res: Response) => {
  const connected = mongoose.connection.readyState === 1;

  res.status(connected ? 200 : 503).json({
    status: connected ? 'UP' : 'DOWN',
    database: connected ? 'Connected' : 'Disconnected'
  });
});

// GET - Retrieve all tasks
app.get('/api/tasks', async (_req: Request, res: Response) => {
  try {
    const tasks = await Task.find().sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: tasks.length,
      data: tasks
    });

  } catch {
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve tasks'
    });
  }
});

// POST - Create a new task
app.post('/api/tasks', async (req: Request, res: Response) => {
  try {
    const { title } = req.body ?? {};

    if (
      typeof title !== 'string' ||
      !title.trim() ||
      title.trim().length > 200
    ) {
      return res.status(400).json({
        success: false,
        message: 'Task title must contain 1 to 200 characters'
      });
    }

    const newTask = await Task.create({
      id: randomInt(1, 2 ** 48 - 1),
      title: title.trim(),
      completed: false
    });

    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: newTask
    });

  } catch {
    res.status(500).json({
      success: false,
      message: 'Failed to create task'
    });
  }
});

// PUT - Update an existing task
app.put('/api/tasks/:id', async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    const { title, completed } = req.body ?? {};

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID'
      });
    }

    const updates: {
      title?: string;
      completed?: boolean;
    } = {};

    if (title !== undefined) {
      if (
        typeof title !== 'string' ||
        !title.trim() ||
        title.trim().length > 200
      ) {
        return res.status(400).json({
          success: false,
          message: 'Invalid task title'
        });
      }

      updates.title = title.trim();
    }

    if (completed !== undefined) {
      if (typeof completed !== 'boolean') {
        return res.status(400).json({
          success: false,
          message: 'Completed must be a boolean'
        });
      }

      updates.completed = completed;
    }

    if (Object.keys(updates).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No valid fields to update'
      });
    }

    const updatedTask = await Task.findOneAndUpdate(
      { id },
      { $set: updates },
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask
    });

  } catch {
    res.status(500).json({
      success: false,
      message: 'Failed to update task'
    });
  }
});

// DELETE - Delete a task
app.delete('/api/tasks/:id', async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isSafeInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Invalid task ID'
      });
    }

    const deletedTask = await Task.findOneAndDelete({ id });

    if (!deletedTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task deleted successfully'
    });

  } catch {
    res.status(500).json({
      success: false,
      message: 'Failed to delete task'
    });
  }
});

// Connect database and start server
const startServer = async (): Promise<void> => {
  try {
    await connectDB();
    await Task.init();

    app.listen(PORT, () => {
      console.log(`Backend server running on port ${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
    });

  } catch {
    console.error('Failed to initialize backend');
    process.exit(1);
  }
};

void startServer();