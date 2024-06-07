import { AuthContext } from '@/contexts/AuthContext';
import { usePathname, useRouter } from 'next/navigation';
import { useContext } from 'react';
import { FaHeart, FaSignOutAlt, FaTruck, FaUser } from 'react-icons/fa';
import { FaGear } from 'react-icons/fa6';

export const useCustomer = () => {
  const router = useRouter();
  const pathname = usePathname();
  const { signOut } = useContext(AuthContext);

  const menuItems = [
    {
      text: 'Perfil',
      isActive: pathname === '/customer/profile',
      method: () => router.push('/customer/profile'),
      icon: FaUser
    },
    {
      text: 'Pedidos',
      isActive: pathname === '/customer/order',
      method: () => router.push('/customer/order'),
      icon: FaTruck
    },
    {
      text: 'Favoritos',
      isActive: pathname === '/customer/wishlist',
      method: () => router.push('/customer/wishlist'),
      icon: FaHeart
    },
    {
      text: 'Configurações',
      isActive: pathname === '/customer/settings',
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
    menuItems
  };
};
