import { FaShoppingCart, FaUser } from 'react-icons/fa';
import { InputSearch } from '../form/input';
import { Menu } from '../menu';
import { useHeader } from './useHeader';
import { useRouter } from 'next/navigation';
import { Box } from '../box';
import Link from 'next/link';

export const Header = () => {
  const router = useRouter();

  const { user, isAuthenticated, menuIsVisible, setmenuIsVisible, manuItems } =
    useHeader();

  return (
    <>
      <header className="bg-white text-black h-20 flex flex-row justify-between items-center px-8">
        <a className="text-2xl font-bold" href="/#">
          Martins
        </a>
        <InputSearch />
        <div className="flex flex-row justify-between items-center gap-8">
          <Link href="/cart" aria-label="Carrinho">
            <FaShoppingCart className="size-5 cursor-pointer" />
          </Link>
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
              <Box className="absolute top-20 right-2 text-black right-0">
                <div className="pl-5 py-4">
                  <div>
                    <h3 className="break-inside-avoid font-body text-sm text-subtitle2 font-semi-bold ">
                      {user?.name}
                    </h3>
                  </div>
                  <div>
                    <div className="break-inside-avoid font-body text-xs text-caption font-regular text-gray-600">
                      {user?.email}
                    </div>
                  </div>
                </div>
                <Menu items={manuItems} />
              </Box>
            )}
          </div>
        </div>
      </header>
    </>
  );
};
