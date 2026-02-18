import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pars Tabela | Profesyonel Tabela & Reklam Cozumleri',
  description:
    'Profesyonel neon tabela, LED tabela ve elektronik tabela cozumleri. 15 yili askin deneyim ile isiginizla fark yaratin.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('pars-tabela-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme:dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-screen bg-gray-50 antialiased dark:bg-gray-950">{children}</body>
    </html>
  );
}
