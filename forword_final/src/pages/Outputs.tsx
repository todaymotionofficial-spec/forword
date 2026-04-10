import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Download, Eye } from "lucide-react";

interface Output {
  id: string;
  hypothesis: string;
  version: string;
  status: "초안" | "리뷰중" | "완료";
  createdAt: string;
}

const mockOutputs: Output[] = [
  {
    id: "1",
    hypothesis: "사용자는 대시보드에서 메모 작성 시 실시간으로 자동 저장 기능을 원한다",
    version: "v2.0",
    status: "완료",
    createdAt: "2024-01-18",
  },
  {
    id: "2",
    hypothesis: "프로젝트 진행률을 시각적으로 표현하면 팀 생산성이 20% 향상된다",
    version: "v1.3",
    status: "리뷰중",
    createdAt: "2024-01-17",
  },
  {
    id: "3",
    hypothesis: "지식 그래프를 통한 메모 연결 시 아이디어 발견율이 증가한다",
    version: "v1.0",
    status: "초안",
    createdAt: "2024-01-15",
  },
  {
    id: "4",
    hypothesis: "태그 기반 필터링으로 정보 검색 시간을 50% 단축할 수 있다",
    version: "v3.1",
    status: "완료",
    createdAt: "2024-01-12",
  },
  {
    id: "5",
    hypothesis: "협업 기능 추가 시 팀 커뮤니케이션 효율이 개선된다",
    version: "v2.2",
    status: "리뷰중",
    createdAt: "2024-01-10",
  },
];

const statusColors = {
  "초안": "secondary",
  "리뷰중": "default",
  "완료": "outline",
} as const;

const Outputs = () => {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Outputs</h1>
            <p className="text-muted-foreground mt-1">가설 검증 결과물을 관리하세요</p>
          </div>
          <Button size="sm">
            <Plus size={16} className="mr-2" />
            새 아웃풋
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">전체 아웃풋</p>
            <p className="text-2xl font-bold text-foreground">{mockOutputs.length}</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">완료</p>
            <p className="text-2xl font-bold text-primary">
              {mockOutputs.filter((o) => o.status === "완료").length}
            </p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">리뷰중</p>
            <p className="text-2xl font-bold text-accent">
              {mockOutputs.filter((o) => o.status === "리뷰중").length}
            </p>
          </Card>
          <Card className="p-4">
            <p className="text-sm text-muted-foreground">초안</p>
            <p className="text-2xl font-bold text-muted-foreground">
              {mockOutputs.filter((o) => o.status === "초안").length}
            </p>
          </Card>
        </div>

        {/* Table */}
        <Card>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border bg-muted/30">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">가설 내용</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground w-24">버전</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground w-28">상태</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-foreground w-32">생성일</th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-foreground w-40">액션</th>
                </tr>
              </thead>
              <tbody>
                {mockOutputs.map((output) => (
                  <tr key={output.id} className="border-b border-border hover:bg-muted/20 transition-colors">
                    <td className="px-6 py-4">
                      <p className="text-sm text-foreground font-medium">{output.hypothesis}</p>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="outline" className="text-xs font-mono">
                        {output.version}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant={statusColors[output.status]}>
                        {output.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm text-muted-foreground">{output.createdAt}</p>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <Button variant="outline" size="sm">
                          <Eye size={14} className="mr-1.5" />
                          보기
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download size={14} className="mr-1.5" />
                          다운로드
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </Layout>
  );
};

export default Outputs;
