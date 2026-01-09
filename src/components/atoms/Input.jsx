import { forwardRef } from "react";
import { cn } from "@/utils/cn";

const Input = forwardRef(({ 
  className, 
  type = "text",
  error,
  ...props 
}, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        "w-full px-4 py-2 rounded-lg border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors duration-200 text-gray-900 placeholder:text-gray-400",
        error && "border-red-500 focus:border-red-500",
        className
      )}
      {...props}
    />
  );
});

Input.displayName = "Input";

export default Input;