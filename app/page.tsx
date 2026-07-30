import { loadFramework } from '@/lib/framework';
import HomeClient from '@/components/HomeClient';

export default async function Home() {
  const framework = await loadFramework();

  return <HomeClient framework={framework} />;
}
