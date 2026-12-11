import type { Metadata } from 'next';
import { Inter, Calistoga } from 'next/font/google';
import { notFound } from 'next/navigation';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';
import { RevealChat } from '@/components/RevealChat';
import { routing } from '@/i18n/routing';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const calistoga = Calistoga({
    subsets: ['latin'],
    variable: '--font-serif',
    weight: ['400'],
});

export const metadata: Metadata = {
    title: "Ferdinand's Portfolio",
    description: 'Modern & Minimalist Ferdinand Portfolio',
};

export const dynamicParams = false;

export function generateStaticParams() {
    return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
    children,
    params,
}: Readonly<{
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
}>) {
    const { locale } = await params;
    if (!hasLocale(routing.locales, locale)) {
        notFound();
    }

    setRequestLocale(locale);
    const messages = await getMessages();

    return (
        <html lang={locale} className="scroll-smooth">
            <body
                className={cn(
                    inter.variable,
                    calistoga.variable,
                    'bg-gray-900 text-white antialiased font-sans'
                )}
            >
                <NextIntlClientProvider messages={messages}>
                    {children}
                    <Toaster />
                    <RevealChat />
                </NextIntlClientProvider>
            </body>
        </html>
    );
}
