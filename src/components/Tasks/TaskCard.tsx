import { Task } from "@/types/task";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Trash2, Check, Calendar, FolderKanban } from "lucide-react";
import { useTasks } from "@/contexts/TaskContext";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
}

export function TaskCard({ task, onEdit }: TaskCardProps) {
  const { deleteTask, toggleTaskStatus } = useTasks();

  const priorityClass = {
    High: "priority-high",
    Medium: "priority-medium",
    Low: "priority-low",
  }[task.priority];

  const isOverdue = new Date(task.dueDate) < new Date() && task.status === "pending";

  return (
    <Card className={cn("glass-card smooth-transition hover:shadow-xl", task.status === "completed" && "opacity-60")}>
      <CardContent className="p-4">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-2">
              <h3 className={cn("font-semibold text-lg", task.status === "completed" && "line-through text-muted-foreground")}>
                {task.title}
              </h3>
              <Badge className={cn("text-xs px-2 py-0.5 border", priorityClass)}>
                {task.priority}
              </Badge>
            </div>
            
            {task.description && (
              <p className="text-sm text-muted-foreground">{task.description}</p>
            )}

            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <div className="flex items-center gap-1">
                <FolderKanban className="h-3 w-3" />
                <span>{task.category}</span>
              </div>
              <div className={cn("flex items-center gap-1", isOverdue && "text-destructive")}>
                <Calendar className="h-3 w-3" />
                <span>{format(new Date(task.dueDate), "MMM dd, yyyy")}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => toggleTaskStatus(task.id)}
              className="smooth-transition"
            >
              <Check className={cn("h-4 w-4", task.status === "completed" && "text-success")} />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(task)}
              disabled={task.status === "completed"}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => deleteTask(task.id)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
