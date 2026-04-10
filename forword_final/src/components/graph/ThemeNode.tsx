import { Handle, Position, NodeProps } from 'reactflow';

export const ThemeNode = ({ data }: NodeProps) => {
  const color = data.color || 'hsl(210, 65%, 50%)';
  
  return (
    <div className="relative">
      <Handle type="target" position={Position.Top} className="opacity-0" />
      
      {/* Radial gradient background */}
      <div 
        className="absolute inset-0 rounded-full blur-3xl"
        style={{
          width: '250px',
          height: '250px',
          transform: 'translate(-50%, -50%)',
          left: '50%',
          top: '50%',
          background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
          opacity: 0.6,
        }}
      />
      
      {/* Node label */}
      <div className="relative z-10 px-6 py-3">
        <div className="text-4xl font-bold text-foreground">
          {data.label}
        </div>
      </div>
      
      <Handle type="source" position={Position.Bottom} className="opacity-0" />
    </div>
  );
};
