import { FolderKanban, MoreHorizontal, Plus } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface Task {
  id: string;
  title: string;
  dueDate: string;
  tags: string[];
  assignee?: string;
  progress?: number;
}

interface Column {
  id: string;
  title: string;
  color: string;
  tasks: Task[];
}

const mockColumns: Column[] = [
  {
    id: "todo",
    title: "To Do",
    color: "hsl(0, 0%, 60%)",
    tasks: [
      { 
        id: "1", 
        title: "Notes-Lean", 
        dueDate: "Aug 1, 2020 4:05 PM",
        tags: ["Brand", "Marketing", "Systematic"],
        assignee: "Vadim M.",
        progress: 66
      },
      { 
        id: "2", 
        title: "Notes", 
        dueDate: "Aug 1, 2020 4:05 PM",
        tags: ["Research"],
      },
    ]
  },
  {
    id: "inprogress",
    title: "In Progress",
    color: "hsl(45, 70%, 60%)",
    tasks: [
      { 
        id: "3", 
        title: "UI Design", 
        dueDate: "Aug 1, 2020 4:05 PM",
        tags: ["Brand", "Doing", "Systematic"],
      },
    ]
  },
  {
    id: "complete",
    title: "Complete",
    color: "hsl(140, 60%, 55%)",
    tasks: [
      { 
        id: "4", 
        title: "UI Kit", 
        dueDate: "Sep 12, 2024 4:005 PM",
        tags: ["Components", "Systematic"],
      },
      { 
        id: "5", 
        title: "Style research", 
        dueDate: "Aug 22, 2024 5:23 PM",
        tags: ["Brand", "Doing", "Systematic"],
      },
    ]
  },
];

const tagColors: Record<string, string> = {
  "Brand": "hsl(280, 65%, 70%)",
  "Marketing": "hsl(45, 70%, 60%)",
  "Systematic": "hsl(30, 60%, 65%)",
  "Doing": "hsl(45, 70%, 60%)",
  "Components": "hsl(140, 60%, 55%)",
  "Research": "hsl(140, 60%, 55%)",
};

export const ProjectsCard = () => {
  return (
    <Card className="hover:shadow-lg transition-all">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <FolderKanban className="text-primary" size={18} />
            PROJECTS
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent>
        {/* Kanban Board */}
        <div className="flex gap-4 overflow-x-auto pb-2">
          {mockColumns.map((column) => (
            <div key={column.id} className="flex-shrink-0 w-72">
              {/* Column Header */}
              <div className="flex items-center justify-between mb-3 px-2">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: column.color }}
                  />
                  <h3 className="font-semibold text-sm text-foreground">
                    {column.title} ({column.tasks.length})
                  </h3>
                </div>
                <div className="flex items-center gap-1">
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <MoreHorizontal size={14} />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-6 w-6">
                    <Plus size={14} />
                  </Button>
                </div>
              </div>

              {/* Tasks */}
              <div className="space-y-3">
                {column.tasks.map((task) => (
                  <div
                    key={task.id}
                    className="bg-card border border-border rounded-lg p-3 hover:shadow-md transition-all cursor-pointer group"
                  >
                    {/* Task Header */}
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-semibold text-sm text-foreground flex-1">
                        {task.title}
                      </h4>
                      <Button variant="ghost" size="icon" className="h-5 w-5 -mt-1 -mr-1">
                        <MoreHorizontal size={12} />
                      </Button>
                    </div>

                    {/* Date */}
                    <p className="text-xs text-muted-foreground mb-3">{task.dueDate}</p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {task.tags.map((tag, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-2 py-1 rounded-full font-medium"
                          style={{
                            backgroundColor: `${tagColors[tag] || 'hsl(0, 0%, 80%)'}30`,
                            color: tagColors[tag] || 'hsl(0, 0%, 40%)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Progress */}
                    {task.progress !== undefined && (
                      <div className="mb-2">
                        <div className="flex items-center justify-between mb-1">
                          <Progress value={task.progress} className="h-1.5 flex-1" />
                          <span className="text-xs font-semibold text-foreground ml-2">
                            {task.progress}%
                          </span>
                        </div>
                      </div>
                    )}

                    {/* Assignee */}
                    {task.assignee && (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                          <span className="text-xs font-medium text-primary">
                            {task.assignee.charAt(0)}
                          </span>
                        </div>
                        <span className="text-xs text-muted-foreground">{task.assignee}</span>
                      </div>
                    )}
                  </div>
                ))}
                
                {/* Add New Button */}
                <Button 
                  variant="ghost" 
                  className="w-full justify-start text-muted-foreground hover:text-foreground text-sm h-8"
                >
                  <Plus size={14} className="mr-1" />
                  New
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
