// draggableNode.js

export const DraggableNode = ({ type, label }) => {
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={`bg-white/90 backdrop-blur-sm border border-white/30 rounded-lg shadow-lg hover:shadow-xl transform transition-all duration-200 hover:scale-105 cursor-grab active:cursor-grabbing min-w-[80px] h-[60px] flex items-center justify-center flex-col`}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        draggable
      >
          <span className="text-neutral-900 font-semibold text-sm">{label}</span>
      </div>
    );
  };
  