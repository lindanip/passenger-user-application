import React, { useState } from 'react'
import { Auth, Hub } from 'aws-amplify'

import { useAsyncStorage } from '../../hooks'
import { getUserProfile } from '../../utils/api'

export const AuthContext = React.createContext({})

function AuthProvider({ children }) {

  const { getUser, storeUser, removeUser } = useAsyncStorage()
  const [ user, setUser ] = useState(undefined)
  // todo send user to confirm screen
  const [ isUserConfirmed, setIsUserConfirmed ] = useState(true)

  const persistUser = async ({ attributes, token }) => {
    await storeUser({ attributes, token })
    setUser(attributes)
  }

  const checkIsUserLoggedIn = async () => {
    if (user)
      return
    else {
      Auth.currentAuthenticatedUser({
        bypassCache: false
      })
      .then(async user => {
        const userFromDb = await getUserProfile({ email: user.attributes.email })

        // todo come back here
        const { attributes } = getUser()

        if (attributes == null) {
          persistUser({
            attributes: userFromDb, 
            token: user.signInUserSession.accessToken.jwtToken
          })
        }
        setUser(attributes)
      })
      .catch((err) => {
        console.log('Error__checking-login-error::', err)

        if ( err == 'The user is not authenticated') {
          setIsUserConfirmed(false)
        }

        setUser(undefined)
      });
    }
  }

  const logout = async () => {
    try {
      await Auth.signOut()
      setUser(undefined)
      removeUser()

      return { status: "success", msg: "" }
    } catch (error) {
      console.log('error__signing-out: ', error)
      return { status: "error", msg: "" }
    }
  }

  const editProfile = async () => {
    console.log('this option is only for dodgy people')
  }

  React.useEffect(() => {
    checkIsUserLoggedIn()
  }, [])

  React.useEffect(() => {
    const listener = (event) => {
      if (event.payload.event === 'signIn' || event.payload.event === 'signOut') {
        checkIsUserLoggedIn()
      }
    }
    Hub.listen('auth', listener)
    return () => Hub.remove('auth', listener)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        persistUser,
        user,
        setUser, 
        isUserConfirmed, 
        checkIsUserLoggedIn,
        logout, 
        editProfile
      }}
    >
      { children }
    </AuthContext.Provider>
  )
}

export default AuthProvider