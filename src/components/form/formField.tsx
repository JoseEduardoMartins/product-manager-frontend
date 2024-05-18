import { IconType } from 'react-icons';
import { FormFieldError } from './formFieldError';
import { InputMask, InputDate, InputPassword, InputText } from './input';
import { Label } from './label';

export type FormFieldType = {
  label: string;
  name: string;
  type: 'text' | 'tel' | 'date' | 'email' | 'password';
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
      {type === 'date' && <InputDate name={name} required={required} />}
      {type === 'password' && <InputPassword name={name} required={required} />}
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
      {type === 'tel' && (
        <InputMask
          name={name}
          type={type}
          mask="+## (##) #####-####"
          placeholder={placeholder}
          required={required}
          firstIcon={inputFirstIcon}
          lastIcon={inputLastIcon}
        />
      )}
      {!!mask && (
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
      {type === 'text' && !mask && (
        <InputText
          name={name}
          placeholder={placeholder}
          required={required}
          firstIcon={inputFirstIcon}
          lastIcon={inputLastIcon}
        />
      )}
    </div>
    <div>
      <FormFieldError name={name} />
    </div>
  </div>
);
