import type { MindMapNodeData } from '../types';

export const generateElbowPath = (source: MindMapNodeData, target: MindMapNodeData): string => {
    if (!source.position || typeof source.width === 'undefined' || typeof source.height === 'undefined' || !target.position || typeof target.height === 'undefined') {
        return '';
    }
    const sourceX = source.position.x + source.width;
    const sourceY = source.position.y + source.height / 2;
    const targetX = target.position.x;
    const targetY = target.position.y + target.height / 2;

    const midX = sourceX + (targetX - sourceX) / 2;

    return `M ${sourceX} ${sourceY} L ${midX} ${sourceY} L ${midX} ${targetY} L ${targetX} ${targetY}`;
};