import { Link } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

const SignIn = () => {
	return (
		<View>
			<Text>sign-in</Text>

			<Link href='/(auth)/SignUp'>
				<Text>Don't have an account? Create one!</Text>
			</Link>
		</View>
	)
}

export default SignIn
