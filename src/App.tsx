import { SWRConfig } from 'swr'
import { swrConfig } from '@/lib/swr-config'
import { AppRouter } from '@/router'
import { UserRoleProvider } from '@/contexts/UserRoleContext'

function App() {
  return (
    <UserRoleProvider>
      <SWRConfig value={swrConfig}>
        <AppRouter />
      </SWRConfig>
    </UserRoleProvider>
  )
}

export default App
