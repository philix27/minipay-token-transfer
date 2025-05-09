import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import type { AppProps } from 'next/app'
import { PropsWithChildren } from 'react'
import { Root } from 'src/Root'
import { ErrorBoundary } from 'src/components/Errors'
import { useIsSsr } from 'src/lib/utils/ssr'

import 'src/styles/globals.css'

// requires a loader
// import { logger } from '../lib/utils'

function SafeHydrate({ children }: PropsWithChildren<any>) {
  // Disable app SSR for now as it's not needed and
  // complicates redux and wagmi integration
  const isSsr = useIsSsr()
  if (isSsr) {
    return <div></div>
  } else {
    return children
  }
}

const queryClient = new QueryClient()

export default function App({ Component, pageProps }: AppProps) {

  return (
    <ErrorBoundary>
      <SafeHydrate>
        <QueryClientProvider client={queryClient}>
              <Root>
                <Component {...pageProps} />
              </Root>
        </QueryClientProvider>
      </SafeHydrate>
    </ErrorBoundary>
  )
}
