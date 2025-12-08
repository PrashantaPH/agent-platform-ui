export interface Metadata {
  total: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}

export interface GetAgentResponse<T> {
  agents: T[];
  metadata: Metadata
}

export interface ApiResponse<T = unknown> {
  api_status: 'SUCCESS' | 'FAILURE';
  api_version: string;
  message: string;
  data?: T;
}

export interface Agent {
  agentId: string;
  name: string;
  email: string;
  phone: string;
  region: string;
  salesTarget: number;
  currentSales: number;
  commission: number;
  joinDate: string;
  status: 'active' | 'inactive';
}

export interface PolicySale {
  id: string;
  agentId: string;
  policyType: 'Life' | 'Health' | 'Auto';
  policyNumber: string;
  customerName: string;
  premiumAmount: number;
  tenure: number;
  commission: number;
  date: string;
  status: 'active' | 'pending' | 'cancelled';
}

export interface CommissionRule {
  id: string;
  policyType: 'Life' | 'Health' | 'Auto';
  premiumMin: number;
  premiumMax: number;
  tenureMin: number;
  tenureMax: number;
  commissionRate: number;
}

export interface Activity {
  id: string;
  type: 'sale' | 'agent_added' | 'commission_paid' | 'target_achieved';
  description: string;
  timestamp: string;
  agentName?: string;
}