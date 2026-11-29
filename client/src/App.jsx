import AppLayout from './components/AppLayout/AppLayout'
import AppRoutes from './components/AppRoutes/AppRoutes'
import {BrowserRouter} from 'react-router-dom'
import { FoodCardsProvider } from './context/FoodCardsContext'
import { MacrosContextProvider } from './context/MacrosContext'
import { AuthContextProvider } from './context/AuthContext'
import { UserParametersContextProvider } from './context/UserParametersContext'

const App = () => {
  

  return (
    <BrowserRouter>
      <UserParametersContextProvider>
        <AuthContextProvider>
          <FoodCardsProvider>
            <MacrosContextProvider>
              <AppLayout>
              <AppRoutes />
              </AppLayout>
            </MacrosContextProvider>
          </FoodCardsProvider>
        </AuthContextProvider>
      </UserParametersContextProvider>
    </BrowserRouter>
  )
}

export default App