import { AuthContext } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useContext } from 'react';
import { FaHeart, FaSignOutAlt, FaTruck, FaUser } from 'react-icons/fa';
import { FaGear } from 'react-icons/fa6';

export const useCustomer = () => {
  const router = useRouter();

  const { signOut } = useContext(AuthContext);

  const manuItems = [
    {
      text: 'Perfil',
      method: () => router.push('/customer/profile'),
      icon: FaUser
    },
    {
      text: 'Pedidos',
      method: () => router.push('/customer/order'),
      icon: FaTruck
    },
    {
      text: 'Favoritos',
      method: () => router.push('/customer/wishlist'),
      icon: FaHeart
    },
    {
      text: 'Configurações',
      method: () => router.push('/customer/settings'),
      icon: FaGear
    },
    {
      text: 'Sair',
      method: () => signOut(),
      icon: FaSignOutAlt
    }
  ];

  return {
    manuItems
  };
};
