import { useEffect } from 'react';
import { useFormContext } from 'react-hook-form';
import { IconType } from 'react-icons';
import { formatPhone } from '@/utils/formatters/number-formatter';

export type InputType = {
  name: string;
  type: 'text' | 'tel' | 'email' | 'password';
  placeholder?: string;
  required?: boolean;
  icon?: IconType;
  iconMethod?: () => void;
};

export const Input = ({
  name,
  type,
  placeholder,
  required = false,
  ...props
}: InputType) => {
  const { register, watch, setValue } = useFormContext();
  const value = watch(name);

  useEffect(() => {
    if (type === 'tel') setValue(name, formatPhone(value));
  }, [name, type, value, setValue]);

  return (
    <div className="flex border justify-between items-center rounded-lg text-font-color-primary placeholder:text-font-color-disabled text-body1 focus-within:outline-none focus-within:ring-inset focus-within:ring-1 space-x-3 mt-1 p-4 max-h-14 border-gray-500/[.32] hover:border-gray-800 focus-within:border-primary focus-within:ring-primary text-gray-800">
      <input
        className="flex border-0 outline-0 w-full bg-transparent disabled:cursor-not-allowed disabled:text-font-color-disabled"
        type={type}
        placeholder={placeholder}
        {...register(name, {
          required
        })}
      />
      {props.icon && (
        <div className="flex text-gray-600">
          <props.icon
            className="cursor-pointer size-6"
            onClick={props?.iconMethod}
          />
        </div>
      )}
    </div>
  );
};
