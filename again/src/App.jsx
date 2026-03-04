import React from 'react'
import Context from './Context'
import ContextChild from './ContextChild'
import UseCallback from './UseCallback'
import UseMemo from './UseMemo'
import ReactMemo from './ReactMemo'
import MyHook from './MyHook'
import TitleWithHoverAnim from './Title'
// import ErrorBoundary, { ErrorThrower } from './ErrorBoundary'
import Lazy from './Lazy'
import Parent from './Parent'
import ForwardRef from './ForwardRef'
import UseImperative from './UseImperativeParent'
import UseLayout from './UseLayout'
import { Link, Route, Routes } from 'react-router-dom'
import Home from './Route/Home'
import About from './Route/About'
import BookListing from './Route/BookListing'
import Book from './Route/Book'
import BookLayout from './Route/BookLayout'
import ErrorThrower from './Route/ErrorThrower'
import Debounce from './Debounce'
import Throttle from './Throttle'
import Protected from './Protected'
import CounterEx from './CounterEx'
import CounterChiild from './CounterChiild'
import Parent1 from '../../complete/src/Parent1'
import UseCustom from '../../complete/src/UseCustom'

export const App = () => {
  return (
    <div>

      <CounterEx>
        <CounterChiild/>
      </CounterEx>
      {/* <Parent1/> */}
      {/* <UseCustom/> */}
      {/* <Context>
        <ContextChild/>
      </Context> */}
      {/* <UseCallback/> */}
      {/* <UseMemo/> */}
      {/* <ReactMemo/> */}
      {/* <MyHook/> */}
      {/* <TitleWithHoverAnim name={"musthaj"}/> */}
      {/* <ErrorBoundary>
        <ErrorThrower/>
      </ErrorBoundary> */}
      {/* <Lazy/> */}
      {/* <Parent/> */}
      {/* <ForwardRef/> */}
      {/* <UseImperative/> */}
      {/* <UseLayout/> */}

        {/* <Debounce/> */}
        {/* <Protected>
          <Debounce/>
        </Protected> */}
      {/* <nav>
        <ul>
          <Link to={"/"}>
            <li>Home</li>
          </Link>
          <Link to={"/about"}>
            <li>About</li>
          </Link>
          <Link to={"/books"}>
            <li>Books</li>
          </Link>
        </ul>
      </nav> */}

      {/* <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/books' element={<BookLayout/>}>
          <Route index element={<BookListing />} />
          <Route path=':id' element={<Book />} />
          <Route path='error' element={<ErrorThrower/>} errorElement={<Error/>}/>
        </Route>
      </Routes> */}
    </div>
  )
}

export default App