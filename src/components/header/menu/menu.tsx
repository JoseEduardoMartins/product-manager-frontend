import { Dispatch, SetStateAction } from 'react';
import { FaHeart, FaSignOutAlt, FaTruck, FaUser } from 'react-icons/fa';
import { FaGear } from 'react-icons/fa6';
import { User } from '../../../contexts/AuthContext';
import { MenuItem } from './menuItem';

export type MenuType = {
  user: User | null;
  signOut: () => void;
  setIsVisible: Dispatch<SetStateAction<any>>;
};

export const Menu = ({ user, signOut, setIsVisible }: MenuType) => {
  const handleIsVisible = (method: () => void) => {
    method();
    setIsVisible(false);
  };
  return (
    <div className="absolute top-20 right-2 text-black right-0 flex flex-col items-stretch bg-white rounded-lg pb-2 w-56 shadow-2xl shadow-gray-500/40">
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
      <div role="group" className="flex flex-col mt-2 px-2">
        <MenuItem text="Perfil" method={() => undefined} icon={FaUser} />
        <MenuItem text="Pedidos" method={() => undefined} icon={FaTruck} />
        <MenuItem text="Favoritos" method={() => undefined} icon={FaHeart} />
        <MenuItem text="Configurações" method={() => undefined} icon={FaGear} />
        <MenuItem
          text="Sair"
          method={() => handleIsVisible(signOut)}
          icon={FaSignOutAlt}
        />
      </div>
    </div>
  );
};
