import { useTasks } from "@/contexts/TaskContext";
import { StatsCard } from "@/components/Dashboard/StatsCard";
import { TaskCard } from "@/components/Tasks/TaskCard";
import { Header } from "@/components/Layout/Header";
import { CheckSquare, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { useState } from "react";
import { Task } from "@/types/task";
import { TaskForm } from "@/components/Tasks/TaskForm";

export default function Dashboard() {
  const { tasks } = useTasks();
  const [editTask, setEditTask] = useState<Task | null>(null);

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === "completed").length;
  const pendingTasks = tasks.filter((t) => t.status === "pending").length;
  const todayDeadlines = tasks.filter(
    (t) => new Date(t.dueDate).toDateString() === new Date().toDateString()
  ).length;

  const categoryData = [
    { name: "Work", value: tasks.filter((t) => t.category === "Work").length, color: "hsl(var(--chart-1))" },
    { name: "Study", value: tasks.filter((t) => t.category === "Study").length, color: "hsl(var(--chart-2))" },
    { name: "Personal", value: tasks.filter((t) => t.category === "Personal").length, color: "hsl(var(--chart-3))" },
    { name: "Other", value: tasks.filter((t) => t.category === "Other").length, color: "hsl(var(--chart-4))" },
  ].filter((item) => item.value > 0);

  const upcomingTasks = tasks
    .filter((t) => t.status === "pending")
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  return (
    <>
      <Header title="Dashboard" />
      <div className="flex-1 space-y-6 p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatsCard
            title="Total Tasks"
            value={totalTasks}
            icon={CheckSquare}
            colorClass="bg-primary/10 text-primary"
          />
          <StatsCard
            title="Pending"
            value={pendingTasks}
            icon={Clock}
            colorClass="bg-warning/10 text-warning"
          />
          <StatsCard
            title="Completed"
            value={completedTasks}
            icon={CheckCircle2}
            colorClass="bg-success/10 text-success"
          />
          <StatsCard
            title="Today's Deadlines"
            value={todayDeadlines}
            icon={AlertCircle}
            colorClass="bg-destructive/10 text-destructive"
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Tasks by Category</CardTitle>
            </CardHeader>
            <CardContent>
              {categoryData.length > 0 ? (
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-[300px] flex items-center justify-center text-muted-foreground">
                  No tasks yet
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="glass-card">
            <CardHeader>
              <CardTitle>Upcoming Tasks</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 max-h-[300px] overflow-y-auto">
                {upcomingTasks.length > 0 ? (
                  upcomingTasks.map((task) => (
                    <TaskCard key={task.id} task={task} onEdit={setEditTask} />
                  ))
                ) : (
                  <div className="text-center text-muted-foreground py-8">
                    No pending tasks
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      <TaskForm open={!!editTask} onClose={() => setEditTask(null)} editTask={editTask} />
    </>
  );
}
