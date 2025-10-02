export enum TeamRole {
  ADMIN = 'admin',
  MEMBER = 'member'
}

export interface UserTeam {
  id: string;
  user_id: string;
  team_id: string;
  role: TeamRole;
  joined_at: string;
}

export interface UserTeamCreate {
  user_id: string;
  team_id: string;
  role?: TeamRole;
}

export interface UserTeamUpdate {
  user_id?: string;
  team_id?: string;
  role?: TeamRole;
}

export interface UserTeamResponse<T = UserTeam> {
  message: string;
  data: T;
}