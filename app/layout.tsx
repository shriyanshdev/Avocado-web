import type { Metadata } from 'next';
import './styles.css';

export const metadata: Metadata = {
  title: 'Avocado — Keep track of what you said you’d do',
  description: 'Avocado finds the tasks, meetings, and reminders in your conversations. Review them and keep what matters.',
  icons: { icon: '/avocado-logo.svg' },
  openGraph: {
    title: 'Avocado — Keep track of what you said you’d do',
    description: 'A little help remembering the promises you make in calls, voice notes, and chats.',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
