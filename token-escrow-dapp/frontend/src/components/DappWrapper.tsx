"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  useRef,
} from "react";
import { initApp } from "@multiversx/sdk-dapp/out/methods/initApp/initApp";
import type { InitAppType } from "@multiversx/sdk-dapp/out/methods/initApp/initApp.types";
import { ProviderFactory } from "@multiversx/sdk-dapp/out/providers/ProviderFactory";
import { ProviderTypeEnum } from "@multiversx/sdk-dapp/out/providers/types/providerFactory.types";
import { DappProvider } from "@multiversx/sdk-dapp/out/providers/DappProvider/DappProvider";
import { EnvironmentsEnum } from "@multiversx/sdk-dapp/out/types/enums.types";
import { useGetAccount } from "@multiversx/sdk-dapp/out/react/account/useGetAccount";
import { useGetIsLoggedIn } from "@multiversx/sdk-dapp/out/react/account/useGetIsLoggedIn";

interface DappContextType {
  address: string | null;
  login: () => Promise<void>;
  loginWebWallet: () => Promise<void>;
  logout: () => void;
  isLoggedIn: boolean;
  provider: DappProvider | null;
}

const DappContext = createContext<DappContextType | undefined>(undefined);

const sdkDappConfig: InitAppType = {
  storage: {
    getStorageCallback: () => sessionStorage,
  },
  dAppConfig: {
    environment: EnvironmentsEnum.devnet,
  },
};

/**
 * Inner component that safely uses sdk-dapp React hooks
 * (only rendered after initApp() has completed)
 */
function DappInner({ children }: { children: React.ReactNode }) {
  const { address } = useGetAccount();
  const isLoggedIn = useGetIsLoggedIn();
  const providerRef = useRef<DappProvider | null>(null);

  const login = useCallback(async () => {
    try {
      const provider = await ProviderFactory.create({
        type: ProviderTypeEnum.extension,
      });
      await provider.login();
      providerRef.current = provider;
    } catch (err: any) {
      console.error("Extension login error:", err);
      const message = err?.message || String(err);

      // Provide helpful error depending on the situation
      if (
        message.includes("not installed") ||
        message.includes("not found") ||
        message.includes("Extension")
      ) {
        if (
          confirm(
            "MultiversX DeFi Wallet extension not found.\n\nMake sure:\n1. The extension is installed in Chrome\n2. It is enabled (not disabled)\n3. This page is served over HTTPS\n\nWould you like to download the extension?"
          )
        ) {
          window.open(
            "https://chrome.google.com/webstore/detail/multiversx-defi-wallet/dngmlblcodfobpdpecaadgfbcggfjfnm",
            "_blank"
          );
        }
      } else {
        alert(`Failed to connect: ${message}`);
      }
    }
  }, []);

  const loginWebWallet = useCallback(async () => {
    try {
      const provider = await ProviderFactory.create({
        type: ProviderTypeEnum.crossWindow,
      });
      await provider.login();
      providerRef.current = provider;
    } catch (err) {
      console.error("Web Wallet login error:", err);
      alert("Failed to connect with Web Wallet.");
    }
  }, []);

  const logout = useCallback(async () => {
    try {
      if (providerRef.current) {
        await providerRef.current.logout();
        providerRef.current = null;
      }
      await ProviderFactory.destroy();
    } catch (e) {
      console.warn("Logout error:", e);
    }
  }, []);

  return (
    <DappContext.Provider
      value={{
        address: address || null,
        login,
        loginWebWallet,
        logout,
        isLoggedIn,
        provider: providerRef.current,
      }}
    >
      {children}
    </DappContext.Provider>
  );
}

/**
 * DappWrapper: initializes sdk-dapp v5 before rendering children.
 * Extension + Ledger login require HTTPS — run `npm run dev` (uses --experimental-https).
 */
export function DappWrapper({ children }: { children: React.ReactNode }) {
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    initApp(sdkDappConfig)
      .then(() => {
        console.log("✅ sdk-dapp initialized successfully");
        setIsInitialized(true);
      })
      .catch((err) => {
        console.error("❌ Failed to initialize sdk-dapp:", err);
        setIsInitialized(true); // Still render app so user can see error
      });
  }, []);

  if (!isInitialized) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="w-10 h-10 border-[3px] border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-slate-400 text-sm font-medium">
            Initializing dApp...
          </p>
        </div>
      </div>
    );
  }

  return <DappInner>{children}</DappInner>;
}

export function useDapp() {
  const context = useContext(DappContext);
  if (!context) throw new Error("useDapp must be used within DappWrapper");
  return context;
}
