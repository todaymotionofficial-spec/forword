import { useCallback, useState } from 'react';
import ReactFlow, {
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Background,
  Controls,
  MiniMap,
  NodeTypes,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { ThemeNode } from './ThemeNode';
import { MemoNode } from './MemoNode';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Calendar, FileText, Lightbulb } from 'lucide-react';
import { toast } from 'sonner';

const nodeTypes: NodeTypes = {
  theme: ThemeNode,
  memo: MemoNode,
};

// Mock data - 노드와 메모 정의
const initialNodes: Node[] = [
  {
    id: 'node1',
    type: 'theme',
    position: { x: 150, y: 200 },
    data: { label: 'Node1', color: 'hsl(0, 70%, 60%)', memoCount: 2 },
  },
  {
    id: 'node2',
    type: 'theme',
    position: { x: 650, y: 450 },
    data: { label: 'Node2', color: 'hsl(140, 60%, 55%)', memoCount: 2 },
  },
  {
    id: 'memo1',
    type: 'memo',
    position: { x: 420, y: 350 },
    data: { label: 'memo1' },
  },
  {
    id: 'memo2',
    type: 'memo',
    position: { x: 380, y: 120 },
    data: { label: 'memo2' },
  },
  {
    id: 'memo3',
    type: 'memo',
    position: { x: 730, y: 600 },
    data: { label: 'memo3' },
  },
  {
    id: 'memo4',
    type: 'memo',
    position: { x: 50, y: 340 },
    data: { label: 'memo4' },
  },
];

const initialEdges: Edge[] = [
  { id: 'e1-m2', source: 'node1', target: 'memo2', style: { stroke: 'hsl(var(--muted-foreground))', strokeWidth: 2 } },
  { id: 'e1-m1', source: 'node1', target: 'memo1', style: { stroke: 'hsl(var(--muted-foreground))', strokeWidth: 2 } },
  { id: 'e1-m4', source: 'node1', target: 'memo4', style: { stroke: 'hsl(var(--muted-foreground))', strokeWidth: 2 } },
  { id: 'e2-m1', source: 'node2', target: 'memo1', style: { stroke: 'hsl(var(--muted-foreground))', strokeWidth: 2 } },
  { id: 'e2-m3', source: 'node2', target: 'memo3', style: { stroke: 'hsl(var(--muted-foreground))', strokeWidth: 2 } },
];

export const KnowledgeGraph = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedNode, setSelectedNode] = useState<{ id: string; name: string; memoCount: number } | null>(null);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  // 기한 유무에 따른 추천 로직 (메모 개수 기반)
  const getRecommendation = (memoCount: number): 'project' | 'note' => {
    // 메모가 3개 이상이면 프로젝트(기한 필요), 그 외는 노트(정보성) 추천
    return memoCount >= 3 ? 'project' : 'note';
  };

  const handleOpenDialog = (nodeId: string, nodeName: string, memoCount: number) => {
    setSelectedNode({ id: nodeId, name: nodeName, memoCount });
    setDialogOpen(true);
  };

  const handleCreateItem = (type: 'project' | 'note') => {
    if (!selectedNode) return;
    
    const itemType = type === 'project' ? '프로젝트' : '노트';
    toast.success(`"${selectedNode.name}" 주제로 새 ${itemType}가 생성되었습니다!`);
    setDialogOpen(false);
    setSelectedNode(null);
  };

  return (
    <div className="w-full h-[600px] border border-border rounded-lg overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-right"
      >
        <Background className="bg-background" />
        <Controls className="bg-card border-border" />
        <MiniMap className="bg-card border-border" nodeColor={(node) => {
          if (node.type === 'theme') return node.data.color;
          return 'hsl(var(--muted))';
        }} />
      </ReactFlow>
      
      {/* Creation dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Lightbulb className="text-primary" size={20} />
              "{selectedNode?.name}" 생성하기
            </DialogTitle>
            <DialogDescription>
              이 주제로 프로젝트 또는 노트를 생성할 수 있습니다.
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            {selectedNode && (
              <div className="bg-muted/50 p-3 rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">연결된 아이디어</p>
                <p className="text-2xl font-bold text-foreground">{selectedNode.memoCount}개</p>
              </div>
            )}

            <div className="space-y-3">
              {/* 추천 표시 */}
              {selectedNode && (
                <div className="bg-accent/10 border border-accent/30 p-3 rounded-lg">
                  <p className="text-sm font-medium text-accent flex items-center gap-2">
                    <Lightbulb size={16} />
                    {getRecommendation(selectedNode.memoCount) === 'project' 
                      ? '프로젝트 생성을 추천합니다' 
                      : '노트 생성을 추천합니다'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {getRecommendation(selectedNode.memoCount) === 'project'
                      ? '아이디어가 충분히 모였습니다. 기한과 목표가 있는 프로젝트로 발전시키세요.'
                      : '정보성 메모로 정리하기 좋습니다. 추가 아이디어가 모이면 프로젝트로 전환할 수 있습니다.'}
                  </p>
                </div>
              )}

              {/* 프로젝트 선택 */}
              <button
                onClick={() => handleCreateItem('project')}
                className="w-full p-4 border-2 border-border rounded-lg hover:border-primary hover:bg-primary/5 transition-all text-left group"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                    <Calendar className="text-primary" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-foreground">프로젝트</h4>
                      {selectedNode && getRecommendation(selectedNode.memoCount) === 'project' && (
                        <Badge variant="default" className="text-xs">추천</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      기한이 있는 목표 중심 작업
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      • 마감일 설정 가능 • 진행 상태 추적 • BMC/PSST 프레임워크
                    </p>
                  </div>
                </div>
              </button>

              {/* 노트 선택 */}
              <button
                onClick={() => handleCreateItem('note')}
                className="w-full p-4 border-2 border-border rounded-lg hover:border-accent hover:bg-accent/5 transition-all text-left group"
              >
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-accent/10 rounded-lg group-hover:bg-accent/20 transition-colors">
                    <FileText className="text-accent" size={20} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-semibold text-foreground">노트</h4>
                      {selectedNode && getRecommendation(selectedNode.memoCount) === 'note' && (
                        <Badge variant="secondary" className="text-xs">추천</Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      정보성, 기록 중심 문서
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      • 기한 없음 • 지식 축적 • 자유로운 형식
                    </p>
                  </div>
                </div>
              </button>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              취소
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Project creation suggestions */}
      <div className="absolute bottom-4 left-4 space-y-2 max-w-xs">
        {nodes.filter(n => n.type === 'theme' && n.data.memoCount >= 2).map((node) => (
          <div key={node.id} className="bg-card border border-border rounded-lg p-3 shadow-lg animate-fade-in">
            <p className="text-sm text-muted-foreground mb-2">
              "{node.data.label}"에 {node.data.memoCount}개의 아이디어가 모였습니다
            </p>
            <Button 
              size="sm" 
              onClick={() => handleOpenDialog(node.id, node.data.label, node.data.memoCount)}
              className="w-full"
            >
              생성하기
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
};
