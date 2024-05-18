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
    routeConfiguration.forEach((route) => {
      if (route.path === pathname) {
        setHeaderIsVisible(route.headerIsVisible);
        setfooterIsVisible(route.footerIsVisible);
      }
    });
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
