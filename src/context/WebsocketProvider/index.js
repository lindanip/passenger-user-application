import React, { createContext, useContext, useEffect, useRef, useState } from 'react'
import { AuthContext } from "../AuthProvider"

export const WebsocketContext = createContext({})

const WebSocketProvider = ({ children }) => {
  const socketRef = useRef(null)
  const [isConnected, setIsConnected] = useState(false)

  const { user } = useContext(AuthContext)

  const reconnect = () => {
    if (!socketRef.current || socketRef.current.readyState === WebSocket.CLOSED) {
      connectWebSocket()
    }
  }

  const connectWebSocket = () => {
    socketRef.current = new WebSocket("wss://z3ocnbxcn7.execute-api.us-east-2.amazonaws.com/development")

    socketRef.current.onopen = () => {
      try {
        console.log('WebSocket connection established')
        setIsConnected(true)

        socketRef.current.send(JSON.stringify({
          action: "store-user",
          user: {
            email: user.email
          }
        }))
      } catch (error) {
        console.log('Error_connectWebSocket\n', error)
      }
    }

    socketRef.current.onclose = () => {
      console.log('WebSocket connection closed')
      setIsConnected(false)
      reconnect()
    }

    socketRef.current.onmessage = (event) => {
      console.log('Received message in context:', event.data)
      // todo
      console.log("on priovider page request trip")

    }

    socketRef.current.onerror = (error) => {
      console.error('WebSocket error:', error)
      socketRef.current.close()
    }
  }

  useEffect(() => {
    if (!user)
      return 

    connectWebSocket()

    return () => {
      if (socketRef.current) {
        socketRef.current.close()
      }
    }
  }, [])

  return (
    <WebsocketContext.Provider
      value={{ websocket: socketRef.current, isConnected }}
    >
      { children }
    </WebsocketContext.Provider>
  )
}

export default WebSocketProvider