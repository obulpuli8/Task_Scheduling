import { createContext, useContext, useState, useCallback } from 'react';
import api from '../api/axios';

const TaskContext = createContext(null);

export function TaskProvider({ children }) {
  const [tasks, setTasks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [loadingTasks, setLoadingTasks] = useState(false);

  const fetchTasks = useCallback(async (date) => {
    setLoadingTasks(true);
    try {
      const dateStr = (date || selectedDate).toISOString().split('T')[0];
      const { data } = await api.get(`/tasks?date=${dateStr}`);
      setTasks(data);
    } catch (err) {
      console.error('Failed to fetch tasks', err);
    } finally {
      setLoadingTasks(false);
    }
  }, [selectedDate]);

  const createTask = async (taskData) => {
    const { data } = await api.post('/tasks', taskData);
    setTasks((prev) => [...prev, data].sort((a, b) => new Date(a.startTime) - new Date(b.startTime)));
    return data;
  };

  const updateTask = async (id, updates) => {
    const { data } = await api.put(`/tasks/${id}`, updates);
    setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
    return data;
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  const toggleComplete = async (id) => {
    const task = tasks.find((t) => t._id === id);
    if (!task) return;
    await updateTask(id, { completed: !task.completed });
  };

  const changeDate = (date) => {
    setSelectedDate(date);
    fetchTasks(date);
  };

  return (
    <TaskContext.Provider value={{
      tasks, selectedDate, loadingTasks,
      fetchTasks, createTask, updateTask, deleteTask, toggleComplete, changeDate,
    }}>
      {children}
    </TaskContext.Provider>
  );
}

export const useTasks = () => useContext(TaskContext);
