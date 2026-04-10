import { useState } from "react";
import { Search, StickyNote, CheckSquare, Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Memo {
  id: string;
  title: string;
  content: string;
  date: string;
  node: string;
  nodeColor: string;
  type: "text" | "checklist";
  category: "inbox" | "ideas" | "projects" | "drafts";
  checklistItems?: { id: string; text: string; checked: boolean }[];
  progress?: number;
  version?: string;
}

const mockMemos: Memo[] = [
  {
    id: "2",
    title: "세컨드 브레인 앱 컨셉",
    content: "5개 메모",
    date: "25. 10. 31",
    node: "Node1",
    nodeColor: "hsl(210, 65%, 50%)",
    type: "text",
    category: "ideas",
  },
  {
    id: "3",
    title: "FOR:WORD MVP 개발",
    content: "IR 피칭덱",
    date: "2025.01.12",
    node: "Node2",
    nodeColor: "hsl(140, 60%, 45%)",
    type: "text",
    category: "projects",
    progress: 65,
  },
  {
    id: "4",
    title: "FOR:WORD 사업계획서",
    content: "",
    date: "2025.01.12 14:30",
    node: "Node2",
    nodeColor: "hsl(140, 60%, 45%)",
    type: "text",
    category: "drafts",
    version: "v2",
  },
  {
    id: "6",
    title: "에디터 뷰",
    content: "",
    date: "25. 10. 31",
    node: "Node2",
    nodeColor: "hsl(140, 60%, 45%)",
    type: "checklist",
    category: "ideas",
    checklistItems: [
      { id: "c1", text: "인덱스 박스 없앨을 때", checked: false },
      { id: "c2", text: "스플릿 뷰 - 인덱스 없애기", checked: false },
      { id: "c3", text: "새부 UX 디자인", checked: false },
      { id: "c4", text: "Here's a task item", checked: false },
    ],
  },
];

type CategoryType = "ideas" | "projects" | "drafts";

interface Category {
  id: CategoryType;
  label: string;
  color: string;
}

const categories: Category[] = [
  { id: "ideas", label: "IDEAS", color: "hsl(210, 65%, 50%)" },
  { id: "projects", label: "PROJECTS", color: "hsl(280, 65%, 60%)" },
  { id: "drafts", label: "DRAFTS", color: "hsl(45, 70%, 60%)" },
];

export const MemoList = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMemo, setSelectedMemo] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryType>("ideas");

  const filteredMemos = mockMemos.filter((memo) => {
    const matchesSearch =
      memo.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      memo.content.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = memo.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const getCategoryCount = (categoryId: CategoryType) => {
    return mockMemos.filter((memo) => memo.category === categoryId).length;
  };

  return (
    <Card className="w-80 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <h3 className="font-semibold text-foreground flex items-center gap-2 mb-3">
          <StickyNote size={18} className="text-accent" />
          메모 리스트
        </h3>

        {/* Category Tabs */}
        <div className="flex gap-2 mb-3 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all flex-shrink-0",
                activeCategory === category.id
                  ? "text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
              style={{
                backgroundColor:
                  activeCategory === category.id ? `${category.color}20` : "transparent",
                borderLeft:
                  activeCategory === category.id
                    ? `3px solid ${category.color}`
                    : "3px solid transparent",
              }}
            >
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: category.color }}
              />
              <span>{category.label}</span>
              <Badge variant="secondary" className="text-xs h-4 px-1.5 min-w-[20px]">
                {getCategoryCount(category.id)}
              </Badge>
              <Button
                variant="ghost"
                size="icon"
                className="h-4 w-4 p-0 hover:bg-transparent"
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <Plus size={12} />
              </Button>
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="메모 검색..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9 h-9"
          />
        </div>
      </div>

      {/* Memo List */}
      <ScrollArea className="flex-1">
        <div className="p-3 space-y-3">
          {filteredMemos.map((memo) => (
            <div
              key={memo.id}
              onClick={() => setSelectedMemo(memo.id)}
              className={cn(
                "p-3 rounded-lg border cursor-pointer transition-all",
                selectedMemo === memo.id
                  ? "border-primary bg-primary/5"
                  : "border-border hover:border-border/80 hover:bg-muted/30"
              )}
              style={{
                backgroundColor: selectedMemo === memo.id
                  ? `${memo.nodeColor}10`
                  : undefined,
              }}
            >
              {/* Memo Header */}
              <div className="flex items-start justify-between mb-2">
                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-sm text-foreground mb-1 truncate">
                    {memo.title}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs px-2 py-0.5 rounded-full font-medium"
                      style={{
                        backgroundColor: `${memo.nodeColor}20`,
                        color: memo.nodeColor,
                      }}
                    >
                      {memo.node}
                    </span>
                    <span className="text-xs text-muted-foreground">{memo.date}</span>
                  </div>
                </div>
                {memo.type === "checklist" ? (
                  <CheckSquare size={16} className="text-muted-foreground flex-shrink-0 ml-2" />
                ) : (
                  <StickyNote size={16} className="text-muted-foreground flex-shrink-0 ml-2" />
                )}
              </div>

              {/* Memo Content */}
              {memo.type === "text" ? (
                <>
                  <p className="text-xs text-muted-foreground line-clamp-2 mb-2">
                    {memo.content}
                  </p>
                  {/* Progress Bar for Projects */}
                  {memo.progress !== undefined && (
                    <div className="flex items-center gap-2 mt-2">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all"
                          style={{
                            width: `${memo.progress}%`,
                            backgroundColor: memo.nodeColor,
                          }}
                        />
                      </div>
                      <span className="text-xs font-semibold text-foreground">
                        {memo.progress}%
                      </span>
                    </div>
                  )}
                  {/* Version Badge for Drafts */}
                  {memo.version && (
                    <Badge
                      variant="secondary"
                      className="text-xs mt-2"
                      style={{
                        backgroundColor: `${memo.nodeColor}20`,
                        color: memo.nodeColor,
                      }}
                    >
                      {memo.version}
                    </Badge>
                  )}
                </>
              ) : (
                <div className="space-y-1.5 mt-2">
                  {memo.checklistItems?.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex items-center gap-2">
                      <Checkbox
                        checked={item.checked}
                        className="h-3 w-3"
                        onClick={(e) => e.stopPropagation()}
                      />
                      <span
                        className={cn(
                          "text-xs",
                          item.checked ? "line-through text-muted-foreground" : "text-foreground"
                        )}
                      >
                        {item.text}
                      </span>
                    </div>
                  ))}
                  {memo.checklistItems && memo.checklistItems.length > 3 && (
                    <p className="text-xs text-muted-foreground pl-5">
                      +{memo.checklistItems.length - 3} more
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>
    </Card>
  );
};
