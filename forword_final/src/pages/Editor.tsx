import { useState } from "react";
import { Layout } from "@/components/Layout";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  ChevronRight, 
  ChevronDown, 
  FileText, 
  StickyNote,
  Link as LinkIcon,
  Bot,
  Plus,
  Check,
  GripVertical,
  Palette
} from "lucide-react";
import { RichTextEditor } from "@/components/editor/RichTextEditor";
import { MemoList } from "@/components/editor/MemoList";
import { cn } from "@/lib/utils";

interface OutlineItem {
  id: string;
  title: string;
  level: number;
  expanded?: boolean;
  children?: OutlineItem[];
}

const mockOutline: OutlineItem[] = [
  {
    id: "1",
    title: "Introduction",
    level: 1,
    expanded: true,
    children: [
      { id: "1-1", title: "Background", level: 2 },
      { id: "1-2", title: "Problem Statement", level: 2 },
    ],
  },
  {
    id: "2",
    title: "Solution Overview",
    level: 1,
    expanded: true,
    children: [
      { id: "2-1", title: "Key Features", level: 2 },
      { id: "2-2", title: "Benefits", level: 2 },
    ],
  },
  {
    id: "3",
    title: "Implementation",
    level: 1,
  },
];

const mockMemos = [
  { id: "m1", content: "사용자 인터뷰 결과 요약", checked: false },
  { id: "m2", content: "경쟁사 분석 포인트", checked: true },
  { id: "m3", content: "MVP 기능 우선순위", checked: false },
];

const mockConnections = [
  { id: "c1", title: "시장 조사 노트", type: "note" as const },
  { id: "c2", title: "고객 페르소나 프로젝트", type: "project" as const },
];

const Editor = () => {
  const [activeTab, setActiveTab] = useState("ai");
  const [memos, setMemos] = useState(mockMemos);
  const [newMemo, setNewMemo] = useState("");

  const toggleMemo = (id: string) => {
    setMemos(memos.map(m => m.id === id ? { ...m, checked: !m.checked } : m));
  };

  const addMemo = () => {
    if (!newMemo.trim()) return;
    setMemos([...memos, { id: `m${Date.now()}`, content: newMemo, checked: false }]);
    setNewMemo("");
  };

  return (
    <Layout>
      <div className="h-[calc(100vh-8rem)] flex gap-4">
        {/* Left Sidebar - Outline */}
        <Card className="w-64 flex flex-col">
          <div className="p-4 border-b border-border">
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <FileText size={18} className="text-primary" />
              목차
            </h3>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2 space-y-1">
              {mockOutline.map((item) => (
                <div key={item.id}>
                  <div
                    className={cn(
                      "flex items-center gap-1 px-2 py-1.5 rounded text-sm cursor-pointer hover:bg-muted transition-colors",
                      item.level === 1 && "font-medium"
                    )}
                    style={{ paddingLeft: `${item.level * 12}px` }}
                  >
                    {item.children && (
                      item.expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />
                    )}
                    <span className="flex-1">{item.title}</span>
                  </div>
                  {item.expanded && item.children?.map((child) => (
                    <div
                      key={child.id}
                      className="flex items-center gap-1 px-2 py-1.5 rounded text-sm cursor-pointer hover:bg-muted transition-colors text-muted-foreground"
                      style={{ paddingLeft: `${child.level * 12}px` }}
                    >
                      <span className="flex-1">{child.title}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </ScrollArea>
          <div className="p-2 border-t border-border">
            <p className="text-xs text-muted-foreground px-2">
              연결된 노드: <Badge variant="outline" className="ml-1">Node1</Badge>
            </p>
          </div>
        </Card>

        {/* Center - Editor */}
        <div className="flex-1 flex flex-col">
          <Card className="flex-1 flex flex-col">
            <div className="p-4 border-b border-border">
              <h1 className="text-xl font-bold text-foreground">프로젝트 제목</h1>
              <p className="text-sm text-muted-foreground mt-1">마지막 수정: 2시간 전</p>
            </div>
            <div className="flex-1 overflow-hidden">
              <RichTextEditor />
            </div>
          </Card>
        </div>

        {/* Right Sidebar - Tabs */}
        <Card className="w-80 flex flex-col">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="flex flex-col h-full">
            <TabsList className="grid w-full grid-cols-3 m-2">
              <TabsTrigger value="ai" className="text-xs">
                <Bot size={14} className="mr-1" />
                AI
              </TabsTrigger>
              <TabsTrigger value="memo" className="text-xs">
                <StickyNote size={14} className="mr-1" />
                메모
              </TabsTrigger>
              <TabsTrigger value="link" className="text-xs">
                <LinkIcon size={14} className="mr-1" />
                연결
              </TabsTrigger>
            </TabsList>

            <Separator />

            <ScrollArea className="flex-1">
              <TabsContent value="ai" className="p-4 space-y-3 m-0">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">AI 어시스턴트</p>
                  <p className="text-xs text-muted-foreground">
                    문서 작성을 도와드립니다
                  </p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg text-sm">
                  <p className="text-muted-foreground">💡 질문하거나 명령어를 입력하세요</p>
                </div>
                <div className="space-y-2">
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Palette size={14} className="mr-2" />
                    요약 생성
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Palette size={14} className="mr-2" />
                    문법 검사
                  </Button>
                  <Button variant="outline" size="sm" className="w-full justify-start">
                    <Palette size={14} className="mr-2" />
                    아이디어 확장
                  </Button>
                </div>
              </TabsContent>

              <TabsContent value="memo" className="mt-0 h-full p-0">
                <MemoList />
              </TabsContent>

              <TabsContent value="link" className="p-4 space-y-3 m-0">
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground">연결 및 인용 추천</p>
                  <p className="text-xs text-muted-foreground">
                    관련된 다른 문서들
                  </p>
                </div>
                <div className="space-y-2">
                  {mockConnections.map((conn) => (
                    <div
                      key={conn.id}
                      className="p-3 border border-border rounded-lg hover:border-primary transition-colors cursor-pointer"
                    >
                      <div className="flex items-start gap-2">
                        {conn.type === 'note' ? (
                          <FileText size={16} className="text-accent mt-0.5" />
                        ) : (
                          <FileText size={16} className="text-primary mt-0.5" />
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-foreground truncate">
                            {conn.title}
                          </p>
                          <Badge variant="outline" className="text-xs mt-1">
                            {conn.type === 'note' ? '노트' : '프로젝트'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="w-full">
                  <Plus size={14} className="mr-2" />
                  연결 추가
                </Button>
              </TabsContent>
            </ScrollArea>
          </Tabs>
        </Card>
      </div>
    </Layout>
  );
};

export default Editor;
