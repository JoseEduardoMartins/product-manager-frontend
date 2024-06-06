import { IconType } from 'react-icons';

export type MenuItemType = {
  text: string;
  isActive?: boolean;
  method: () => void;
  icon: IconType;
};

export const MenuItem = ({
  text,
  isActive = false,
  method,
  ...rest
}: MenuItemType) => {
  return (
    <div
      className={
        isActive
          ? 'rounded-lg cursor-pointer bg-gray-200 houver:outline-none focus:outline-gray-300 transition duration-300 ease-in-out'
          : 'rounded-lg cursor-pointer hover:bg-gray-200 focus:bg-gray-200 houver:outline-none focus:outline-gray-300 transition duration-300 ease-in-out'
      }
    >
      <button
        type="button"
        className="w-full flex items-center gap-x-4 p-3 rounded-lg"
        onClick={method}
      >
        <rest.icon className="text-lime-600 size-4" />
        <p className="break-inside-avoid font-body text-body2 font-regular ">
          {text}
        </p>
      </button>
    </div>
  );
};
