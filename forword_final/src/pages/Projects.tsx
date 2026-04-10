import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { MoreHorizontal, Plus, FolderKanban, ChevronDown, ChevronRight, Target } from "lucide-react";
import { cn } from "@/lib/utils";

interface Task {
  id: string;
  title: string;
  dueDate: string;
  tags: string[];
  progress?: number;
  objectiveId: string;
}

interface Objective {
  id: string;
  title: string;
  description: string;
  progress: number;
  target: string;
  tasks: Task[];
}

interface Project {
  id: string;
  name: string;
  description: string;
  expanded: boolean;
  goal: string;
  objectives: Objective[];
  todoTasks: Task[];
}

const tagColors: Record<string, string> = {
  "Brand": "hsl(280, 65%, 70%)",
  "Marketing": "hsl(45, 70%, 60%)",
  "Systematic": "hsl(30, 60%, 65%)",
  "Doing": "hsl(45, 70%, 60%)",
  "Components": "hsl(140, 60%, 55%)",
  "Research": "hsl(140, 60%, 55%)",
  "Design": "hsl(200, 70%, 60%)",
  "Development": "hsl(260, 60%, 65%)",
};

const mockProjects: Project[] = [
  {
    id: "project-1",
    name: "Poetry Night Event",
    description: "시 낭독회 이벤트 기획 및 운영",
    expanded: true,
    goal: "성공적인 시 낭독회 개최를 통해 지역 문화 활성화",
    todoTasks: [
      {
        id: "todo-1",
        title: "행사장 레이아웃 설계",
        dueDate: "Mar 5, 2025",
        tags: ["Systematic"],
        objectiveId: "none",
      },
      {
        id: "todo-2",
        title: "음향 장비 점검",
        dueDate: "Mar 8, 2025",
        tags: ["Systematic"],
        objectiveId: "none",
      },
    ],
    objectives: [
      {
        id: "obj1",
        title: "참가자 100명 이상 유치",
        description: "온/오프라인 홍보를 통한 참석자 확보",
        progress: 45,
        target: "100명",
        tasks: [
          {
            id: "t1",
            title: "게스트 초대 목록 작성",
            dueDate: "Mar 7, 2025",
            tags: ["Marketing", "Research"],
            progress: 60,
            objectiveId: "obj1",
          },
          {
            id: "t2",
            title: "SNS 홍보 포스터 제작",
            dueDate: "Mar 10, 2025",
            tags: ["Brand", "Design"],
            progress: 30,
            objectiveId: "obj1",
          },
        ],
      },
      {
        id: "obj2",
        title: "만족도 평균 4.5점 이상 달성",
        description: "참가자 경험 최적화",
        progress: 20,
        target: "4.5/5.0",
        tasks: [
          {
            id: "t3",
            title: "참가자 피드백 설문 준비",
            dueDate: "Mar 12, 2025",
            tags: ["Research"],
            progress: 20,
            objectiveId: "obj2",
          },
        ],
      },
      {
        id: "obj3",
        title: "SNS 홍보 도달 5000명",
        description: "소셜 미디어 마케팅",
        progress: 65,
        target: "5000명",
        tasks: [
          {
            id: "t4",
            title: "인플루언서 협업 진행",
            dueDate: "Mar 15, 2025",
            tags: ["Marketing"],
            progress: 80,
            objectiveId: "obj3",
          },
          {
            id: "t5",
            title: "해시태그 캠페인 시작",
            dueDate: "Mar 8, 2025",
            tags: ["Marketing", "Brand"],
            progress: 50,
            objectiveId: "obj3",
          },
        ],
      },
    ],
  },
  {
    id: "project-2",
    name: "Flyer Design Project",
    description: "마케팅 전단지 디자인 프로젝트",
    expanded: false,
    goal: "브랜드 인지도 향상을 위한 효과적인 전단지 제작",
    todoTasks: [
      {
        id: "todo-3",
        title: "색상 팔레트 선정",
        dueDate: "Apr 1, 2025",
        tags: ["Design"],
        objectiveId: "none",
      },
    ],
    objectives: [
      {
        id: "obj4",
        title: "디자인 검토 승인 1차 완료",
        description: "내부 검토 및 승인 프로세스",
        progress: 40,
        target: "100%",
        tasks: [
          {
            id: "t6",
            title: "초안 작성",
            dueDate: "Apr 5, 2025",
            tags: ["Design", "Brand"],
            progress: 40,
            objectiveId: "obj4",
          },
        ],
      },
    ],
  },
];

const Projects = () => {
  const [projects, setProjects] = useState(mockProjects);

  const toggleProject = (projectId: string) => {
    setProjects(
      projects.map((p) =>
        p.id === projectId ? { ...p, expanded: !p.expanded } : p
      )
    );
  };

  return (
    <Layout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Projects</h1>
            <p className="text-muted-foreground mt-1">
              프로젝트별 태스크를 관리하고 진행 상황을 추적하세요
            </p>
          </div>
          <Button>
            <Plus size={16} className="mr-2" />
            새 프로젝트
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">전체 프로젝트</p>
              <p className="text-2xl font-bold text-foreground">{projects.length}</p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">전체 Objectives</p>
              <p className="text-2xl font-bold text-foreground">
                {projects.reduce((sum, p) => sum + p.objectives.length, 0)}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">진행 중인 태스크</p>
              <p className="text-2xl font-bold text-foreground">
                {projects.reduce((sum, p) => sum + p.objectives.reduce((s, o) => s + o.tasks.length, 0), 0)}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4">
              <p className="text-sm text-muted-foreground">평균 진행률</p>
              <p className="text-2xl font-bold text-foreground">
                {Math.round(projects.reduce((sum, p) => sum + p.objectives.reduce((s, o) => s + o.progress, 0) / p.objectives.length, 0) / projects.length)}%
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Projects List */}
        <div className="space-y-6">
          {projects.map((project) => (
            <Card key={project.id}>
              <CardHeader className="pb-4">
                <div
                  className="flex items-center justify-between cursor-pointer"
                  onClick={() => toggleProject(project.id)}
                >
                  <div className="flex items-center gap-3">
                    {project.expanded ? (
                      <ChevronDown size={20} className="text-muted-foreground" />
                    ) : (
                      <ChevronRight size={20} className="text-muted-foreground" />
                    )}
                    <FolderKanban className="text-primary" size={20} />
                    <div>
                      <CardTitle className="text-xl">{project.name}</CardTitle>
                      <p className="text-sm text-muted-foreground mt-1">
                        {project.description}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">
                      {project.objectives.length} objectives
                    </Badge>
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation();
                      }}
                    >
                      <MoreHorizontal size={18} />
                    </Button>
                  </div>
                </div>
              </CardHeader>

              {project.expanded && (
                <CardContent className="space-y-8">
                  {/* Project Goal */}
                  <div className="p-4 bg-primary/5 border-2 border-primary/20 rounded-xl">
                    <div className="flex items-center gap-2 mb-2">
                      <Target size={18} className="text-primary" />
                      <h3 className="font-bold text-foreground">프로젝트 목표</h3>
                    </div>
                    <p className="text-sm text-muted-foreground pl-6">{project.goal}</p>
                  </div>

                  {/* Two Column Layout: To Do + Objectives */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    {/* Left: To Do Tasks */}
                    <div className="lg:col-span-4">
                      <Card className="bg-muted/30">
                        <CardHeader className="pb-3">
                          <CardTitle className="text-base flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full bg-muted-foreground" />
                            To Do
                          </CardTitle>
                          <p className="text-xs text-muted-foreground">
                            일반 태스크 {project.todoTasks.length}개
                          </p>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {project.todoTasks.map((task) => (
                            <div
                              key={task.id}
                              className="bg-background border border-border rounded-lg p-3 hover:border-primary transition-all cursor-pointer"
                            >
                              <h5 className="font-semibold text-sm text-foreground mb-2">
                                {task.title}
                              </h5>
                              <p className="text-xs text-muted-foreground mb-2">
                                {task.dueDate}
                              </p>
                              <div className="flex flex-wrap gap-1.5">
                                {task.tags.map((tag, idx) => (
                                  <span
                                    key={idx}
                                    className="text-xs px-2 py-0.5 rounded-full font-medium"
                                    style={{
                                      backgroundColor: `${tagColors[tag] || "hsl(0, 0%, 80%)"}30`,
                                      color: tagColors[tag] || "hsl(0, 0%, 40%)",
                                    }}
                                  >
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                          {project.todoTasks.length === 0 && (
                            <p className="text-xs text-muted-foreground text-center py-4">
                              No tasks
                            </p>
                          )}
                          <Button variant="outline" size="sm" className="w-full">
                            <Plus size={14} className="mr-2" />
                            태스크 추가
                          </Button>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Right: Objectives & Tasks */}
                    <div className="lg:col-span-8 space-y-6">
                      {project.objectives.map((objective) => (
                        <Card key={objective.id} className="border-2 border-primary/20">
                          <CardHeader className="pb-3 bg-gradient-to-r from-primary/5 to-transparent">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <Target size={16} className="text-primary" />
                                  <CardTitle className="text-base">{objective.title}</CardTitle>
                                </div>
                                <p className="text-xs text-muted-foreground pl-6">
                                  {objective.description}
                                </p>
                              </div>
                              <Badge className="bg-primary/10 text-primary border-primary/20">
                                {objective.target}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2 pl-6">
                              <Progress value={objective.progress} className="h-2 flex-1" />
                              <span className="text-xs font-semibold text-foreground min-w-[45px] text-right">
                                {objective.progress}%
                              </span>
                            </div>
                          </CardHeader>
                          <CardContent className="pt-4">
                            <div className="space-y-2">
                              {objective.tasks.map((task) => (
                                <div
                                  key={task.id}
                                  className="p-3 bg-muted/30 border border-border rounded-lg hover:bg-muted/50 hover:border-primary/30 transition-all cursor-pointer"
                                >
                                  <div className="flex items-start justify-between mb-2">
                                    <h5 className="font-semibold text-sm text-foreground flex-1">
                                      {task.title}
                                    </h5>
                                    {task.progress !== undefined && (
                                      <Badge variant="secondary" className="text-xs">
                                        {task.progress}%
                                      </Badge>
                                    )}
                                  </div>
                                  <p className="text-xs text-muted-foreground mb-2">
                                    {task.dueDate}
                                  </p>
                                  <div className="flex flex-wrap gap-1.5 mb-2">
                                    {task.tags.map((tag, idx) => (
                                      <span
                                        key={idx}
                                        className="text-xs px-2 py-0.5 rounded-full font-medium"
                                        style={{
                                          backgroundColor: `${tagColors[tag] || "hsl(0, 0%, 80%)"}30`,
                                          color: tagColors[tag] || "hsl(0, 0%, 40%)",
                                        }}
                                      >
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                  {task.progress !== undefined && (
                                    <Progress value={task.progress} className="h-1.5 mt-2" />
                                  )}
                                </div>
                              ))}
                              <Button variant="outline" size="sm" className="w-full mt-2">
                                <Plus size={14} className="mr-2" />
                                태스크 추가
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
};

export default Projects;
