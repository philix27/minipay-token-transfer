
import { connectorsForWallets } from '@rainbow-me/rainbowkit'
import { injectedWallet } from '@rainbow-me/rainbowkit/wallets'

import { PropsWithChildren } from 'react'
import { http } from 'viem'
import { celo, celoAlfajores } from 'viem/chains'
import { WagmiProvider, createConfig,  } from 'wagmi'
import { base } from 'wagmi/chains'


const connectors = connectorsForWallets(
  [
    {
      groupName: 'Recommended',
      wallets: [injectedWallet],
    },
  ],
  {
    appName: 'Mobarter',
    appDescription: 'One stop payment solution for Africans',
    appUrl: 'https://app.mobarter.com',
    appIcon: 'https://app.mobarter.com/logo.png',
    projectId: process.env.WC_PROJECT_ID ?? '044601f65212332475a09bc14ceb3c34',
  }
)

export function MinipayProvider({ children }: PropsWithChildren) {
  // const win = window as any

  const config = createConfig({
    connectors: [...connectors],
    chains: [celo, celoAlfajores, base],
    transports: {
      [celo.id]: http(),
      [celoAlfajores.id]: http(),
      [base.id]: http(),
      // [celo.id]: custom(win.ethereum),
      // [celoAlfajores.id]: custom(win.ethereum),
    },
  })

  return <WagmiProvider config={config}>{children}</WagmiProvider>
}
