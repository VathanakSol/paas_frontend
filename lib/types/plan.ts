export interface Plan {
  id: string;
  name: string;
  description: string | null;
  monthly_price: number;
  yearly_price: number;
  max_projects: number;
  max_deployments_per_month: number;
  max_build_minutes_per_month: number;
  max_bandwidth_gb_per_month: number;
  max_storage_gb: number;
  max_databases: number;
  max_team_members: number;
  custom_domains_included: number;
  ssl_certificates_included: boolean;
  priority_support: boolean;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface PlanCreateRequest {
  name: string;
  description?: string;
  monthly_price: number;
  yearly_price: number;
  max_projects: number;
  max_deployments_per_month: number;
  max_build_minutes_per_month: number;
  max_bandwidth_gb_per_month: number;
  max_storage_gb: number;
  max_databases: number;
  max_team_members: number;
  custom_domains_included: number;
  ssl_certificates_included: boolean;
  priority_support: boolean;
  is_active: boolean;
}

export interface BaseResponse<T> {
  message: string;
  data: T | null;
}