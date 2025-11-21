export type SkinTone = 'anime-white' | 'exotic-tan';

export type EyeShape = 'narrow-slanted' | 'exaggerated-anime' | 'exotic-almond' | 'default-narrow';

export type Hairstyle = 'kpop-idol' | 'kawaii-anime' | 'traditional-bun' | 'cyberpunk-neon';

export type Background = 'neon-tokyo' | 'cherry-blossoms';

export interface Accessory {
  id: string;
  type: 'cherry-petals' | 'neon-glow' | 'characters' | 'lantern';
  name: string;
}

export interface AvatarState {
  skinTone: SkinTone;
  eyeShape: EyeShape;
  hairstyle: Hairstyle;
  background: Background;
  accessories: Accessory[];
}

export interface NotificationMessage {
  id: string;
  message: string;
  timestamp: number;
}
