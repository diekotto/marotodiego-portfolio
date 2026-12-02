import { createSocialImage, socialImageSize } from '@/lib/social-image';

export const dynamic = 'force-static';
export const alt = 'Diego Maroto — Freelance Cloud & DevOps Architect';
export const size = socialImageSize;
export const contentType = 'image/png';

export default function OpengraphImage() {
  return createSocialImage(
    'Diego Maroto',
    'Freelance Cloud & DevOps Architect',
    'AWS · Azure · Kubernetes · Terraform · CI/CD — remote, worldwide',
  );
}
