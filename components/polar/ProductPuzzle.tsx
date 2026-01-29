
"use client";

import React from 'react';
import { PuzzlePiece } from './PuzzlePiece';

const products = [
  { id: 1, name: 'QuantumCore', description: 'Next-gen AI processing unit.' },
  { id: 2, name: 'Synapse Weaver', description: 'Neural network framework.' },
  { id: 3, name: 'Cognition Kit', description: 'Advanced machine learning tools.' },
  { id: 4, name: 'Ethos Protocol', description: 'Ethical AI governance platform.' },
];

// Corrected SVG paths for the four puzzle pieces
const paths = [
  // Top-left
  "M0.5,0 H1 V1 H0.5 C0.75,1 0.75,0.75 0.5,0.75 S0.25,1 0.5,1 V0.5 C0.5,0.25 0.25,0.25 0,0.25 V0 Z",
  // Top-right
  "M0,0 H0.5 C0.25,0 0.25,0.25 0.5,0.25 S0.75,0 0.5,0 V0.5 C0.5,0.75 0.75,0.75 1,0.75 V1 H0 Z",
  // Bottom-left
  "M0,1 H1 V0.5 C0.75,0.5 0.75,0.75 0.5,0.75 S0.25,0.5 0.5,0.5 V0 H0 Z",
  // Bottom-right
  "M0.5,1 H0 V0 H0.5 C0.25,0 0.25,0.25 0.5,0.25 S0.75,0 0.5,0 V0.5 C0.5,0.75 0.25,0.75 0,0.75 Z",
];

export const ProductPuzzle = () => {
  return (
    <div className="w-full max-w-lg p-4 flex flex-col items-center">
      <h2 className="text-white text-3xl font-bold text-center mb-8">Our Product Ecosystem</h2>
      <div className="grid grid-cols-2 gap-0">
        {products.map((product, i) => (
          <PuzzlePiece key={product.id} product={product} path={paths[i]} clipId={`piece-${i}`} />
        ))}
      </div>
    </div>
  );
};
