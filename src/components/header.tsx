import { FaSearch, FaRegUser, FaRegHeart } from 'react-icons/fa';
import { HiOutlineShoppingCart } from 'react-icons/hi';

const Header = () => {
  return (
    <header className="bg-black text-white h-20 flex flex-row justify-between items-center px-8">
      <a className="text-2xl font-bold" href="/#">
        Martins
      </a>
      <form
        className="bg-white text-black rounded-full p-3 flex flex-row justify-between items-center "
        action=""
      >
        <input className="focus:outline-none" type="text" />
        <button type="submit">
          <FaSearch className="size-5 bg-white text-black cursor-pointer hover:text-slate-500" />
        </button>
      </form>
      <div className="flex flex-row justify-between items-center gap-8">
        <button>
          <FaRegUser className="size-6 cursor-pointer hover:text-slate-500" />
        </button>
        <button>
          <FaRegHeart className="size-6 cursor-pointer hover:text-slate-500" />
        </button>
        <button className="relative p-3">
          <HiOutlineShoppingCart className="size-7 cursor-pointer hover:text-slate-500" />
          <span className="absolute top-0 right-0 border rounded-full bg-white text-black font-bold size-5 flex items-center flex-row justify-center">
            0
          </span>
        </button>
      </div>
    </header>
  );
};

export default Header;
