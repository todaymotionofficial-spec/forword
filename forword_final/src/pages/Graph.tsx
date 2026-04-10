import { Layout } from "@/components/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, FileText, FolderKanban, StickyNote } from "lucide-react";
import { KnowledgeGraph } from "@/components/graph/KnowledgeGraph";

const Graph = () => {
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-foreground">Graph</h1>
          <p className="text-muted-foreground mt-1">메모에서 산출물까지의 흐름을 시각화하세요</p>
        </div>

        {/* Conversion Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <StickyNote className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">총 메모</p>
                  <p className="text-2xl font-bold text-foreground">42</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <FolderKanban className="text-primary" size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">활성 프로젝트</p>
                  <p className="text-2xl font-bold text-foreground">8</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-accent/10 rounded-lg">
                  <FileText className="text-accent" size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">완성 산출물</p>
                  <p className="text-2xl font-bold text-foreground">12</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Knowledge Graph Visualization */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="text-primary" size={20} />
              Knowledge Graph
            </CardTitle>
            <p className="text-sm text-muted-foreground mt-1">
              메모와 노트를 주제별로 연결하여 시각화합니다. 노드를 드래그하여 위치를 조정할 수 있습니다.
            </p>
          </CardHeader>
          <CardContent>
            <KnowledgeGraph />
          </CardContent>
        </Card>

        {/* Insights */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">전환율 인사이트</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">메모 → 프로젝트</p>
                  <p className="text-2xl font-bold text-foreground">65%</p>
                </div>
                <Badge variant="default">양호</Badge>
              </div>
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                <div>
                  <p className="text-sm text-muted-foreground">프로젝트 → 산출물</p>
                  <p className="text-2xl font-bold text-foreground">45%</p>
                </div>
                <Badge variant="secondary">개선 필요</Badge>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">활성 테마</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { name: "SaaS 개발", memos: 8, projects: 2 },
                { name: "마케팅 전략", memos: 5, projects: 1 },
                { name: "UX 리서치", memos: 3, projects: 1 },
              ].map((theme) => (
                <div
                  key={theme.name}
                  className="flex items-center justify-between p-3 bg-muted/50 rounded-lg"
                >
                  <div>
                    <p className="font-medium text-foreground">{theme.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {theme.memos}개 메모 • {theme.projects}개 프로젝트
                    </p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
};

export default Graph;
