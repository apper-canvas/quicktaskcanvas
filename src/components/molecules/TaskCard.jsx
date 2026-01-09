import { motion } from "framer-motion";
import ApperIcon from "@/components/ApperIcon";
import Badge from "@/components/atoms/Badge";
import Checkbox from "@/components/atoms/Checkbox";
import Button from "@/components/atoms/Button";
import { format } from "date-fns";

const TaskCard = ({ task, onToggle, onEdit, onDelete }) => {
  const categoryLabels = {
    work: "Work",
    personal: "Personal",
    shopping: "Shopping",
    health: "Health"
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5"
    >
      <div className="flex items-start gap-4">
        <div className="pt-0.5">
          <Checkbox
            checked={task.completed}
            onChange={() => onToggle(task.id)}
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3 mb-2">
            <h3 className={`text-lg font-semibold text-gray-900 transition-all duration-200 ${task.completed ? "line-through text-gray-500" : ""}`}>
              {task.title}
            </h3>
            <Badge variant={task.category}>
              {categoryLabels[task.category]}
            </Badge>
          </div>
          
          {task.description && (
            <p className={`text-sm text-gray-600 mb-3 ${task.completed ? "line-through" : ""}`}>
              {task.description}
            </p>
          )}
          
          <div className="flex items-center justify-between">
            <span className="text-xs text-gray-500">
              {task.completed && task.completedAt
                ? `Completed ${format(new Date(task.completedAt), "MMM d, h:mm a")}`
                : `Created ${format(new Date(task.createdAt), "MMM d, h:mm a")}`
              }
            </span>
            
            <div className="flex gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onEdit(task)}
                className="hover:bg-gray-100"
              >
                <ApperIcon name="Edit2" size={16} />
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onDelete(task.id)}
                className="hover:bg-red-50 hover:text-red-600"
              >
                <ApperIcon name="Trash2" size={16} />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default TaskCard;