'use client';

import { AuthContext } from '@/contexts/AuthContext';
import { FavoritesContext } from '@/contexts/FavoritesContext';
import { getApiErrorMessage } from '@/services/api-error';
import { useRouter } from 'next/navigation';
import { useContext, useState } from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';

type FavoriteButtonProps = { productId: number; className?: string };

export const FavoriteButton = ({
  productId,
  className = ''
}: FavoriteButtonProps) => {
  const router = useRouter();
  const { isAuthenticated, isLoading } = useContext(AuthContext);
  const { isFavorite, toggleFavorite } = useContext(FavoritesContext);
  const [isBusy, setIsBusy] = useState(false);
  const [error, setError] = useState('');

  const active = isFavorite(productId);

  const handleClick = async () => {
    // Favoritos são por usuário: sem sessão, entra e volta para cá.
    if (!isAuthenticated) {
      router.push(
        `/sign-in?redirect=${encodeURIComponent(window.location.pathname)}`
      );
      return;
    }

    setIsBusy(true);
    setError('');
    try {
      await toggleFavorite(productId);
    } catch (err) {
      setError(getApiErrorMessage(err));
    } finally {
      setIsBusy(false);
    }
  };

  const Icon = active ? FaHeart : FaRegHeart;

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isBusy || isLoading}
      aria-pressed={active}
      aria-label={active ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
      title={error || undefined}
      className={`rounded-full bg-white/90 p-2 shadow transition hover:scale-110 disabled:opacity-60 ${className}`}
    >
      <Icon className={`size-5 ${active ? 'text-red-500' : 'text-gray-600'}`} />
      {error && (
        <span className="sr-only" role="alert">
          {error}
        </span>
      )}
    </button>
  );
};

export default FavoriteButton;
