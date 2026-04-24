import AsyncStorage from '@react-native-async-storage/async-storage'

const useAsyncStorage = () => {
  const getUser = async () => {
    try {
      const attributes =  await AsyncStorage.getItem('@attributes')

      if(attributes !== null)
        return { attributes: JSON.parse(attributes) }

      console.log('error_retieving_local_stored_user_pakkksinside\n')
      return null

    } catch(e) {
      console.log('error_retieving_local_stored_user\n', e)
      return null
    }
  }

  const storeUser = async ({ attributes, token }) => {
    const attr = ["@attributes", JSON.stringify(attributes) ]
    const tokn = ["@token", JSON.stringify(token) ]

    try {
      await AsyncStorage.multiSet([ attr, tokn ])
    } catch (e) {
      console.log('error_use-async-storage::', e)
    }
  }

  const removeUser = async () => {
    const keys = ["@attributes", "@token"]

    try {
      await AsyncStorage.multiRemove(keys)
    } catch (e) {
      console.log('error_use-async-storage::', e)
    }
  }

  return { getUser, storeUser, removeUser }
}

export default useAsyncStorage