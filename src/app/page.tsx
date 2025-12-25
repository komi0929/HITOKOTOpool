import MarineSnow from '@/components/MarineSnow';
import PhysicsWorld from '@/components/PhysicsWorld';
import ProfileHeader from '@/components/ProfileHeader';

export default function Home() {
  return (
    <main className="relative w-full h-full">
      <MarineSnow />
      <ProfileHeader />
      <PhysicsWorld />
    </main>
  );
}
