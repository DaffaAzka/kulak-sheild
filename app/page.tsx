"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAppState } from "@/src/lib/store";

export default function Home() {
  const { state } = useAppState();
  const router = useRouter();

  useEffect(() => {
    router.replace(state.signedIn ? "/overview" : "/login");
  }, [router, state.signedIn]);

  return null;
}
