import type { AppProps } from "next/app";
import { useEffect } from "react";
import { useRouter } from "next/router";
import { AuthProvider } from "@/contexts/AuthContext";
import { ttTravels } from "../../fonts/font";

import "@/styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  useEffect(() => {
    const handleRouteChangeStart = () => {
      // Cleanup any running animations when navigating away
      if (typeof window !== "undefined") {
        const gsap = (window as any).gsap;
        if (gsap) {
          gsap.killTweensOf("*");
        }
      }
    };

    router.events.on("routeChangeStart", handleRouteChangeStart);

    return () => {
      router.events.off("routeChangeStart", handleRouteChangeStart);
    };
  }, [router.events]);

  return (
    <AuthProvider>
      <div className={ttTravels.variable}>
        <Component {...pageProps} />
      </div>
    </AuthProvider>
  );
}
