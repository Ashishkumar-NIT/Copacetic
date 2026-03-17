import Challange from './components/layouts/Challange'
import Welcome from './components/layouts/Welcome'
import Dashboard from './components/layouts/Dashboard'
import Layout from './components/layouts/Layout'
import ProgressBar from './components/ProgressBar'
// import Portal from './components/Portal'
export default function App() {

  const currentPage = 2; //0 = welcome page, 1 = dashboard, 2 = challange

  const pages = {
    0: <Welcome/>,
    1: <Challange/>,
    2: <Dashboard/>
  }

 return (
    <Layout>
      {pages[currentPage]}
    </Layout>
  
  )
} 


