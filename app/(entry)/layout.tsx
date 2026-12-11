import type { Metadata } from 'next';

export const metadata: Metadata = { icons: { apple: [{ url: '/icons/portfolio-ns-180.png', sizes: '180x180', type: 'image/png' }] } };

export default function EntryLayout({ children }: { children: React.ReactNode }) { return <html lang="en"><body>{children}</body></html>; }

