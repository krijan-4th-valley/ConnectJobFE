// Global type definitions for the Connect Job application

declare global {
  interface Window {
    dataLayer: any[];
    lintrk: any;
    _linkedin_data_partner_ids: string[];
  }
}

// Redux store types
export interface RootState {
  // Define your root state structure here
  // Example:
  // user: UserState;
  // jobs: JobsState;
  // etc.
}

// Common component props
export interface BaseComponentProps {
  className?: string;
  children?: React.ReactNode;
}

// API response types
export interface ApiResponse<T = any> {
  data: T;
  status: number;
  message?: string;
}

// User types
export interface User {
  id: string;
  email: string;
  name: string;
  role: "jobseeker" | "employer" | "admin";
  createdAt: string;
  updatedAt: string;
}

// Job types
export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  requirements: string[];
  salary?: {
    min: number;
    max: number;
    currency: string;
  };
  type: "full-time" | "part-time" | "contract" | "internship";
  status: "active" | "inactive" | "draft";
  createdAt: string;
  updatedAt: string;
}

// Form types
export interface FormField {
  name: string;
  label: string;
  type: "text" | "email" | "password" | "select" | "textarea" | "file";
  required?: boolean;
  options?: { value: string; label: string }[];
  validation?: any;
}

// Environment variables
declare namespace NodeJS {
  interface ProcessEnv {
    NEXT_PUBLIC_URL: string;
    NEXT_PUBLIC_URL_IN: string;
    NEXT_PUBLIC_RESOURCE_DOMAIN: string;
    NEXT_PUBLIC_GA_TRACKING: string;
    NEXT_PUBLIC_ANALYTICS_ID: string;
    NEXT_PUBLIC_LINKEDIN_TRACKING: string;
    NODE_ENV: "development" | "production" | "test";
  }
}

export {};
