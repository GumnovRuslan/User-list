import { Header } from './components/sections/header'
// import { Footer } from './components/sections/footer'
import { UsersPage } from './pages/UsersPage'
import { UsersProvider } from './context/users/provider'
import cn from 'classnames'

function App() {
  return (
    <UsersProvider>
      <div className="flex flex-col h-screen">
        <Header/>
        <main className={cn('relative w-full h-full grow overflow-hidden bg-amber-50/70')}>
          <UsersPage/>
        </main>
        {/* <Footer/> */}
      </div>
    </UsersProvider>
  )
}

export default App
