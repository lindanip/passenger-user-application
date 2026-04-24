import React, { useContext } from "react"
import { View, Text, Image, TouchableOpacity } from "react-native"
import { DrawerContentScrollView, DrawerItemList, DrawerItem  } from '@react-navigation/drawer'
import { useNavigation } from "@react-navigation/native"
import Entypo from '@expo/vector-icons/Entypo'
import FontAwesome from '@expo/vector-icons/FontAwesome'

import styles from './styles'
import { AuthContext } from "../../context/AuthProvider"
import { getPackageVersionNumber } from "../../utils/getVersionNumber"

const CustomDrawer = (props) => {
  const navigation = useNavigation()
  const { user, logout } = useContext(AuthContext)

  // todo get image from db
  const getImage = () => {
    return require('../../../assets/images/blank-profile-picture.png')
  }

  if (!user)
    return

  return (
    <DrawerContentScrollView
      contentContainerStyle={{ paddingTop: 0 }}
      style={styles.container}
      {...props}
    >
      {/* Navigation Header */}
      <View style={styles.nav_header__container}>
        <View style={styles.nav_user_info__container}>
          <Image
              source={getImage()}
              style={styles.nav__profile_image}
          />
          <View>
            <Text style={styles.nav__user_text}>{user.name} {user.family_name}</Text>
            <View style={styles.nav__rating_block}>
              <FontAwesome
                name="star"
                size={18}
                style={{ color: "rgb(0, 150, 0)", marginRight: 6 }}
              />
              <Text style={styles.small__white_text}>5.0</Text>
            </View>
          </View>
        </View>
        <TouchableOpacity
          style={styles.nav_header_button}
          onPress={() => navigation.navigate('Profile')}
        >
          <Text style={styles.small__white_text}>View profile</Text>
        </TouchableOpacity>
      </View>

      {/* Navigation links list */}
      <View style={styles.nav_list__container}>
        <DrawerItemList {...props} />
        <DrawerItem
          icon={({ focused, color, size }) => <Entypo name="log-out" size={21}/> }
          label="Logout"
          onPress={() => logout()}
        />
      </View>

      {/* drawer footer */}
      <View style={styles.nav__version_block}>
        <Text style={styles.nav__version_text}>{getPackageVersionNumber()}</Text>
      </View>
    </DrawerContentScrollView>
  );
};

export default CustomDrawer;

