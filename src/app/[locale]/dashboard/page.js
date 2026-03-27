import Workouts from '@/components/layout/dashboard/workouts';

export default async function Page() {
  return (
    <div className="min-h-screen w-full bg-secondary text-primary">
      <div>
        <Workouts />
      </div>
    </div>
  );
}
