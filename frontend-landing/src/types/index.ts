export interface ContactFormData {
  name: string;
  phone: string;
  email: string;
  comment: string;
}

export interface ContactResponse {
  success: boolean;
  message: string;
  ai_analysis: string | null;
  ai_reply: string | null;
}

export interface HealthResponse {
  status: string;
  timestamp: string;
  version: string;
}

export interface MetricsResponse {
  total_requests: number;
  today_requests: number;
  unique_ips: number;
  last_request_at: string | null;
  ai_requests: number;
  ai_failures: number;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  link: string;
  color: string;
}

export interface Skill {
  name: string;
  level: number;
  category: string;
}
