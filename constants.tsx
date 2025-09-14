import React from 'react';
import { Platform, PlatformDetails } from './types';

export const PLATFORMS: PlatformDetails[] = [
  {
    id: Platform.Twitter,
    name: 'Twitter',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M22 4s-.7 2.1-2 3.4c1.6 1.4 2.8 3.2 3 5.2-1.4 1-2.8 1.8-4.4 2.2-2.3 5.4-7.4 9.2-13.2 9.4-3.5.1-6.7-1.2-9.2-3.4s-4-5.4-3.9-8.8c.1-3.2 1.6-6.1 4.1-8.2 2.3-1.9 5.1-2.8 8-2.6C12 2 15.1 3.4 17.6 5.6c.8.7 1.4 1.5 2 2.3.2-.1.4-.1.6-.2 1.8-.6 3.4-1.6 4.8-2.9z"></path>
      </svg>
    ),
    color: 'border-sky-400',
    description: 'Short, punchy updates and conversations. Max 280 characters.',
  },
  {
    id: Platform.Instagram,
    name: 'Instagram',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
      </svg>
    ),
    color: 'border-pink-500',
    description: 'Visually-driven content. High-quality images and videos.',
  },
  {
    id: Platform.LinkedIn,
    name: 'LinkedIn',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
        <rect x="2" y="9" width="4" height="12"></rect>
        <circle cx="4" cy="4" r="2"></circle>
      </svg>
    ),
    color: 'border-blue-500',
    description: 'Professional networking, industry insights, and career development.',
  },
  {
    id: Platform.Facebook,
    name: 'Facebook',
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
      </svg>
    ),
    color: 'border-blue-700',
    description: 'Broad audience, community building, and diverse content formats.',
  },
  {
    id: Platform.TikTok,
    name: 'TikTok',
    icon: (
       <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M16.5 6.5a4.5 4.5 0 1 0-9 0 4.5 4.5 0 0 0 9 0zM7.5 11h9a4.5 4.5 0 0 1 4.5 4.5v0a4.5 4.5 0 0 1-4.5 4.5h-4.5V11z" />
      </svg>
    ),
    color: 'border-red-500',
    description: 'Short-form, engaging video content with a focus on trends.',
  }
];
