export interface Invoice {
  id: string;
  subscription_id: string;
  amount: number;
  currency: string;
  status: string;
  invoice_date: string;
  due_date: string;
  paid_date?: string;
  created_at: string;
  updated_at: string;
}

export interface InvoiceCreateRequest {
  amount: number;
  currency: string;
  due_date: string;
}

export interface BaseResponse<T> {
  message: string;
  data: T;
}