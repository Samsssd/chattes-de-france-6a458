export const TABLES = {
  cats: "app_1ad3f0_cats",
} as const;

export type CatRow = {
  id: string;
  name: string;
  description: string | null;
  image_url: string;
  user_id: string;
  created_at: string;
};
