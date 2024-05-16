import { IconType } from 'react-icons';
import { FormFieldError } from './formFieldError';
import { Input, InputMask, InputPassword, InputText } from './input';
import Label from './label';
export type FormFieldType = {
  label: string;
  name: string;
  type: 'text' | 'tel' | 'email' | 'password';
  mask?: string;
  placeholder?: string;
  required?: boolean;
  inputFirstIcon?: IconType;
  inputLastIcon?: IconType;
};

export const FormField = ({
  label,
  name,
  type,
  mask,
  placeholder,
  required = false,
  inputFirstIcon,
  inputLastIcon
}: FormFieldType) => (
  <div className="w-full relative">
    <div className="w-full flex flex-col">
      <Label value={label} required={required} />
      {type === 'password' && <InputPassword name={name} required={required} />}
      {type === 'text' && (
        <InputText
          name={name}
          placeholder={placeholder}
          required={required}
          firstIcon={inputFirstIcon}
          lastIcon={inputLastIcon}
        />
      )}
      {type === 'email' && (
        <InputText
          name={name}
          type={type}
          placeholder={placeholder}
          required={required}
          firstIcon={inputFirstIcon}
          lastIcon={inputLastIcon}
        />
      )}
      {type === 'tel' && !!mask && (
        <InputMask
          name={name}
          type={type}
          mask={mask}
          placeholder={placeholder}
          required={required}
          firstIcon={inputFirstIcon}
          lastIcon={inputLastIcon}
        />
      )}

      {type !== 'tel' &&
        type !== 'text' &&
        type !== 'password' &&
        type !== 'email' && (
          <Input
            name={name}
            type={type}
            placeholder={placeholder}
            required={required}
          />
        )}
    </div>
    <div>
      <FormFieldError name={name} />
    </div>
  </div>
);
