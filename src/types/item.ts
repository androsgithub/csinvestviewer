export type Item = {
  id: string;
  image: string;
  title: string;
  tags: Array<'Brilhante' | 'Holográfico' | 'Dourado' | 'Purpurinado' | 'Papel'>;

  quantity: number;
  buyPrice: number;

  volume: number;
  lowestPrice: number;
  medianPrice: number;

  link: string;
};
