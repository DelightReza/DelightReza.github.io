export type PanelId = 'about' | 'work' | null;

export type SlideDirection = 'left' | 'right';

export type SocialPlatformId = 'instagram' | 'twitter' | 'github' | 'telegram';

export interface ProfileConfig {
  brand: string;
  fullName: string;
  handle: string;
  heroSubtitle: string;
  skillsMotto: string;
  skillsIntro: string;
  githubPagesUrl: string;
  backdropImage: string;
}

export interface ProfileFact {
  label: string;
  value: string;
}

export interface SkillArea {
  area: string;
  detail: string;
}

export interface WorkItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  meta: string;
  href?: string;
  ctaLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export interface SocialLinkItem {
  id: SocialPlatformId;
  platform: string;
  handle: string;
  href: string;
}

export interface WishMessage {
  id: string;
  label: string;
  text: string;
  source: string;
}
