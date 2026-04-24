import axios from "axios"

const getUserProfile = async ({ email }) => {
  console.log("email when getting user profile::\n", email)
  try {
    const { data } =  await axios
      .get(`https://pg8j4kx2vc.execute-api.us-east-2.amazonaws.com/development/user?email=${email}`)

    return data
  } catch (error) {
    return { error }
  }
}

const updateUser = async ({ originText }) => {
  let email = "Shabangulindani516@gmail.com"
  // todo come back here
  try {
    const data =  await axios
      .put(`https://pg8j4kx2vc.execute-api.us-east-2.amazonaws.com/development/user-update-location`, {
        email: email,
        msg: "a testing message from local",
        originText
      })

    // console.log("data after location update\n", data)
    return data
  } catch (error) {
    return { error }
  }
}

const getAllTrips = async () => {
  const options = {
    // headers: {},
    params: {
      // category: 'all',
      // count: '1'
    }
  }

  let email = "lindanip540@gmail.com"

  try {
    const { data } =  await axios
      .get(`https://pg8j4kx2vc.execute-api.us-east-2.amazonaws.com/development/user-trips?email=${email}`, options)

    return data
  } catch (error) {
    return { error }
  }
}

const getAvailableVehicles = async () => {
  const options = {
    // headers: {},
    params: {
      // category: 'all',
      // count: '1'
    }
  }

  try {
    const { data } =  await axios
      .get(`https://pg8j4kx2vc.execute-api.us-east-2.amazonaws.com/development/available-vehicles`, options)

    console.log("data get all vehicles", data);
    return data
  } catch (error) {
    console.log("Error get all vehicles", error);
    return { error }
  }
}

const getTripPrice = ({  selectVehicle,  tripDuration, tripDistance }) => {
  const options = {}

  try {
    const data = axios.get('https://pg8j4kx2vc.execute-api.us-east-2.amazonaws.com/development/get-trip-price', {
      params: {
        selectVehicle,
        tripDuration,
        tripDistance
      }
    })
    return  data
  } catch (error) {
    return { error }
  }
}

export {
  getAllTrips,
  getUserProfile,
  updateUser,
  getAvailableVehicles,
  getTripPrice
}