import { getProduct } from '@/lib/api';
import ProductPageContent from '@/components/ProductPageContent';
import Link from 'next/link';

// Correct type for params in Next.js 15+ (if used) or 13+
// Params is a promise in newer versions, but let's stick to standard prop usage or await it if needed.
// For now assuming standard: { params: { slug: string } }

// Wait, getting `params` in Page component.
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const product = await getProduct(slug);

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center gap-4">
                <h1 className="text-2xl font-bold">Product Not Found</h1>
                <Link href="/" className="text-blue-600 hover:underline">Go Back Home</Link>
            </div>
        );
    }

    return <ProductPageContent product={product} />;
}
