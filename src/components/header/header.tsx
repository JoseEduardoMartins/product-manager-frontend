import { AuthContext } from '@/contexts/AuthContext';
import { useRouter } from 'next/navigation';
import { useContext, useState } from 'react';
import { FaShoppingCart, FaUser } from 'react-icons/fa';
import { InputSearch } from '../form/input';
import { Menu } from './menu';

export const Header = () => {
  const router = useRouter();

  const { user, isAuthenticated, signOut } = useContext(AuthContext);
  const [menuIsVisible, setmenuIsVisible] = useState(false);

  return (
    <>
      <header className="bg-white text-black h-20 flex flex-row justify-between items-center px-8">
        <a className="text-2xl font-bold" href="/#">
          Martins
        </a>
        <InputSearch />
        <div className="flex flex-row justify-between items-center gap-8">
          <div className="relative">
            <FaShoppingCart className="size-5 cursor-pointer" />
            {/* <span className="absolute top-0 right-0 border rounded-full bg-white text-black font-bold size-5 flex items-center flex-row justify-center">
            0
          </span> */}
          </div>
          <div>
            <FaUser
              className="size-5 cursor-pointer"
              onClick={() =>
                isAuthenticated
                  ? setmenuIsVisible(!menuIsVisible)
                  : router.push('/sign-in')
              }
            />
            {menuIsVisible && (
              <Menu
                user={user}
                signOut={signOut}
                setIsVisible={setmenuIsVisible}
              />
            )}
          </div>
        </div>
      </header>
    </>
  );
};
