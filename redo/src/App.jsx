import React from 'react'
import UseMemo from './UseMemo'
import UseRef from './UseRef'
import UseCallback from './UseCallback'
import UseContext from './UseContext'
import ValueObtain from './contextExample/ValueObtain'
import UseCustomHook from './UseCustomHook'
import Title, { TitleWithMouseAnim } from './Hoc/Title'
import Paragraph, { ParagraphWithMouseAnim } from './Hoc/Paragraph'

const App = () => {
  return (
    // <UseContext>
      <div>
        {/* <UseMemo/> */}
        {/* <UseRef/> */}
        {/* <UseCallback /> */}
        {/* <ValueObtain/> */}
        {/* <UseCustomHook/> */}
        <Title/>
        <TitleWithMouseAnim/>
        <Paragraph/>
        <ParagraphWithMouseAnim/>
      </div>
    // </UseContext>

  )
}

export default App