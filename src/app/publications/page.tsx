import type { Metadata } from 'next';
import PublicationsContent from './PublicationsContent';

export const metadata: Metadata = {
  title: 'Publications',
  description:
    'Twenty-four books across The Utility Network, trade non-fiction, literary fiction, historical mystery, verse epics, and children’s literature — plus The Master Work Function preprint on engrXiv (427 downloads) and Current Biology.',
};

export default function PublicationsPage() {
  return <PublicationsContent />;
}
