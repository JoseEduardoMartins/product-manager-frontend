import { useFormContext } from 'react-hook-form';
import { IconType } from 'react-icons';

export type InputNumberType = {
  name: string;
  placeholder?: string;
  required?: boolean;
  size?: 'small' | 'average' | 'big';
  firstIcon?: IconType;
  lastIcon?: IconType;
};

const sizeClass = {
  small: ' mt-1 p-4 max-h-10',
  average: ' mt-1 p-4 max-h-14',
  big: ' mt-1 p-8 max-h-18'
};

export const InputNumber = ({
  name,
  placeholder,
  required = false,
  size = 'average',
  ...props
}: InputNumberType) => {
  const { register } = useFormContext();

  return (
    <div
      className={
        'flex border justify-between items-center rounded-lg text-font-color-primary placeholder:text-font-color-disabled text-body1 focus-within:outline-none focus-within:ring-inset focus-within:ring-1 space-x-3 border-gray-500/[.32] hover:border-gray-800 focus-within:border-primary focus-within:ring-primary text-gray-800' +
        sizeClass[size]
      }
    >
      {props.firstIcon && (
        <div className="flex text-gray-600">
          <props.firstIcon className="cursor-pointer size-6" />
        </div>
      )}
      <input
        className="flex border-0 outline-0 w-full bg-transparent disabled:cursor-not-allowed disabled:text-font-color-disabled [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
        type="number"
        placeholder={placeholder}
        {...register(name, {
          required
        })}
      />
      {props.lastIcon && (
        <div className="flex text-gray-600">
          <props.lastIcon className="cursor-pointer size-6" />
        </div>
      )}
    </div>
  );
};
