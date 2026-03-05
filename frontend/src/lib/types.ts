export interface Link {
  id: number;
  name: string;
  url: string;
  category_id: number;
  position: number;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
  position: number;
  created_at: string;
  links: Link[];
}
