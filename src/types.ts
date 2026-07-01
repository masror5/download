export interface QualityOption {
  id: string;
  label: string;
  size: string;
  watermark: string;
  speed: string;
}

export interface SecurityCheck {
  name: string;
  status: "Derbazbû" | "Metirsî" | "Nîşandek";
}

export interface SecurityScan {
  sslValid: boolean;
  threatLevel: "Eman" | "Hişyarî" | "Metirsîdar";
  threatScore: number;
  checks: SecurityCheck[];
  details: string;
}

export interface VideoDetails {
  title: string;
  platform: string;
  icon: string;
  originalUrl: string;
  cleanUrl: string;
  strippedTokens: string[];
  duration: string;
  qualities: QualityOption[];
  security: SecurityScan;
  sourceMaxQuality?: string;
}

export interface ChatMessage {
  role: "user" | "model";
  text: string;
  timestamp: string;
}

export interface DownloadHistoryItem {
  id: string;
  title: string;
  platform: string;
  url: string;
  timestamp: string;
  size: string;
  quality: string;
}
