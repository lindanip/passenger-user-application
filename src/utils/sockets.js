import { useContext, useEffect } from "react"
import { AuthContext } from "../context/AuthProvider"

const useSockets = () => {
  const { user } = useContext(AuthContext)

  const websocket = new WebSocket("wss://psv5ydb1vk.execute-api.us-west-2.amazonaws.com/development")

  websocket.onopen = () => {
    console.log('home_socket_connection_openeed')

    websocket.send(JSON.stringify({
      action: "storeUser",
      user: {
        email: user.email
      }
    }))
  }

  websocket.onerror = e => {
    console.log("error_home_socket\n", e.message)
  };

  return [websocket]
}

export default useSockets