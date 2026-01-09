import tasksData from "@/services/mockData/tasks.json";

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const STORAGE_KEY = "quicktask_tasks";

const loadFromStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error("Error loading from localStorage:", error);
  }
  return [...tasksData];
};

const saveToStorage = (tasks) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error("Error saving to localStorage:", error);
  }
};

let tasks = loadFromStorage();

const taskService = {
  getAll: async () => {
    await delay(200);
    return [...tasks];
  },

  getById: async (id) => {
    await delay(150);
    const task = tasks.find(t => t.id === id);
    return task ? { ...task } : null;
  },

  create: async (taskData) => {
    await delay(300);
    const maxId = tasks.reduce((max, t) => Math.max(max, t.Id), 0);
    const newTask = {
      Id: maxId + 1,
      id: `task-${Date.now()}`,
      title: taskData.title,
      description: taskData.description || "",
      category: taskData.category,
      completed: false,
      createdAt: new Date().toISOString(),
      completedAt: null
    };
    tasks.push(newTask);
    saveToStorage(tasks);
    return { ...newTask };
  },

  update: async (id, updates) => {
    await delay(200);
    const index = tasks.findIndex(t => t.id === id);
    if (index !== -1) {
      tasks[index] = { ...tasks[index], ...updates };
      saveToStorage(tasks);
      return { ...tasks[index] };
    }
    return null;
  },

  delete: async (id) => {
    await delay(250);
    const initialLength = tasks.length;
    tasks = tasks.filter(t => t.id !== id);
    if (tasks.length < initialLength) {
      saveToStorage(tasks);
      return true;
    }
    return false;
  },

  toggleComplete: async (id) => {
    await delay(150);
    const task = tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
      task.completedAt = task.completed ? new Date().toISOString() : null;
      saveToStorage(tasks);
      return { ...task };
    }
    return null;
  }
};

export default taskService;