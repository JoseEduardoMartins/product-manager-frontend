import { ReactNode } from 'react';

/** Moldura das telas de conta (login, cadastro, senha). */
export const AuthCard = ({
  title,
  children
}: {
  title: string;
  children: ReactNode;
}) => (
  <main className="w-full min-h-screen bg-zinc-200 py-4 px-4">
    <div className="w-full max-w-xl m-auto flex flex-col items-center gap-y-6 mt-2">
      <a className="text-2xl font-bold" href="/#">
        Martins
      </a>
      <div className="w-full bg-white pt-8 pb-10 px-6 md:px-10 shadow-md rounded-lg">
        <div className="flex flex-col gap-y-4 text-[#212B36]">
          <h4 className="break-inside-avoid font-body text-xl font-bold ">
            {title}
          </h4>
          {children}
        </div>
      </div>
    </div>
  </main>
);
