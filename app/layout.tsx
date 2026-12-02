import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = {title:'Hazeeb Ahamed | Developer Portfolio',description:'IT undergraduate building full-stack applications, intelligent systems and practical digital solutions.'};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>}
