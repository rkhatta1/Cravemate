"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LeaderboardPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace("/");
  }, [router]);

  return (
    <div className="flex h-screen items-center justify-center bg-white">
      <p className="text-gray-500">Redirecting...</p>
    </div>
  );
}
