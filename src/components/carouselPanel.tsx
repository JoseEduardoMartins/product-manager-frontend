export type CarouserPanelType = {
  title: string;
  products?: Array<{
    title: string;
    price: number;
    photo: string;
  }>;
};

export const CarouserPanel = ({ title }: CarouserPanelType) => {
  return (
    <section className="w-full px-12 bg-white flex flex-col items-center">
      <h1 className="my-6 text-2xl font-bold">{title}</h1>
      <div></div>
    </section>
  );
};
