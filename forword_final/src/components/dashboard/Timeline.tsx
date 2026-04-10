import { Calendar, Clock } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface TimelineEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: "project" | "task" | "memo";
  color: string;
}

const mockEvents: TimelineEvent[] = [
  { 
    id: "1", 
    title: "UI Design 완료 예정", 
    date: "오늘", 
    time: "17:00",
    type: "task",
    color: "hsl(45, 70%, 60%)"
  },
  { 
    id: "2", 
    title: "Poetry Night 이벤트", 
    date: "내일", 
    time: "18:00",
    type: "project",
    color: "hsl(210, 65%, 50%)"
  },
  { 
    id: "3", 
    title: "팀 회의 - Q1 전략", 
    date: "2일 후", 
    time: "14:00",
    type: "task",
    color: "hsl(140, 60%, 45%)"
  },
  { 
    id: "4", 
    title: "Flyer Design 리뷰", 
    date: "3일 후", 
    time: "10:00",
    type: "project",
    color: "hsl(210, 65%, 50%)"
  },
];

export const Timeline = () => {
  return (
    <Card className="hover:shadow-lg transition-all">
      <CardHeader className="pb-4">
        <CardTitle className="flex items-center gap-2 text-lg">
          <Clock className="text-primary" size={18} />
          TIMELINE
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {mockEvents.map((event, index) => (
            <div key={event.id} className="flex gap-3">
              {/* Timeline line */}
              <div className="flex flex-col items-center">
                <div 
                  className="w-2 h-2 rounded-full flex-shrink-0 mt-1.5"
                  style={{ backgroundColor: event.color }}
                />
                {index < mockEvents.length - 1 && (
                  <div className="w-px h-full bg-border mt-1" />
                )}
              </div>

              {/* Event content */}
              <div className="flex-1 pb-4">
                <div className="flex items-start justify-between mb-1">
                  <h4 className="font-semibold text-sm text-foreground">{event.title}</h4>
                  <Badge 
                    variant="outline" 
                    className="text-xs"
                    style={{
                      borderColor: event.color,
                      color: event.color,
                    }}
                  >
                    {event.type}
                  </Badge>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Calendar size={12} />
                  <span>{event.date}</span>
                  <span>•</span>
                  <span>{event.time}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};
