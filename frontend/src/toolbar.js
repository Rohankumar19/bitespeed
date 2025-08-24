// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div className="p-6 bg-white/20 backdrop-blur-sm border-b border-white/20">
            <h2 className="text-2xl font-bold text-white mb-4 text-center">Pipeline Editor</h2>
            <div className="flex flex-wrap gap-3 justify-center">
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
                <DraggableNode type='math' label='Math' />
                <DraggableNode type='api' label='API' />
                <DraggableNode type='timer' label='Timer' />
                <DraggableNode type='decision' label='Decision' />
                <DraggableNode type='webhook' label='Webhook' />
            </div>
        </div>
    );
};
