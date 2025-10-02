export interface Subscription {
  id: string;
  user_id: string;
  plan_id: string;
  current_period_start: string;
  current_period_end: string;
  cancel_at_period_end: boolean;
  created_at: string;
  updated_at: string;
}

export interface SubscriptionCreateRequest {
  plan_id: string;
}

export interface SubscriptionUpdateRequest {
  user_id?: string;
  plan_id?: string;
  current_period_start?: string;
  current_period_end?: string;
  cancel_at_period_end?: boolean;
}

export interface BaseResponse<T> {
  message: string;
  data: T | null;
}