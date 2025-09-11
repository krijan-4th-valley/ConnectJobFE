"use client";

import { useEffect } from "react";

// Import the client-side configuration
import "../../lib/amplify-client";

interface AmplifyProviderProps {
  children: React.ReactNode;
}

export default function AmplifyProvider({ children }: AmplifyProviderProps) {
  useEffect(() => {
    // The configuration is already done in the imported file
    console.log("AmplifyProvider: Amplify configured on client side");
  }, []);

  return <>{children}</>;
}
