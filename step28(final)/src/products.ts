export type Product = {
    id: number;
    title: string;
    price: number;
    imageurl: string;
    inStock: boolean;
    description: string;
};
export const products: Product[] = [
  { 
    id: 1, 
    title: '무선 헤드폰',
    price: 59000,
    imageurl: '/headphone.jpg',
    inStock: true,
    description: '가볍게 착용하는 무선 헤드폰입니다.'   
  },
  {
    id: 2, 
    title: '스마트워치',
    price: 39000,
    imageurl: '/watch.jpg',
    inStock: true,
    description: '최신 기술을 적용한 스마트워치입니다.'
  },
  { id: 3, 
    title: '기계식 키보드',
    price: 100000,
    imageurl: '/keyboard.jpg',
    inStock: false,
    description: '타이핑을 위한 기계식 키보드입니다.'  
  }
];