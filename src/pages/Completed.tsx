import { useTasks } from "@/contexts/TaskContext";
import { Header } from "@/components/Layout/Header";
import { TaskCard } from "@/components/Tasks/TaskCard";
import { Task } from "@/types/task";
import { useState } from "react";
import { TaskForm } from "@/components/Tasks/TaskForm";

export default function Completed() {
  const { tasks } = useTasks();
  const [editTask, setEditTask] = useState<Task | null>(null);

  const completedTasks = tasks.filter((task) => task.status === "completed");

  return (
    <>
      <Header title="Completed Tasks" />
      <div className="flex-1 space-y-6 p-6">
        {completedTasks.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {completedTasks.map((task) => (
              <TaskCard key={task.id} task={task} onEdit={setEditTask} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-muted-foreground">
            No completed tasks yet. Keep working on your goals!
          </div>
        )}
      </div>
      <TaskForm open={!!editTask} onClose={() => setEditTask(null)} editTask={editTask} />
    </>
  );
}
