import ApperIcon from "@/components/ApperIcon";

const Empty = ({ message = "No tasks yet", description = "Add your first task to get started!" }) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full p-8 mb-6">
        <ApperIcon name="CheckCircle2" size={64} className="text-primary" />
      </div>
      <h3 className="text-2xl font-semibold text-gray-900 mb-2">{message}</h3>
      <p className="text-gray-600 text-center max-w-md">{description}</p>
    </div>
  );
};

export default Empty;