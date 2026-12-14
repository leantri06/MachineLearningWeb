import React from 'react';
import { ModuleId } from '../../types/course';
import { Module00Visualizer } from './Module00Visualizer';
import { Module01Visualizer } from './Module01Visualizer';
import { Module02Visualizer } from './Module02Visualizer';
import { Module03Visualizer } from './Module03Visualizer';
import { Module04Visualizer } from './Module04Visualizer';
import { Module05Visualizer } from './Module05Visualizer';
import { Module06Visualizer } from './Module06Visualizer';
import { Module07Visualizer } from './Module07Visualizer';
import { Module08Visualizer } from './Module08Visualizer';
import { Module09Visualizer } from './Module09Visualizer';
import { Module10Visualizer } from './Module10Visualizer';
import { Module11Visualizer } from './Module11Visualizer';
import { Module12Visualizer } from './Module12Visualizer';
import { Module13Visualizer } from './Module13Visualizer';

const registry: Record<ModuleId, React.FC> = {
  m00: Module00Visualizer,
  m01: Module01Visualizer,
  m02: Module02Visualizer,
  m03: Module03Visualizer,
  m13: Module13Visualizer,
  m04: Module04Visualizer,
  m05: Module05Visualizer,
  m06: Module06Visualizer,
  m07: Module07Visualizer,
  m08: Module08Visualizer,
  m09: Module09Visualizer,
  m10: Module10Visualizer,
  m11: Module11Visualizer,
  m12: Module12Visualizer,
};

export const VisualizerRegistry: React.FC<{ moduleId: ModuleId }> = ({ moduleId }) => {
  const Component = registry[moduleId];
  return Component ? <Component /> : null;
};
