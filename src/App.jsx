import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import AppLayout from './Layout/AppLayout'
import ErrorPage from './Components/ErrorPage'
import Home from './Pages/Home'
import VisionAndAbout from './Pages/VisionAndAbout'
import Products from './Pages/Products'
import Solutions from './Pages/Solutions'
import Research from './Pages/Research'
import Technology from './Pages/Technology'
import Roadmap from './Pages/Roadmap'
import Team from './Pages/Team'
import Careers from './Pages/Career'
import Insights from './Pages/Insights'
import PrivacyPolicy from './Pages/PrivacyPolicy'
import TermsAndConditions from './Pages/TermsAndConditions'
import Contact from './Pages/Contact'


const App = () => {
  const router= createBrowserRouter([
    {
    path: '/',
    element: <AppLayout/>,
    errorElement: <ErrorPage/>,
    children:[
      {
        path:'/home',
        element: <Home/>
      },
      {
        path:'/the-vision',
        element: <VisionAndAbout/>
      },
      {
        path:'/products',
        element: <Products/>
      },
      {
        path:'/solutions',
        element: <Solutions/>
      },
      {
        path:'/research-innovation',
        element: <Research/>
      },
      {
        path:'/technology',
        element: <Technology/>
      },
      {
        path:'/roadmap',
        element: <Roadmap/>
      },
      {
        path:'/our-team',
        element: <Team/>
      },
      {
        path:'/careers',
        element: <Careers/>
      },
      {
        path:'/insights',
        element: <Insights/>
      },
      {
        path:'/contact',
        element: <Contact/>
      },
      { 
        path:'/privacy-policy',
        element: <PrivacyPolicy/>
      },
      { 
        path:'/terms-and-conditions',
        element: <TermsAndConditions/>
      },
      
    ]
    }

  ])
  return (
    <div>
     <RouterProvider router={router}></RouterProvider>
    </div>
  )
}

export default App