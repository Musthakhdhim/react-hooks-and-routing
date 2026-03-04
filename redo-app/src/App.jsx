import React from 'react'
import UseMemo from './UseMemo'
import UseCallback from './UseCallback'
import UseContext from './UseContext'
import ChildContext from './Components/ChildContext'
import UseCustom from './UseCustom'
import Title, { TitleWithHoverAnim } from './Components/Title'
import Para, { ParaWithHoverAnim } from './Components/Para'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './Components/router/Home'
import About from './Components/router/About'
import BookList from './Components/router/BookList'
import Books from './Components/router/Books'
import NewBook from './Components/router/NewBook'
import BookLayout from './Components/router/BookLayout'
import NotFound from './Components/router/NotFound'
import ChildRoutes from './Components/router/ChildRoutes'
import Protected from './Components/router/Protected'
import UseRef from './UseRef'
import CheckError from './CheckError'
import ErrorBoundary from './ErrorBoundary'
import { Suspense } from 'react'

const LazyAbout = React.lazy(() => import("./Components/router/About"))

const App = () => {
  return (
    <>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={
          <Suspense fallback={<h1>Loading...</h1>}>
            <Protected>
              <LazyAbout />
            </Protected>
          </Suspense>
        } />
        <Route path='/*' element={<ChildRoutes />} />
        <Route path='*' element={<NotFound />} />

        <Route path='/check' element={
          <ErrorBoundary fallback={<NotFound />}>
            <CheckError />
          </ErrorBoundary>
        } />
      </Routes>

      {/* <nav>
        <ul className='container'>
          <Link to="/">
            <ul>Home</ul>
          </Link>
          <Link to="/about">
            <ul>About</ul>
          </Link>
          <Link to="/books">
            <ul>Books</ul>
          </Link>
        </ul>
      </nav> */}

      {/* <UseRef/> */}
      {/* <ErrorBoundary fallback={<NotFound />}>
            <CheckError />
          </ErrorBoundary> */}

    </>

    // <UseContext>

    // <div>
    // {/* <UseMemo/> */}
    // {/* <UseCallback /> */}
    // {/* <ChildContext/> */}
    // {/* <UseCustom/> */}
    // {/* <Title/>
    // <TitleWithHoverAnim value={"musthak"}/>
    // <Para/>
    // <ParaWithHoverAnim/>
    // </div> */}
    // </UseContext>
  )
}

export default App