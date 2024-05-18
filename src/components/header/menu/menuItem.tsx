import { IconType } from 'react-icons';

export type MenuItemType = {
  text: string;
  method: () => void;
  icon: IconType;
};

export const MenuItem = (props: MenuItemType) => {
  return (
    <div className="rounded-lg hover:cursor-pointer hover:bg-gray-200 focus:bg-gray-200 houver:outline-none focus:outline-gray-300 transition duration-300 ease-in-out">
      <button
        type="button"
        className="w-full flex items-center gap-x-4 p-3 rounded-lg"
        onClick={props.method}
      >
        <props.icon className="text-lime-600 size-4" />
        <p className="break-inside-avoid font-body text-body2 font-regular ">
          {props.text}
        </p>
      </button>
    </div>
  );
};
