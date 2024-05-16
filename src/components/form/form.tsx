import { ReactNode } from 'react';
import { FormProvider, UseFormReturn } from 'react-hook-form';

type FormType = {
  methods: UseFormReturn<any>;
  handleSubmit: (data: any) => void;
  children: ReactNode;
};

const Form = ({ methods, handleSubmit, children }: FormType) => {
  return (
    <FormProvider {...methods}>
      <form
        className="flex flex-col gap-y-6 my-2"
        onSubmit={methods.handleSubmit(handleSubmit)}
      >
        {children}
      </form>
    </FormProvider>
  );
};

export default Form;
