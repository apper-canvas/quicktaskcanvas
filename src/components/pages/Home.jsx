import { useState, useEffect } from "react";
import { toast } from "react-toastify";
import taskService from "@/services/api/taskService";
import Header from "@/components/organisms/Header";
import QuickAdd from "@/components/molecules/QuickAdd";
import FilterBar from "@/components/molecules/FilterBar";
import TaskList from "@/components/organisms/TaskList";
import EditModal from "@/components/organisms/EditModal";
import DeleteModal from "@/components/organisms/DeleteModal";
import Loading from "@/components/ui/Loading";
import ErrorView from "@/components/ui/ErrorView";

const Home = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [editingTask, setEditingTask] = useState(null);
  const [deletingTaskId, setDeletingTaskId] = useState(null);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await taskService.getAll();
      setTasks(data);
    } catch (err) {
      setError("Failed to load tasks. Please try again.");
      toast.error("Failed to load tasks");
    } finally {
      setLoading(false);
    }
  };

  const handleAddTask = async (taskData) => {
    try {
      const newTask = await taskService.create(taskData);
      setTasks((prev) => [newTask, ...prev]);
      toast.success("Task added successfully!");
    } catch (err) {
      toast.error("Failed to add task");
    }
  };

  const handleToggleTask = async (taskId) => {
    try {
      const updatedTask = await taskService.toggleComplete(taskId);
      if (updatedTask) {
        setTasks((prev) =>
          prev.map((task) => (task.id === taskId ? updatedTask : task))
        );
        if (updatedTask.completed) {
          toast.success("Task completed! 🎉");
        } else {
          toast.info("Task marked as active");
        }
      }
    } catch (err) {
      toast.error("Failed to update task");
    }
  };

  const handleEditTask = async (updates) => {
    if (!editingTask) return;

    try {
      const updatedTask = await taskService.update(editingTask.id, updates);
      if (updatedTask) {
        setTasks((prev) =>
          prev.map((task) => (task.id === editingTask.id ? updatedTask : task))
        );
        setEditingTask(null);
        toast.success("Task updated successfully!");
      }
    } catch (err) {
      toast.error("Failed to update task");
    }
  };

  const handleDeleteTask = async () => {
    if (!deletingTaskId) return;

    try {
      const success = await taskService.delete(deletingTaskId);
      if (success) {
        setTasks((prev) => prev.filter((task) => task.id !== deletingTaskId));
        setDeletingTaskId(null);
        toast.success("Task deleted");
      }
    } catch (err) {
      toast.error("Failed to delete task");
    }
  };

  const getFilteredTasks = () => {
    if (activeFilter === "all") return tasks;
    if (activeFilter === "active") return tasks.filter((t) => !t.completed);
    if (activeFilter === "completed") return tasks.filter((t) => t.completed);
    return tasks.filter((t) => t.category === activeFilter);
  };

  const activeTasks = tasks.filter((t) => !t.completed).length;
  const filteredTasks = getFilteredTasks();

  if (loading) return <Loading />;
  if (error) return <ErrorView message={error} onRetry={loadTasks} />;

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <Header totalTasks={tasks.length} activeTasks={activeTasks} />
        
        <div className="space-y-6">
          <QuickAdd onAdd={handleAddTask} />
          
          <FilterBar
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
          />
          
          <TaskList
            tasks={filteredTasks}
            onToggle={handleToggleTask}
            onEdit={setEditingTask}
            onDelete={setDeletingTaskId}
          />
        </div>
      </div>

      <EditModal
        task={editingTask}
        onSave={handleEditTask}
        onClose={() => setEditingTask(null)}
      />

      <DeleteModal
        isOpen={!!deletingTaskId}
        onConfirm={handleDeleteTask}
        onClose={() => setDeletingTaskId(null)}
      />
    </div>
  );
};

export default Home;