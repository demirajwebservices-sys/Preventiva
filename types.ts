import React from 'react';

export interface Review {
  id: string;
  author: string;
  rating: number;
  text: string;
  date: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}