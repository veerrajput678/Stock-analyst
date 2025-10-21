
export interface GroundingSource {
  uri: string;
  title: string;
}

export interface AnalysisResult {
  text: string;
  sources: GroundingSource[];
}

export enum AppMode {
  Analyzer = 'ANALYZER',
  Portfolio = 'PORTFOLIO',
}

export interface ParsedSection {
    title: string;
    content: string;
}
