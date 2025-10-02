export default interface Category {
  id: string;                // UUID v4
  name: string;              // Unique name (1-50 chars)
  createdAt: string;         // ISO 8601 timestamp
}

export interface CategoryInput {
  name: string;
}
