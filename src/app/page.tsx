import { getProducts } from '@/app/actions';
import { StakblitzConnector } from '@/components/stakblitz-connector';

export const revalidate = 0;

export default async function Home() {
  const products = await getProducts();
  return <StakblitzConnector initialProducts={products} />;
}
