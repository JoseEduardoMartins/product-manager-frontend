import { useFormContext } from 'react-hook-form';

export type InputDateType = {
  name: string;
  required?: boolean;
  size?: 'small' | 'average' | 'big';
};

const sizeClass = {
  small: ' mt-1 p-4 max-h-10',
  average: ' mt-1 p-4 max-h-14',
  big: ' mt-1 p-8 max-h-18'
};

export const InputDate = ({
  name,
  required = false,
  size = 'average'
}: InputDateType) => {
  const { register } = useFormContext();

  return (
    <div
      className={
        'flex border justify-between items-center rounded-lg text-font-color-primary placeholder:text-font-color-disabled text-body1 focus-within:outline-none focus-within:ring-inset focus-within:ring-1 space-x-3 border-gray-500/[.32] hover:border-gray-800 focus-within:border-primary focus-within:ring-primary text-gray-800' +
        sizeClass[size]
      }
    >
      <input
        className="flex border-0 outline-0 w-full bg-transparent disabled:cursor-not-allowed disabled:text-font-color-disabled"
        type="date"
        {...register(name, {
          required
        })}
      />
    </div>
  );
};
