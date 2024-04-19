'use client';

import { FC, useState } from 'react';
import { ProductType } from './product-type';
import { IoIosArrowBack } from 'react-icons/io';
import { IoIosArrowForward } from 'react-icons/io';

interface ProductItemProps {
  product: ProductType;
}

const ProductItem: FC<ProductItemProps> = ({ product }) => {
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setTimeout(() => setHover(true), 300)}
      onMouseLeave={() => setTimeout(() => setHover(false), 300)}
      className="w-full sm:w-1/2 lg:w-1/4 py-5 px-7 border border-transparent hover:border hover:border-inherit"
    >
      <div className="relative w-fullbg-gray-200 cursor-pointer">
        <img
          src="https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa/global/586688/01/mod01/fnd/BRA/w/1000/h/1000/fmt/png"
          alt="img"
        />
        {hover && (
          <button className="absolute top-1/2 left-0 bg-white m-1 p-2 rounded-full">
            <IoIosArrowBack className="size-6" />
          </button>
        )}
        {hover && (
          <button className="absolute top-1/2 right-0 bg-white m-1 p-2 rounded-full">
            <IoIosArrowForward className="size-6" />
          </button>
        )}
      </div>
      <div className="flex flex-col items-center pt-3">
        <div className="w-full flex flex-row justify-center">
          <div className="p-1 cursor-pointer border border-transparent hover:border hover:border-inherit">
            <img
              className="w-11"
              src="https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa/global/586688/01/mod01/fnd/BRA/w/1000/h/1000/fmt/png"
              alt="img"
            />
          </div>
          <div className="p-1 cursor-pointer border border-transparent hover:border hover:border-inherit">
            <img
              className="w-11"
              src="https://images.puma.com/image/upload/f_auto,q_auto,b_rgb:fafafa/global/586688/01/mod01/fnd/BRA/w/1000/h/1000/fmt/png"
              alt="img"
            />
          </div>
        </div>
        <div className="cursor-pointer">{product.name}</div>
        <div className="font-bold cursor-pointer">R$2.00</div>
      </div>
    </div>
  );
};

export default ProductItem;
