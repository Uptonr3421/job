
import { createClient } from 'next-sanity'

// Environment variables for Sanity connection
export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET;
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2024-05-01';

if (!projectId) throw new Error('The NEXT_PUBLIC_SANITY_PROJECT_ID environment variable is required.');
if (!dataset) throw new Error('The NEXT_PUBLIC_SANITY_DATASET environment variable is required.');

/**
 * The Sanity client.
 * This client is configured to use the `next-sanity/live` features,
 * including Visual Editing on Vercel preview deployments.
 */
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Use the Content Delivery Network (CDN) for faster responses.
  // This is the default and is recommended for production.
  useCdn: true,
  // Stega is used to enable Visual Editing. 
  // It should only be enabled in preview environments.
  stega: {
    enabled: process.env.NEXT_PUBLIC_VERCEL_ENV === 'preview',
  },
});
