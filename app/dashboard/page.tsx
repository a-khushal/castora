'use client';

import { useSession } from '@/lib/auth-client';

export default function DashboardPage() {
  const { data, isPending } = useSession();

  return (
    <div>
      <h1>Dashboard</h1>
      {JSON.stringify(data)}
    </div>
  )
} 