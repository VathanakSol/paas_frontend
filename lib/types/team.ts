export interface Team {
  id: string;
  name: string;
  description: string;
  avatar_url: string;
  slug: string;
  owner_username: string;
  created_at: string;
  updated_at: string;
}

export interface TeamCreate {
  name: string;
  description: string;
  avatar_url: string;
  slug: string;
}

export interface TeamUpdate {
  name: string;
  description: string;
  avatar_url: string;
  slug: string;
}

export interface TeamPatch {
  name?: string;
  description?: string;
  avatar_url?: string;
  slug?: string;
}

export interface TeamResponse<T = Team> {
  message: string;
  data: T;
}