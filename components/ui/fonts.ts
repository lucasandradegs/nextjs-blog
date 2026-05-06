import localFont from 'next/font/local'

import { Geist, Geist_Mono, Poppins } from 'next/font/google'

export const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const poppins = Poppins({ weight: ["400", "500", "600", "700"], subsets: ['latin'], variable: '--font-poppins' })

export const gliker = localFont({
  src: '../../fonts/Gliker-Regular.woff2',
  variable: '--font-gliker'
})