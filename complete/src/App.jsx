import React from 'react'
import ContextParent from './ContextParent'
import ContextChild from './ContextChild'
import UseCallback from './UseCallback'
import UseMemo from './UseMemo'
import UseCustom from './UseCustom'
import Title from './Title'
import TitleWithHoverAnim from './Title'
import ErrorThrow from './ErrorThrow'
import ErrorBoundary from './ErrorBoundary'
import CallLazyLoad from './CallLazyLoad'
import Parent from './Parent'
import ReactMemo from './ReactMemo'
import ReactMemoParent from './ReactMemoParent'
import ForwardRefParent from './ForwardRefParent'
import UseImperativeParent from './UseImperativeParent'
import UseLayout from './UseLayout'
import UseReducer from './UseReducer'
import UseReducerSecond from './UseReducerSecond'
import UseBouncer from './UseBouncer'

const App = () => {
  return (
    <div>
      {/* <ContextParent>
        <ContextChild/>
      </ContextParent> */}
      {/* <UseCallback/> */}
      {/* <UseMemo/> */}
      {/* <UseCustom/> */}
      {/* <Title/>
      <TitleWithHoverAnim value="musthak"/> */}
      {/* <ErrorBoundary>
        <ErrorThrow/>
      </ErrorBoundary> */}
      {/* <CallLazyLoad/> */}
      {/* <Parent/> */}
      {/* <ReactMemoParent/> */}
      {/* <ForwardRefParent/> */}
      {/* <UseImperativeParent/> */}
      {/* <UseLayout/> */}
      {/* <UseReducer/> */}
      {/* <UseReducerSecond/> */}
      <UseBouncer/>
    </div>
  )
}

export default App