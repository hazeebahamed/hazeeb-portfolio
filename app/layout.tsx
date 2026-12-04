import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Hazeeb Ahamed | Developer Portfolio',

  description:
    'Fourth-year IT undergraduate building full-stack mobile and web applications, REST APIs, intelligent systems and cloud-deployed digital solutions.',

  keywords: [
    'Hazeeb Ahamed',
    'Software Engineering',
    'Full Stack Developer',
    'React Native',
    'React',
    'Next.js',
    'Node.js',
    'Developer Portfolio',
    'Sri Lanka',
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}