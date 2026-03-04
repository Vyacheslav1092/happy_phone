import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { OrderProvider } from '@/contexts/OrderContext';
import { Navigation } from '@/components/layout/Navigation';

const inter = Inter({ subsets: ['latin', 'cyrillic'] });

export const metadata: Metadata = {
    title: 'Доставка посылок',
    description: 'Сервис оформления заявок на доставку',
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="ru">
        <body className={inter.className}>
        <OrderProvider>
            <Navigation />
            <main className="container mx-auto px-4 py-8 max-w-4xl">
                {children}
            </main>
        </OrderProvider>
        </body>
        </html>
    );
}