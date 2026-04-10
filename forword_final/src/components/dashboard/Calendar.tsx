import { useState } from "react";
import { Calendar as CalendarIcon, CheckSquare, Clock, StickyNote } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Calendar as CalendarComponent } from "@/components/ui/calendar";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface TodoItem {
  id: string;
  title: string;
  date: Date;
  completed: boolean;
  priority: "high" | "medium" | "low";
  type: "task" | "memo";
}

interface TimelineEvent {
  id: string;
  title: string;
  date: Date;
  time: string;
  type: "project" | "task" | "memo";
  color: string;
}

const mockTodos: TodoItem[] = [
  {
    id: "1",
    title: "UI Design 완료",
    date: new Date(),
    completed: false,
    priority: "high",
    type: "task",
  },
  {
    id: "2",
    title: "고객 인터뷰",
    date: new Date(),
    completed: true,
    priority: "medium",
    type: "task",
  },
  {
    id: "3",
    title: "Park Photo Exhibit",
    date: new Date(),
    completed: false,
    priority: "medium",
    type: "memo",
  },
  {
    id: "4",
    title: "Q1 리포트 작성",
    date: new Date(Date.now() + 86400000),
    completed: false,
    priority: "high",
    type: "task",
  },
  {
    id: "5",
    title: "프리랜서 시간 추적 툴",
    date: new Date(Date.now() + 86400000),
    completed: false,
    priority: "low",
    type: "memo",
  },
];

const mockTimeline: TimelineEvent[] = [
  { 
    id: "t1", 
    title: "UI Design 완료 예정", 
    date: new Date(), 
    time: "17:00",
    type: "task",
    color: "hsl(45, 70%, 60%)"
  },
  { 
    id: "t2", 
    title: "Poetry Night 이벤트", 
    date: new Date(), 
    time: "18:00",
    type: "project",
    color: "hsl(210, 65%, 50%)"
  },
  { 
    id: "t3", 
    title: "팀 회의 - Q1 전략", 
    date: new Date(Date.now() + 86400000), 
    time: "14:00",
    type: "task",
    color: "hsl(140, 60%, 45%)"
  },
];

const priorityColors = {
  high: "hsl(0, 72%, 55%)",
  medium: "hsl(45, 70%, 60%)",
  low: "hsl(140, 60%, 55%)",
};

export const Calendar = () => {
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  const todayTodos = mockTodos.filter(
    todo => todo.date.toDateString() === (date || new Date()).toDateString()
  );

  const todayTimeline = mockTimeline.filter(
    event => event.date.toDateString() === (date || new Date()).toDateString()
  );

  return (
    <Card className="hover:shadow-lg transition-all">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <CalendarIcon className="text-accent" size={18} />
          CALENDAR
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4 p-4">
        <div className="w-full">
          <CalendarComponent
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border w-full p-0"
            classNames={{
              months: "w-full",
              month: "w-full space-y-2",
              caption: "flex justify-center pt-1 relative items-center px-2",
              caption_label: "text-sm font-medium",
              nav: "space-x-1 flex items-center",
              nav_button: "h-6 w-6 bg-transparent p-0 opacity-50 hover:opacity-100",
              table: "w-full border-collapse",
              head_row: "flex w-full",
              head_cell: "text-muted-foreground rounded-md w-full font-normal text-[0.7rem]",
              row: "flex w-full mt-1",
              cell: "relative p-0 text-center text-xs focus-within:relative focus-within:z-20 w-full",
              day: "h-7 w-full p-0 font-normal aria-selected:opacity-100 hover:bg-accent rounded-md",
              day_selected: "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground",
              day_today: "bg-accent text-accent-foreground",
              day_outside: "text-muted-foreground opacity-50",
              day_disabled: "text-muted-foreground opacity-50",
              day_hidden: "invisible",
            }}
          />
        </div>
        
        {/* Tabs for Tasks, Memos, Timeline */}
        <Tabs defaultValue="tasks" className="pt-2 border-t border-border">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="tasks" className="text-xs">
              <CheckSquare size={12} className="mr-1" />
              Tasks
            </TabsTrigger>
            <TabsTrigger value="memos" className="text-xs">
              <StickyNote size={12} className="mr-1" />
              Memos
            </TabsTrigger>
            <TabsTrigger value="timeline" className="text-xs">
              <Clock size={12} className="mr-1" />
              Timeline
            </TabsTrigger>
          </TabsList>

          {/* Tasks Tab */}
          <TabsContent value="tasks" className="mt-3">
            <div className="space-y-2 max-h-[250px] overflow-y-auto">
              {todayTodos.filter(t => t.type === "task").length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">
                  선택한 날짜에 태스크가 없습니다
                </p>
              ) : (
                todayTodos.filter(t => t.type === "task").map((todo) => (
                  <div
                    key={todo.id}
                    className="flex items-start gap-2 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div 
                      className="w-1 h-full rounded-full flex-shrink-0 mt-1"
                      style={{ 
                        backgroundColor: priorityColors[todo.priority],
                        height: '16px'
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm ${todo.completed ? 'line-through text-muted-foreground' : 'text-foreground'}`}>
                        {todo.title}
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => {}}
                      className="mt-1 flex-shrink-0 cursor-pointer"
                    />
                  </div>
                ))
              )}
            </div>
          </TabsContent>

          {/* Memos Tab */}
          <TabsContent value="memos" className="mt-3">
            <div className="space-y-2 max-h-[250px] overflow-y-auto">
              {todayTodos.filter(t => t.type === "memo").length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">
                  선택한 날짜에 메모가 없습니다
                </p>
              ) : (
                todayTodos.filter(t => t.type === "memo").map((todo) => (
                  <div
                    key={todo.id}
                    className="flex items-start gap-2 p-2 rounded-lg hover:bg-muted/50 transition-colors cursor-pointer"
                  >
                    <div 
                      className="w-1 h-full rounded-full flex-shrink-0 mt-1"
                      style={{ 
                        backgroundColor: priorityColors[todo.priority],
                        height: '16px'
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-foreground">{todo.title}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </TabsContent>

          {/* Timeline Tab */}
          <TabsContent value="timeline" className="mt-3">
            <div className="space-y-3 max-h-[250px] overflow-y-auto">
              {todayTimeline.length === 0 ? (
                <p className="text-xs text-muted-foreground text-center py-4">
                  선택한 날짜에 이벤트가 없습니다
                </p>
              ) : (
                todayTimeline.map((event, index) => (
                  <div key={event.id} className="flex gap-2">
                    <div className="flex flex-col items-center">
                      <div 
                        className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5"
                        style={{ backgroundColor: event.color }}
                      />
                      {index < todayTimeline.length - 1 && (
                        <div className="w-px h-full bg-border mt-1" />
                      )}
                    </div>
                    <div className="flex-1 pb-3">
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-semibold text-xs text-foreground">{event.title}</h4>
                        <Badge 
                          variant="outline" 
                          className="text-[10px] h-4 px-1"
                          style={{
                            borderColor: event.color,
                            color: event.color,
                          }}
                        >
                          {event.type}
                        </Badge>
                      </div>
                      <p className="text-xs text-muted-foreground">{event.time}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};
