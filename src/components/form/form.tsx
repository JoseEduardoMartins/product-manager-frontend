import { ReactNode } from 'react';
import { FieldValues, FormProvider, UseFormReturn } from 'react-hook-form';
import { IoIosWarning } from 'react-icons/io';

export type FormType<T extends FieldValues> = {
  methods: UseFormReturn<T>;
  handleSubmit: (data: T) => void | Promise<void>;
  children: ReactNode;
};

export const Form = <T extends FieldValues>({
  methods,
  handleSubmit,
  children
}: FormType<T>) => {
  const rootError = methods.formState.errors.root?.message;

  return (
    <FormProvider {...methods}>
      <form
        className="flex flex-col gap-y-6 my-2"
        onSubmit={methods.handleSubmit(handleSubmit)}
        noValidate
      >
        {rootError && (
          <div
            role="alert"
            className="flex flex-row items-center gap-2 rounded-lg bg-red-50 p-3 text-red-700"
          >
            <IoIosWarning />
            <span>{rootError}</span>
          </div>
        )}
        {children}
      </form>
    </FormProvider>
  );
};
