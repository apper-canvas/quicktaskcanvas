import { useNavigate } from "react-router-dom";
import ApperIcon from "@/components/ApperIcon";
import Button from "@/components/atoms/Button";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <div className="text-center">
        <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-full p-8 inline-block mb-6">
          <ApperIcon name="FileQuestion" size={80} className="text-primary" />
        </div>
        
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Page Not Found</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Oops! The page you're looking for doesn't exist. Let's get you back to managing your tasks.
        </p>
        
        <Button
          variant="primary"
          size="lg"
          onClick={() => navigate("/")}
        >
          <ApperIcon name="Home" size={20} className="mr-2" />
          Back to Home
        </Button>
      </div>
    </div>
  );
};

export default NotFound;