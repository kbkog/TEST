export enum Platform {
  Twitter = 'Twitter',
  Instagram = 'Instagram',
  LinkedIn = 'LinkedIn',
  Facebook = 'Facebook',
  TikTok = 'TikTok',
}

export interface GeneratedPost {
  platform: Platform;
  content: string;
  hashtags: string[];
  imageSuggestion: string;
}

export interface PlatformDetails {
  id: Platform;
  name: string;
  icon: JSX.Element;
  color: string;
  description: string;
}
