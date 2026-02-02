export type AnnouncementType = 'promotion' | 'event' | 'closure' | 'general';

export interface Announcement {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  type: AnnouncementType;
  priority: number;
  isActive: boolean;
  publishDate: Date;
  expiryDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AnnouncementFormData {
  title: string;
  content: string;
  imageUrl?: string;
  type: AnnouncementType;
  priority: number;
  isActive: boolean;
  publishDate: Date;
  expiryDate?: Date;
}
