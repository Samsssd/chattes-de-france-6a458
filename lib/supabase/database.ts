export type Database = {
  public: {
    Tables: {
      app_1ad3f0_cats: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          image_url: string;
          user_id: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          image_url: string;
          user_id: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          image_url?: string;
          user_id?: string;
          created_at?: string;
        };
      };
    };
  };
};
