import { profile } from '@/lib/content';
import { createSocialImage, socialImageSize } from '@/lib/social-image';

export const dynamic = 'force-static';
export const alt = 'Bitbucket & Jenkins to GitHub migration consulting';
export const size = socialImageSize;
export const contentType = 'image/png';

export default function OpengraphImage() {
  return createSocialImage(profile.name, 'Bitbucket & Jenkins to GitHub', '2,000+ repositories migrated');
}
