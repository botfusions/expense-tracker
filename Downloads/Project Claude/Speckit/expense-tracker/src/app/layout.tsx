import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Harcama Takip',
  description: 'Kişisel harcama takip uygulaması',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
