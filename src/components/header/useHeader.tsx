import { AuthContext } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useContext, useState } from 'react';
import { FaHeart, FaSignOutAlt, FaTruck, FaUser } from 'react-icons/fa';
import { FaGear } from 'react-icons/fa6';

export const useHeader = () => {
  const router = useRouter();

  const { user, isAuthenticated, signOut } = useContext(AuthContext);
  const [menuIsVisible, setmenuIsVisible] = useState(false);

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
      method: () => {
        signOut();
        setmenuIsVisible(false);
      },
      icon: FaSignOutAlt
    }
  ];

  return { user, isAuthenticated, menuIsVisible, setmenuIsVisible, manuItems };
};
