import { useTasks } from "@/contexts/TaskContext";
import { Header } from "@/components/Layout/Header";
import { TaskCard } from "@/components/Tasks/TaskCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TaskCategory, Task } from "@/types/task";
import { useState } from "react";
import { TaskForm } from "@/components/Tasks/TaskForm";

const categories: TaskCategory[] = ["Work", "Study", "Personal", "Other"];

export default function Categories() {
  const { tasks } = useTasks();
  const [editTask, setEditTask] = useState<Task | null>(null);

  const getTasksByCategory = (category: TaskCategory) => {
    return tasks.filter((task) => task.category === category && task.status === "pending");
  };

  return (
    <>
      <Header title="Categories" />
      <div className="flex-1 space-y-6 p-6">
        <div className="grid gap-6">
          {categories.map((category) => {
            const categoryTasks = getTasksByCategory(category);
            return (
              <Card key={category} className="glass-card">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">{category}</CardTitle>
                    <Badge variant="secondary" className="text-sm">
                      {categoryTasks.length} {categoryTasks.length === 1 ? "task" : "tasks"}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  {categoryTasks.length > 0 ? (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                      {categoryTasks.map((task) => (
                        <TaskCard key={task.id} task={task} onEdit={setEditTask} />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      No tasks in this category
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
      <TaskForm open={!!editTask} onClose={() => setEditTask(null)} editTask={editTask} />
    </>
  );
}
