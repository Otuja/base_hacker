"use client";
import { ReactNode } from "react";
import { getDefaultWallets, RainbowKitProvider } from "@rainbow-me/rainbowkit";
import { configureChains, createConfig, WagmiConfig } from "wagmi";
import { jsonRpcProvider } from "wagmi/providers/jsonRpc";
import { publicProvider } from "wagmi/providers/public";
import { baseSePolia } from "./utils/chains";

const { connectors } = getDefaultWallets({
  appName: "BaseBadge",
  projectId: process.env.NEXT_PUBLIC_WALLET_CONNECT_PROJECT_ID || "",
});

const { chains, publicClient } = configureChains(
  [baseSePolia],
  [
    jsonRpcProvider({
      rpc: (chain) => {
        if (chain.id === baseSePolia.id)
          return {
            http:
              process.env.NEXT_PUBLIC_BASE_RPC || "https://sepolia.base.org",
          };
        return { http: chain.rpcUrls.default.http[0] };
      },
    }),
    publicProvider(),
  ]
);

const wagmiConfig = createConfig({
  autoConnect: true,
  connectors,
  publicClient,
});

export default function Providers({ children }: { children: ReactNode }) {
  return (
    <WagmiConfig config={wagmiConfig}>
      <RainbowKitProvider chains={chains} modalSize="compact">
        {children}
      </RainbowKitProvider>
    </WagmiConfig>
  );
}
