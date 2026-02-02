export interface Table {
  id: string;
  name: string;
  capacity: number;
  isActive: boolean;
  position?: {
    x: number;
    y: number;
  };
  createdAt: Date;
  updatedAt: Date;
}

export interface TableFormData {
  name: string;
  capacity: number;
  isActive: boolean;
}
