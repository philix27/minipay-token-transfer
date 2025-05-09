import { type PropsWithChildren } from 'react'
import { Toaster } from 'sonner'
import { ErrorBoundary } from 'src/components/ErrorBoundary'
import { ErrorPage } from 'src/components/ErrorPage'

import { Spinner } from '../components/Spinner'
import { useDidMount } from '../hooks/useDidMount'

import { MinipayProvider } from './Minipay'


export function Root(props: PropsWithChildren) {
  // Unfortunately, Telegram Mini Apps does not allow us to use all features of the Server Side
  // Rendering. That's why we are showing loader on the server side.
  const didMount = useDidMount()
  if (!didMount) return <Spinner />

  // return (
  //   <ErrorBoundary fallback={ErrorPage}>
  //     <TgProvider {...props} />
  //   </ErrorBoundary>
  // )


    return (
      <ErrorBoundary fallback={ErrorPage}>
        <MinipayProvider {...props} />
        <Toaster richColors position="bottom-center" expand={false} closeButton duration={2000} />
      </ErrorBoundary>
    )
}
