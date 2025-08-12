import React from 'react';
import { FiMaximize, FiMinimize, FiCrosshair, FiBox } from 'react-icons/fi';
import { ContextMenuItem } from './ContextMenuItem';

interface CanvasContextMenuProps {
    x: number;
    y: number;
    onClose: () => void;
    onExpandAllNodes: () => void;
    onCollapseAllNodes: () => void;
    onFitView: () => void;
    onCenterView: () => void;
    isExpandAllDisabled: boolean;
    isCollapseAllDisabled: boolean;
}

export const CanvasContextMenu: React.FC<CanvasContextMenuProps> = ({
    x, y, onClose, onExpandAllNodes, onCollapseAllNodes, onFitView, onCenterView, isExpandAllDisabled, isCollapseAllDisabled
}) => {

    const handleExpandAll = () => { onExpandAllNodes(); onClose(); };
    const handleCollapseAll = () => { onCollapseAllNodes(); onClose(); };
    const handleFitView = () => { onFitView(); onClose(); };
    const handleCenterView = () => { onCenterView(); onClose(); };

    return (
        <div className="context-menu" style={{ top: y, left: x }} onContextMenu={(e) => e.preventDefault()}>
            <ul>
                <ContextMenuItem onClick={handleExpandAll} disabled={isExpandAllDisabled}>
                    <FiMaximize /> 展开所有节点
                </ContextMenuItem>
                <ContextMenuItem onClick={handleCollapseAll} disabled={isCollapseAllDisabled}>
                    <FiMinimize /> 收起所有节点
                </ContextMenuItem>
                <ContextMenuItem onClick={handleCenterView}>
                    <FiCrosshair /> 居中
                </ContextMenuItem>
                <ContextMenuItem onClick={handleFitView}>
                    <FiBox /> 适应视图
                </ContextMenuItem>
            </ul>
        </div>
    );
};