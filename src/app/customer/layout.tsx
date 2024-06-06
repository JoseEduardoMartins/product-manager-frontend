'use client';

import { Box } from '@/components/box';
import { Menu } from '@/components/menu';
import { useCustomer } from './useCustomer';
import { CustomerLayoutType } from './types';

const CustomerLayout = ({ children }: CustomerLayoutType) => {
  const { manuItems } = useCustomer();

  return (
    <main className="w-full min-h-screen bg-zinc-200 p-8">
      <section className="w-full flex flex-row gap-8">
        <Box className="basis-1/5">
          <Menu items={manuItems} />
        </Box>
        <Box className="basis-4/5">{children}</Box>
      </section>
    </main>
  );
};

export default CustomerLayout;
