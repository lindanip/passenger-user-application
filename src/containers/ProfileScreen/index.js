import React, { useContext } from 'react'
import { View, Text, TouchableOpacity, Image, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import Icon from '@expo/vector-icons/FontAwesome'
import Entypo from '@expo/vector-icons/Entypo'


import styles from './styles'
import { Header } from '../../components'
import { AuthContext } from '../../context/AuthProvider'

const ProfileScreen = ({ navigation }) => {

  const { user, logout } = useContext(AuthContext)

  const getImage = () => {
    return require('../../../assets/images/blank-profile-picture.png')
  }

  return (
    <SafeAreaView style={styles.screen}>
      <Header />
      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >
        {/* Header container */}
        <View style={styles.header_container}>
          <View>
            <Text style={styles.header__username_text}>
              {user.name} {user.family_name}
            </Text>
            <Text style={styles.small__black_text}>
              {user.email}
            </Text>
            <Text style={styles.small__black_text}>
              {user.phone_number}
            </Text>
            <View style={styles.rating_container}>
              <Icon
                name="star"
                size={15}
                style={styles.ratingIcon}
              />
              <Text style={styles.rating_text}>{user.rating} rating</Text>
            </View>
          </View>
          <Image 
            source={getImage()}
            style={styles.image}
          />
        </View>

        {/* Buttons container section 1 "profile" */}
        <View style={styles.profile__buttons_container}>
          <Text style={styles.small__black_text}>Profile</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('EditUserNameScreen')}
            style={styles.profile_button}
          >
            <Icon
              name="gear"
              size={15}
              style={styles.profile_button__icon}
            />
            <Text style={styles.small__black_text}>Edit username</Text>
            <Icon
              name="arrow-right"
              size={15}
              style={styles.profile_button__icon}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('EditPhoneNumberScreen')}
            style={styles.profile_button}
          >
            <Icon
              name="gear"
              size={15}
              style={styles.profile_button__icon}
            />
            <Text style={styles.small__black_text}>Edit phone number</Text>
            <Icon
              name="arrow-right"
              size={15}
              style={styles.profile_button__icon}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('EditEmailScreen')}
            style={styles.profile_button}
          >
            <Icon
              name="gear"
              size={15}
              style={styles.profile_button__icon}
            />
            <Text style={styles.small__black_text}>Edit email</Text>
            <Icon
              name="arrow-right"
              size={15}
              style={styles.profile_button__icon}
            />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigation.navigate('ChangePasswordScreen')}
            style={styles.profile_button}
            disabled
          >
            <Icon
              name="gear"
              size={15}
              style={styles.profile_button__icon}
            />
            <Text style={styles.small__black_text}>Edit password</Text>
            <Icon
              name="arrow-right"
              size={15}
              style={styles.profile_button__icon}
            />
          </TouchableOpacity>

          {/* Buttons container section 2 "saved locations" */}
          <Text style={styles.small__black_text}>Saved locations</Text>
          
          <TouchableOpacity
            onPress={() => navigation.navigate('EditAddressScreen')}
            style={styles.profile_button}
          >
            <Icon
              name="home"
              size={15}
              style={styles.profile_button__icon}
            />
            <Text style={styles.small__black_text}>Home address</Text>
            <Icon
              name="arrow-right"
              size={15}
              style={styles.profile_button__icon}
            />
          </TouchableOpacity>

          {/* Buttons container section 3 "More" */}
          <Text style={styles.small__black_text}>More</Text>
          <TouchableOpacity
            onPress={() => navigation.navigate('PaymentScreen')}
            style={styles.profile_button}
          >
            <Icon
              name="gear"
              size={15}
              style={styles.profile_button__icon}
            />
            <Text style={styles.small__black_text}>Payment</Text>
            <Icon
              name="arrow-right"
              size={15}
              style={styles.profile_button__icon}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => navigation.navigate('ConfirmDeleteAccountScreen')}
            style={styles.profile_button}
          >
            <Icon
              name="gear"
              size={15}
              style={styles.profile_button__icon}
            />
            <Text style={styles.small__black_text}>Delete account</Text>
            <Icon
              name="arrow-right"
              size={15}
              style={styles.profile_button__icon}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={logout}
            style={styles.profile_button}
          >
            <Entypo
              name="log-out"
              size={15}
              style={styles.profile_button__icon}
            />
            <Text style={styles.logoutprofile_buttonText}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>  
  )
}

export default ProfileScreen