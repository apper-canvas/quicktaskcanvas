import ApperIcon from "@/components/ApperIcon";

const Header = ({ totalTasks, activeTasks }) => {
  return (
    <div className="bg-gradient-to-br from-primary via-primary to-secondary text-white rounded-2xl p-8 shadow-lg mb-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <ApperIcon name="CheckSquare" size={32} />
            <h1 className="text-3xl font-bold">QuickTask</h1>
          </div>
          <p className="text-blue-100">Your vibrant task manager</p>
        </div>
        
        <div className="text-right">
          <div className="text-4xl font-bold mb-1">{activeTasks}</div>
          <div className="text-sm text-blue-100">
            of {totalTasks} {totalTasks === 1 ? "task" : "tasks"} active
          </div>
        </div>
      </div>
    </div>
  );
};

export default Header;