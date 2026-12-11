
import axios from 'axios';

const API_URL = 'http://localhost:5000/api/tasks';

export interface Task {
  id: number;
  title: string;
  completed: boolean;
}

export const getTasks = async (): Promise<Task[]> => {
  const response = await axios.get(API_URL);
  return response.data.data;
};

export const addTask = async (title: string): Promise<Task> => {
  const response = await axios.post(API_URL, { title });
  return response.data.data;
};

export const updateTask = async (
  id: number,
  completed: boolean
): Promise<Task> => {
  const response = await axios.put(`${API_URL}/${id}`, {
    completed
  });
  return response.data.data;
};

export const deleteTask = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};
