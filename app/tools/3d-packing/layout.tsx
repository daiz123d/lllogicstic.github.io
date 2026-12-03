import type { Metadata } from 'next';

import '../../globals.css';

export const metadata: Metadata = {
  title: '3D Packing | KLD',
  description: 'Lập phương án xếp hàng 3D ngay trên trình duyệt.',
  icons: '/icon.svg',
};

export default function PackingLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}
