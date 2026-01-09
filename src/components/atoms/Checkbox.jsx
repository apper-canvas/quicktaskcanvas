import { forwardRef } from "react";
import { cn } from "@/utils/cn";
import ApperIcon from "@/components/ApperIcon";

const Checkbox = forwardRef(({ 
  className,
  checked,
  onChange,
  ...props 
}, ref) => {
  return (
    <button
      ref={ref}
      type="button"
      role="checkbox"
      aria-checked={checked}
      onClick={onChange}
      className={cn(
        "w-5 h-5 rounded flex items-center justify-center transition-all duration-200 border-2",
        checked ? "bg-primary border-primary scale-110" : "bg-white border-gray-300 hover:border-primary hover:scale-105",
        className
      )}
      {...props}
    >
      {checked && (
        <ApperIcon name="Check" size={14} className="text-white" />
      )}
    </button>
  );
});

Checkbox.displayName = "Checkbox";

export default Checkbox;