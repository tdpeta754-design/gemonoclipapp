export interface StoryboardScene {
  sceneNumber: number;
  visualDescription: string;
  imagePrompt: string; // Detail description used to generate keyframe thumbnail
  voiceoverTextVN: string;
  durationSec: number;
  bgmNotes: string;
  captionText: string;
}

export interface ProductVideoBlueprint {
  title: string;
  brand: string;
  price: string;
  description: string;
  targetAudience: string;
  marketingAngle: string;
  keyUSPs: string[];
  viralHooks: string[];
  storyboard: StoryboardScene[];
  voiceActorLanguage: string;
  totalDuration: number;
}

export interface VideoToStoryboardResult {
  sourceDesc: string;
  originalScenesCount: number;
  videoHeadline: string;
  marketingAnalysis: string;
  scenes: StoryboardScene[];
}

export interface ScriptwriterResult {
  productName: string;
  tone: string;
  targetDuration: string;
  hooks: string[];
  fullScript: string;
  scenes: {
    number: number;
    visual: string;
    voiceover: string;
    caption: string;
    duration: number;
  }[];
}

export interface SocialPostResult {
  platform: 'TikTok' | 'Instagram' | 'Facebook';
  caption: string;
  hashtags: string[];
  bestPostingTime: string;
  callToAction: string;
}

export interface LibraryItem {
  id: string;
  type: 'video' | 'storyboard' | 'script';
  title: string;
  date: string;
  thumbnailUrl: string;
  data: any; // Saves full results
}
