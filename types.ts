
import React from 'react';

export interface NavItem {
  label: string;
  href: string;
}

export interface SolutionItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface PricingPlan {
  name: string;
  price: string;
  description: string;
  features: string[];
  cta: string;
  popular?: boolean;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: 'Blog' | 'Update' | 'Tool' | string;
  date: string;
  author?: string;
  image?: string;
}

