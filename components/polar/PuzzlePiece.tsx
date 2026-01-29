
"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface PuzzlePieceProps {
  product: {
    name: string;
    description: string;
  };
  // Add a prop for the SVG path to define the shape
  path: string;
  // Add a unique ID for the clip path
  clipId: string;
}

export const PuzzlePiece: React.FC<PuzzlePieceProps> = ({ product, path, clipId }) => {
  return (
    <div style={{ position: 'relative', width: '200px', height: '200px' }}>
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <path d={path} />
          </clipPath>
        </defs>
      </svg>
      <motion.div
        className="w-full h-full bg-white/10 border border-white/20 p-4 flex flex-col items-center justify-center text-center"
        style={{ clipPath: `url(#${clipId})` }}
        whileHover={{ scale: 1.05, zIndex: 10, backgroundColor: 'rgba(255, 255, 255, 0.2)' }}
        transition={{ type: 'spring', stiffness: 400, damping: 17 }}
      >
        <h3 className="text-white font-bold text-lg mb-2">{product.name}</h3>
        <p className="text-white/70 text-sm">{product.description}</p>
      </motion.div>
    </div>
  );
};
