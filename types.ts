export interface SalesData {
  name: string;
  plan: number;
  fact: number;
  unit: string;
}

export interface FinancialData {
  name:string;
  plan: number;
  fact: number;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

export interface TabItem {
  id: string;
  label: string;
  title: string;
  content: string[];
  imageUrl: string;
}