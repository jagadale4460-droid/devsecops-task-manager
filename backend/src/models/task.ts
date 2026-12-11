import mongoose, { Schema } from 'mongoose';

interface ITask {
  id: number;
  title: string;
  completed: boolean;
}

const taskSchema = new Schema<ITask>(
  {
    id: {
      type: Number,
      required: true,
      unique: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200
    },
    completed: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const Task = mongoose.model<ITask>('Task', taskSchema);

export default Task;