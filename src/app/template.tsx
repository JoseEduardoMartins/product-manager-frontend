'use client';

import Footer from '@/components/footer';
import { Header } from '@/components/header';
import { routeConfiguration } from '@/config/route';
import { usePathname } from 'next/navigation';
import { ReactNode, useLayoutEffect, useState } from 'react';

type TemplateType = {
  children: ReactNode;
};

const Template = ({ children }: TemplateType) => {
  const pathname = usePathname();

  const [headerIsVisible, setHeaderIsVisible] = useState<boolean>(false);
  const [footerIsVisible, setfooterIsVisible] = useState<boolean>(false);

  useLayoutEffect(() => {
    // Rota mais específica que casa com o caminho (/products/1 herda /products).
    const route = routeConfiguration
      .filter(
        ({ path }) =>
          path === pathname || (path !== '/' && pathname.startsWith(path + '/'))
      )
      .sort((a, b) => b.path.length - a.path.length)[0];

    setHeaderIsVisible(route?.headerIsVisible ?? false);
    setfooterIsVisible(route?.footerIsVisible ?? false);
  }, [pathname]);

  return (
    <>
      {headerIsVisible && <Header />}
      {children}
      {footerIsVisible && <Footer />}
    </>
  );
};

export default Template;
