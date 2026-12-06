import type { Metadata } from 'next';
import VenturesContent from './VenturesContent';

export const metadata: Metadata = {
  title: 'Ventures',
  description:
    'Serial founder across AI enterprise software, hospitality, post-quantum security, blockchain, neuroscience, renewable energy, agriculture, and film. BasaltHQ Suite (including BasaltAegis), LuminaPMS + Companion, The Utility Company, Imursi Ethomics, and more.',
};

export default function VenturesPage() {
  return <VenturesContent />;
}
