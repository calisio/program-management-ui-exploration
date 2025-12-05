import { SWRConfig } from 'swr'
import { swrConfig } from '@/lib/swr-config'
import { AppRouter } from '@/router'

function App() {
  return (
    <SWRConfig value={swrConfig}>
      <AppRouter />
    </SWRConfig>
  )
}

export default App