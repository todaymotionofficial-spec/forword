import { StickyNote, ChevronRight, CheckSquare } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface Memo {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  node: string;
  nodeColor: string;
  projectId?: string;
  format?: string;
  device?: "mobile" | "desktop";
}

const mockMemos: Memo[] = [
  { 
    id: "1", 
    title: "Park Photo Exhibit",
    content: "Open-air gallery • Theme: \"Lviv on Film\" - city in analog photos", 
    createdAt: "2시간 전",
    node: "Node1",
    nodeColor: "hsl(210, 65%, 50%)",
    format: "Inspiration",
    device: "mobile",
  },
  { 
    id: "2", 
    title: "프리랜서 시간 추적 툴", 
    content: "자동 시간 기록 • 프로젝트별 리포트 생성 • 청구서 자동화", 
    createdAt: "5시간 전", 
    node: "Node1",
    nodeColor: "hsl(210, 65%, 50%)",
    format: "아이디어",
    device: "desktop",
  },
  { 
    id: "3", 
    title: "고객 인터뷰 인사이트", 
    content: "복잡한 UI가 주요 페인포인트 • 간단한 온보딩 필요", 
    createdAt: "어제",
    node: "Node2",
    nodeColor: "hsl(140, 60%, 45%)",
    projectId: "proj-1",
    format: "리서치",
    device: "desktop",
  },
  { 
    id: "4", 
    title: "Q1 마케팅 전략", 
    content: "SNS 콘텐츠 강화 • 인플루언서 협업 • 커뮤니티 구축", 
    createdAt: "2일 전", 
    node: "Node2",
    nodeColor: "hsl(140, 60%, 45%)",
    projectId: "proj-2",
    format: "전략",
    device: "mobile",
  },
  { 
    id: "5", 
    title: "AI 챗봇 UX 개선안", 
    content: "자연스러운 대화 흐름 • 컨텍스트 유지 • 빠른 응답 속도", 
    createdAt: "3일 전",
    node: "Node1",
    nodeColor: "hsl(210, 65%, 50%)",
    format: "아이디어",
    device: "desktop",
  },
  { 
    id: "6", 
    title: "디자인 시스템 구축", 
    content: "일관된 컴포넌트 라이브러리 • 접근성 고려 • 다크모드 지원", 
    createdAt: "4일 전",
    node: "Node2",
    nodeColor: "hsl(140, 60%, 45%)",
    format: "기획",
    device: "mobile",
  },
];

export const MemoCard = () => {
  const todayMemos = mockMemos.filter(m => m.createdAt.includes("시간 전") || m.createdAt === "오늘");
  
  return (
    <Card className="border-2 border-primary/20 bg-gradient-to-br from-background to-primary/5 hover:shadow-xl hover:shadow-primary/10 transition-all">
      <CardHeader className="pb-4 border-b border-primary/20 bg-gradient-to-r from-primary/10 to-transparent">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <div className="p-1.5 bg-primary/20 rounded-lg">
              <StickyNote className="text-primary" size={18} />
            </div>
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent font-bold">
              MEMO
            </span>
          </CardTitle>
          <div className="flex items-center gap-2">
            <Badge className="bg-primary/20 text-primary border-primary/30 text-xs">
              오늘 {todayMemos.length}개
            </Badge>
            <Badge className="bg-gradient-to-r from-primary/30 to-accent/30 text-foreground border-0">
              {mockMemos.length}
            </Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-4">
        {mockMemos.map((memo) => (
          <div
            key={memo.id}
            className="relative p-4 rounded-xl border-2 border-primary/20 hover:border-primary/50 bg-gradient-to-br from-background to-primary/5 hover:shadow-lg hover:shadow-primary/20 transition-all cursor-pointer group overflow-hidden"
          >
            {/* Gradient accent corner */}
            <div className="absolute -top-6 -right-6 w-20 h-20 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity" />
            
            {/* Node indicator */}
            <div 
              className="absolute top-2 left-2 w-2 h-2 rounded-full ring-2 ring-offset-2 ring-background"
              style={{ backgroundColor: memo.nodeColor }}
            />
            
            <div className="relative">
              {/* Header */}
              <div className="flex items-start justify-between mb-3 pl-4">
                <div className="flex-1 min-w-0">
                  <Badge 
                    variant="outline"
                    className="text-xs mb-2 border-primary/30"
                    style={{
                      backgroundColor: `${memo.nodeColor}15`,
                      color: memo.nodeColor,
                      borderColor: memo.nodeColor,
                    }}
                  >
                    {memo.node}
                  </Badge>
                  <h4 className="font-bold text-sm text-foreground leading-tight line-clamp-2">
                    {memo.title}
                  </h4>
                </div>
                <span className="text-lg flex-shrink-0 ml-2 opacity-60 group-hover:opacity-100 transition-opacity">
                  {memo.device === "mobile" ? "📱" : "💻"}
                </span>
              </div>

              {/* Content */}
              <p className="text-xs text-muted-foreground line-clamp-2 mb-3 leading-relaxed">
                {memo.content}
              </p>

              {/* Footer */}
              <div className="flex items-center justify-between pt-2 border-t border-border/30">
                <span className="text-xs font-medium text-primary/70">{memo.createdAt}</span>
                {memo.format && (
                  <Badge variant="secondary" className="text-xs h-5 bg-accent/20 text-accent-foreground">
                    {memo.format}
                  </Badge>
                )}
                {memo.projectId && (
                  <CheckSquare size={14} className="text-primary opacity-50 group-hover:opacity-100 transition-opacity" />
                )}
              </div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
