import { Badge } from "@/components/ui/badge";
import { useDrop } from "react-dnd";
import { ItemTypes, type DragItem, type Priority } from "@/types/dnd";
import { useUpdateEmailPriority } from "@/hooks/use-emails";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

interface PriorityZoneProps {
  priority: Priority;
  title: string;
  description: string;
  count: number;
  colorClasses: string;
  countClasses: string;
}

export function PriorityZone({ priority, title, description, count, colorClasses, countClasses }: PriorityZoneProps) {
  const updatePriority = useUpdateEmailPriority();
  const { toast } = useToast();

  const [{ isOver }, drop] = useDrop({
    accept: ItemTypes.EMAIL,
    drop: (item: DragItem) => {
      updatePriority.mutate({
        id: item.id,
        priority: priority,
      }, {
        onSuccess: () => {
          toast({
            title: "Priority Updated",
            description: `Email moved to ${title}`,
          });
        },
      });
      return { priority };
    },
    collect: (monitor) => ({
      isOver: monitor.isOver(),
    }),
  });

  return (
    <div
      ref={drop}
      className={cn(
        "p-3 rounded-lg border-2 border-dashed min-h-[60px] transition-colors",
        colorClasses,
        isOver && "border-blue-400 bg-blue-50"
      )}
      data-testid={`priority-zone-${priority}`}
    >
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium">{title}</span>
        <Badge variant="secondary" className={countClasses}>
          {count}
        </Badge>
      </div>
      <p className="text-xs opacity-75">{description}</p>
    </div>
  );
}
