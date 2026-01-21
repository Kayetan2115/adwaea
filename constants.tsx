
import React from 'react';
import { StagingStyle, StagingOption } from './types';

export const STAGING_OPTIONS: StagingOption[] = [
  {
    id: StagingStyle.MODERN,
    name: 'Modern',
    description: 'Clean lines, neutral palette, and sleek furniture.',
    image: 'https://picsum.photos/id/10/400/300'
  },
  {
    id: StagingStyle.RUSTIC,
    name: 'Rustic',
    description: 'Warm wood tones, cozy textiles, and natural elements.',
    image: 'https://picsum.photos/id/20/400/300'
  },
  {
    id: StagingStyle.SCANDINAVIAN,
    name: 'Scandinavian',
    description: 'Light, airy, and functional with organic shapes.',
    image: 'https://picsum.photos/id/48/400/300'
  },
  {
    id: StagingStyle.INDUSTRIAL,
    name: 'Industrial',
    description: 'Raw materials, exposed elements, and urban vibes.',
    image: 'https://picsum.photos/id/60/400/300'
  },
  {
    id: StagingStyle.LUXURY,
    name: 'Luxury',
    description: 'High-end finishes, rich textures, and elegant decor.',
    image: 'https://picsum.photos/id/75/400/300'
  },
  {
    id: StagingStyle.MINIMALIST,
    name: 'Minimalist',
    description: 'Essential items only, maximum space and light.',
    image: 'https://picsum.photos/id/84/400/300'
  },
  {
    id: StagingStyle.EMPTY,
    name: 'Empty Room',
    description: 'Remove all existing furniture to show pure potential.',
    image: 'https://picsum.photos/id/101/400/300'
  }
];

export const APP_CONFIG = {
  MODEL_NAME: 'gemini-2.5-flash-image',
};
