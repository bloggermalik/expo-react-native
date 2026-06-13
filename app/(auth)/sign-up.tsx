import { Link } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

const SiginOut = () => {
  return (
    <View>
      <Text>SiginIn</Text>
      <Link href="/(auth)/sign-in">Sign In to Account</Link>
    </View>
  )
}

export default SiginOut