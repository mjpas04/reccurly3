import { Link } from 'expo-router'
import React from 'react'
import { Text, View } from 'react-native'

const SignUp = () => {
	return (
		<View>
			<Text>SignUp</Text>

			<Link href='/(auth)/SignIn'>
				<Text>Already have an account? Sign In!</Text>
			</Link>
		</View>
	)
}

export default SignUp
