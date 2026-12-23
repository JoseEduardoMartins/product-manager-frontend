import { FaShoppingCart, FaUser } from 'react-icons/fa';
import { InputSearch } from '../form/input';
import { Menu } from '../menu';
import { useHeader } from './useHeader';
import { useRouter } from 'next/navigation';
import { Box } from '../box';
import Link from 'next/link';

const cartLabel = (count: number) =>
  !count
    ? 'Carrinho'
    : `Carrinho com ${count} ${count === 1 ? 'item' : 'itens'}`;

export const Header = () => {
  const router = useRouter();

  const {
    user,
    isAuthenticated,
    cartCount,
    menuIsVisible,
    setmenuIsVisible,
    manuItems
  } = useHeader();

  return (
    <>
      <header className="bg-white text-black h-20 flex flex-row justify-between items-center px-8">
        <a className="text-2xl font-bold" href="/#">
          Martins
        </a>
        <InputSearch />
        <div className="flex flex-row justify-between items-center gap-8">
          <Link
            href="/cart"
            className="relative"
            aria-label={cartLabel(cartCount)}
          >
            <FaShoppingCart className="size-5 cursor-pointer" />
            {cartCount > 0 && (
              <span
                aria-hidden
                className="absolute -right-3 -top-2 min-w-[1.25rem] rounded-full bg-lime-600 px-1 text-center text-xs font-bold leading-5 text-white"
              >
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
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
