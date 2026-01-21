
export enum StagingStyle {
  MODERN = 'Modern',
  RUSTIC = 'Rustic',
  MINIMALIST = 'Minimalist',
  INDUSTRIAL = 'Industrial',
  SCANDINAVIAN = 'Scandinavian',
  LUXURY = 'Luxury',
  EMPTY = 'Empty/De-clutter'
}

export interface StagingOption {
  id: StagingStyle;
  name: string;
  description: string;
  image: string;
}

export interface StagedImage {
  style: StagingStyle;
  url: string;
  timestamp: number;
}
