import { render, screen } from '@testing-library/react';
import { ProductItem } from '@/components/products/product-item';

jest.mock('next/navigation', () => ({
  useRouter: () => ({ push: jest.fn() })
}));

describe('ProductItem', () => {
  it('mostra nome, marca, preço e link do produto', () => {
    render(
      <ProductItem
        product={{
          id: 7,
          name: 'Tênis Corrida',
          brand: 'Marca',
          price: 299.9,
          image_url: 'https://exemplo.com/t.png',
          is_active: true,
          category_id: 1,
          company_id: 1
        }}
      />
    );

    expect(screen.getByText('Tênis Corrida')).toBeInTheDocument();
    expect(screen.getByText('Marca')).toBeInTheDocument();
    expect(screen.getByText(/R\$\s299,90/)).toBeInTheDocument();
    expect(screen.getByRole('link')).toHaveAttribute('href', '/products/7');
    expect(screen.getByRole('img')).toHaveAttribute('alt', 'Tênis Corrida');
    expect(
      screen.getByRole('button', { name: 'Adicionar aos favoritos' })
    ).toBeInTheDocument();
  });
});
