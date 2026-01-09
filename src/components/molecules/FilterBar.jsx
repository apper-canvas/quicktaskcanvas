import Button from "@/components/atoms/Button";
import { cn } from "@/utils/cn";

const FilterBar = ({ activeFilter, onFilterChange }) => {
  const filters = [
    { value: "all", label: "All Tasks" },
    { value: "active", label: "Active" },
    { value: "completed", label: "Completed" },
    { value: "work", label: "Work" },
    { value: "personal", label: "Personal" },
    { value: "shopping", label: "Shopping" },
    { value: "health", label: "Health" },
  ];

  return (
    <div className="flex flex-wrap gap-2">
      {filters.map((filter) => (
        <Button
          key={filter.value}
          variant={activeFilter === filter.value ? "primary" : "outline"}
          size="sm"
          onClick={() => onFilterChange(filter.value)}
          className={cn(
            "transition-all duration-200",
            activeFilter === filter.value && "scale-105"
          )}
        >
          {filter.label}
        </Button>
      ))}
    </div>
  );
};

export default FilterBar;