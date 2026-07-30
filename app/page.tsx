import { loadFramework } from '@/lib/framework';
import RoleSelector from '@/components/RoleSelector';

export default async function Home() {
  const framework = await loadFramework();

  return <RoleSelector framework={framework} />;
}
