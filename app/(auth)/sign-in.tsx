import { Link } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

const SiginIn = () => {
  return (
    <View>
      <Text>SiginIn</Text>
      <Link href="/(auth)/sign-up">Create an Account</Link>
    </View>
  )
}

export default SiginIn