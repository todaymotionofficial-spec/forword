import { Handle, Position, NodeProps } from 'reactflow';

export const MemoNode = ({ data }: NodeProps) => {
  return (
    <div className="relative">
      <Handle type="target" position={Position.Top} className="opacity-0" />
      
      {/* Memo circle */}
      <div className="flex items-center justify-center">
        <div className="w-3 h-3 rounded-full bg-accent/60 border-2 border-accent" />
      </div>
      
      {/* Memo label */}
      <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap text-sm text-foreground">
        {data.label}
      </div>
      
      <Handle type="source" position={Position.Bottom} className="opacity-0" />
    </div>
  );
};
