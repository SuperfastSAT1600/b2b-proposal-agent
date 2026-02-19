export interface StorytellingFramework {
  problem: {
    headline: string;
    painPoints: string[];
    marketContext: string;
  };
  solution: {
    headline: string;
    valueProps: string[];
    howItWorks: string;
  };
  vision: {
    headline: string;
    outcomes: string[];
    callToAction: string;
  };
}

export interface ProposalStrategy {
  framework: StorytellingFramework;
  targetAudience: string;
  toneAndStyle: string;
  estimatedSlideCount: number;
}
