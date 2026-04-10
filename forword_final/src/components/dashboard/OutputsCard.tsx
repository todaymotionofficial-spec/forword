import { FileText, ChevronRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Output {
  id: string;
  title: string;
  type: string;
  status: "초안" | "리뷰중" | "배포";
  date: string;
}

const mockOutputs: Output[] = [
  { id: "1", title: "가설 검증 리포트 v2", type: "리포트", status: "배포", date: "오늘" },
  { id: "2", title: "Q1 마케팅 전략 문서", type: "문서", status: "리뷰중", date: "어제" },
  { id: "3", title: "제품 소개 카드뉴스", type: "카드뉴스", status: "초안", date: "3일 전" },
];

const statusColors = {
  "초안": "secondary",
  "리뷰중": "default",
  "배포": "outline",
} as const;

export const OutputsCard = () => {
  return (
    <Card className="hover:shadow-lg transition-all">
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <FileText className="text-accent" size={20} />
            OUTPUTS
          </CardTitle>
          <Badge variant="secondary">{mockOutputs.length}</Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {mockOutputs.map((output) => (
          <div
            key={output.id}
            className="p-3 bg-muted/50 rounded-lg hover:bg-muted transition-all cursor-pointer group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-medium text-sm text-foreground">{output.title}</h4>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant={statusColors[output.status]} className="text-xs">
                    {output.status}
                  </Badge>
                  <span className="text-xs text-muted-foreground">{output.type}</span>
                  <span className="text-xs text-muted-foreground">• {output.date}</span>
                </div>
              </div>
              <ChevronRight size={16} className="text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
