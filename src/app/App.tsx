import './App.css'
import { Decks } from '../features/decks/Decks.tsx'
import { GlobalError } from './GlobalError/GlobalError.tsx'
import { LinearLoader } from '../common/components/Loader/LinearLoader.tsx'
import { useAppSelector } from './store.ts'
import { selectStatus } from './app-selectors.ts'

export const App = () => {
  const status = useAppSelector(selectStatus)
  return (
    <div>
      <Decks />
      <GlobalError />
      {status === 'loading' && <LinearLoader />}
      <footer>jehruoiwahsofidhsdoipgfopadsgiodshagoihsdfkgksdjg</footer>
    </div>
  )
}
