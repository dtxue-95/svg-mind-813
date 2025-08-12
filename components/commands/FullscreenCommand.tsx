
import React, { useState, useEffect, useCallback } from 'react';
import { FiMaximize, FiMinimize } from 'react-icons/fi';

export const FullscreenCommand: React.FC = () => {
    const [isFullscreen, setIsFullscreen] = useState(!!document.fullscreenElement);

    const handleFullscreenChange = useCallback(() => {
        setIsFullscreen(!!document.fullscreenElement);
    }, []);

    useEffect(() => {
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
        };
    }, [handleFullscreenChange]);

    const toggleFullscreen = useCallback(() => {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen().catch(err => {
                console.error(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
            });
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    }, []);

    return (
        <button 
            onClick={toggleFullscreen} 
            className="bottom-toolbar__button" 
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen"}
        >
            {isFullscreen ? <FiMinimize /> : <FiMaximize />}
        </button>
    );
};
