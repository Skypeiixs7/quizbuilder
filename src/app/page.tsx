"use client";
import ConvexSignIn from "@/components/auth/convex-sign-in";
import { Authenticated, Unauthenticated } from "convex/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function RedirectToQuiz() {
  const router = useRouter();

  useEffect(() => {
    router.push("/quiz");
  }, [router]);

  return null;
}

export default function HomePage() {
  return (
    <main>
      <section className="relative flex h-screen w-screen flex-col bg-white font-sans">
        <Authenticated>
          <RedirectToQuiz />
        </Authenticated>

        <Unauthenticated>
          <ConvexSignIn />
        </Unauthenticated>
      </section>
    </main>
  );
}
