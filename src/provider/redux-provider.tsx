// store/ReduxProvider.tsx
import React, { ReactNode } from "react";
import { Provider } from "react-redux";
import { store } from "@/store";

interface ReduxProviderProps {
  children: ReactNode;
}

export const ReduxProvider: React.FC<ReduxProviderProps> = ({ children }) => {
  // You can add additional context providers or setup here if needed later

  return <Provider store={store}>{children}</Provider>;
};
