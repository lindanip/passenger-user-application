import React, { createContext } from 'react'


export const AppContext = createContext("")

function AppProvider({ children }) {
  return (
    <AppContext.Provider value={{ name: 'lindani'}}>
      { children }
    </AppContext.Provider>
  )
}

export default AppProvider