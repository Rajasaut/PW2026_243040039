import { unstable_rethrow } from 'next/navigation';

export type ProdukReferensi = {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  stock: number;
};

const PRODUK_CONTOH: ProdukReferensi[] = [
  {
    id: 1,
    title: 'Essence Mascara Lash Princess',
    description: 'Maskara untuk membantu membuat bulu mata tampak lebih panjang dan tebal.',
    category: 'beauty',
    price: 9.99,
    rating: 4.94,
    stock: 5,
  },
  {
    id: 2,
    title: 'Eyeshadow Palette with Mirror',
    description: 'Palet eyeshadow dengan pilihan warna untuk riasan sehari-hari.',
    category: 'beauty',
    price: 19.99,
    rating: 3.28,
    stock: 44,
  },
  {
    id: 3,
    title: 'Powder Canister',
    description: 'Bedak tabur dalam kemasan praktis untuk kebutuhan riasan.',
    category: 'beauty',
    price: 14.99,
    rating: 4.64,
    stock: 89,
  },
  {
    id: 4,
    title: 'Red Lipstick',
    description: 'Lipstik berwarna merah untuk melengkapi penampilan.',
    category: 'beauty',
    price: 12.99,
    rating: 4.36,
    stock: 91,
  },
  {
    id: 5,
    title: 'Red Nail Polish',
    description: 'Cat kuku berwarna merah dengan kemasan yang mudah digunakan.',
    category: 'beauty',
    price: 8.99,
    rating: 4.32,
    stock: 79,
  },
  {
    id: 6,
    title: 'Calvin Klein CK One',
    description: 'Parfum dengan aroma segar untuk digunakan sehari-hari.',
    category: 'fragrances',
    price: 49.99,
    rating: 4.37,
    stock: 29,
  },
];

function isProduk(value: unknown): value is ProdukReferensi {
  if (!value || typeof value !== 'object') return false;

  const produk = value as Record<string, unknown>;
  return (
    typeof produk.id === 'number' &&
    typeof produk.title === 'string' &&
    typeof produk.description === 'string' &&
    typeof produk.category === 'string' &&
    typeof produk.price === 'number' &&
    typeof produk.rating === 'number' &&
    typeof produk.stock === 'number'
  );
}

export async function ambilDaftarProduk(): Promise<{
  products: ProdukReferensi[];
  menggunakanContoh: boolean;
}> {
  try {
    const res = await fetch('https://dummyjson.com/products?limit=6', {
      cache: 'no-store',
    });

    if (!res.ok) {
      throw new Error(`DummyJSON merespons dengan status ${res.status}.`);
    }

    const hasil: unknown = await res.json();
    if (
      !hasil ||
      typeof hasil !== 'object' ||
      !('products' in hasil) ||
      !Array.isArray(hasil.products) ||
      !hasil.products.every(isProduk)
    ) {
      throw new Error('Format data produk dari DummyJSON tidak valid.');
    }

    return { products: hasil.products, menggunakanContoh: false };
  } catch (error) {
    unstable_rethrow(error);
    console.error('Gagal mengambil daftar produk dari DummyJSON:', error);
    return { products: PRODUK_CONTOH, menggunakanContoh: true };
  }
}

export async function ambilDetailProduk(id: number): Promise<{
  product: ProdukReferensi | null;
  menggunakanContoh: boolean;
}> {
  try {
    const res = await fetch(`https://dummyjson.com/products/${id}`, {
      cache: 'no-store',
    });

    if (res.status === 404) {
      return { product: null, menggunakanContoh: false };
    }
    if (!res.ok) {
      throw new Error(`DummyJSON merespons dengan status ${res.status}.`);
    }

    const product: unknown = await res.json();
    if (!isProduk(product)) {
      throw new Error('Format detail produk dari DummyJSON tidak valid.');
    }

    return { product, menggunakanContoh: false };
  } catch (error) {
    unstable_rethrow(error);
    console.error(`Gagal mengambil produk ${id} dari DummyJSON:`, error);
    return {
      product: PRODUK_CONTOH.find((produk) => produk.id === id) ?? null,
      menggunakanContoh: true,
    };
  }
}
