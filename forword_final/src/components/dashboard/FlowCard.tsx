import { TrendingUp, Lightbulb, FileText } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

interface SuggestedNode {
  id: string;
  name: string;
  memoCount: number;
  color: string;
  memos: { id: string; title: string; preview: string }[];
}

// Mock data for nodes with enough ideas for conversion
const suggestedNodes: SuggestedNode[] = [
  { 
    id: "node1", 
    name: "Node1", 
    memoCount: 3, 
    color: "hsl(0, 70%, 60%)",
    memos: [
      { id: "m1", title: "사용자 피드백 분석", preview: "고객 인터뷰에서 얻은 주요 인사이트..." },
      { id: "m2", title: "경쟁사 리서치", preview: "시장 내 유사 서비스 분석 결과..." },
      { id: "m3", title: "기능 우선순위", preview: "MVP에 포함될 핵심 기능 정리..." },
    ]
  },
  { 
    id: "node2", 
    name: "Node2", 
    memoCount: 2, 
    color: "hsl(140, 60%, 55%)",
    memos: [
      { id: "m4", title: "디자인 시스템 아이디어", preview: "새로운 컴포넌트 라이브러리 구상..." },
      { id: "m5", title: "접근성 개선 방안", preview: "WCAG 가이드라인 준수를 위한..." },
    ]
  },
];

export const FlowCard = () => {
  const todayCaptures = 12;
  const lastWeekCaptures = 9;
  const activeProjects = 5;
  const lastWeekProjects = 4;
  
  const memoToProject = 65;
  const projectToOutput = 45;
  
  const captureChange = todayCaptures - lastWeekCaptures;
  const projectChange = activeProjects - lastWeekProjects;

  return (
    <Card className="hover:shadow-lg transition-all">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <TrendingUp className="text-primary" size={20} />
          GRAPH — FLOW
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* 통계 - 시각적 개선 */}
        <div className="relative">
          <div className="grid grid-cols-2 gap-4">
            {/* 오늘 캡처 */}
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 p-4 border border-primary/20">
              <div className="relative z-10">
                <p className="text-xs text-muted-foreground mb-2">오늘 캡처</p>
                <p className="text-4xl font-bold text-primary mb-1">{todayCaptures}</p>
                <div className="flex items-center gap-1">
                  <div className="px-2 py-0.5 bg-accent/20 rounded-full">
                    <p className="text-xs font-semibold text-accent">+{captureChange}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">전주 대비</p>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-20 h-20 bg-primary/5 rounded-full -mr-10 -mb-10" />
            </div>
            
            {/* 진행 중 */}
            <div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-accent/10 to-accent/5 p-4 border border-accent/20">
              <div className="relative z-10">
                <p className="text-xs text-muted-foreground mb-2">진행 중</p>
                <p className="text-4xl font-bold text-accent mb-1">{activeProjects}</p>
                <div className="flex items-center gap-1">
                  <div className="px-2 py-0.5 bg-primary/20 rounded-full">
                    <p className="text-xs font-semibold text-primary">+{projectChange}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">전주 대비</p>
                </div>
              </div>
              <div className="absolute bottom-0 right-0 w-20 h-20 bg-accent/5 rounded-full -mr-10 -mb-10" />
            </div>
          </div>
        </div>

        {/* 전환 제안 - 메모 리스트 포함 */}
        {suggestedNodes.length > 0 && (
          <div className="pt-4 border-t-2 border-primary/20">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-primary/10 rounded-lg">
                <Lightbulb size={18} className="text-primary" />
              </div>
              <div>
                <p className="font-bold text-base text-foreground">전환 제안</p>
                <p className="text-xs text-muted-foreground">프로젝트로 발전 가능한 노드</p>
              </div>
            </div>
            <div className="space-y-4">
              {suggestedNodes.map((node) => (
                <div
                  key={node.id}
                  className="p-4 bg-gradient-to-r from-primary/5 to-accent/5 border-2 border-primary/20 rounded-xl hover:border-primary/40 hover:shadow-md transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-3 h-3 rounded-full ring-2 ring-offset-2 ring-primary/30"
                        style={{ backgroundColor: node.color }}
                      />
                      <span className="font-bold text-foreground">{node.name}</span>
                    </div>
                    <Badge 
                      variant="secondary" 
                      className="bg-primary/10 text-primary font-semibold"
                    >
                      {node.memoCount} memos
                    </Badge>
                  </div>

                  {/* 메모 리스트 */}
                  <div className="space-y-2 mb-3">
                    {node.memos.map((memo) => (
                      <div 
                        key={memo.id}
                        className="flex items-start gap-2 p-2 bg-background/80 rounded-lg hover:bg-background transition-colors"
                      >
                        <FileText size={14} className="text-muted-foreground mt-0.5 flex-shrink-0" />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-foreground">{memo.title}</p>
                          <p className="text-xs text-muted-foreground truncate">{memo.preview}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator className="mb-3" />
                  
                  <Button 
                    size="sm" 
                    className="w-full bg-primary hover:bg-primary/90 font-semibold shadow-sm"
                  >
                    프로젝트로 전환
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};
