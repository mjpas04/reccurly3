import React from 'react'
import { Text } from 'react-native'
import { cssInterop } from 'react-native-css-interop'
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context'

//const SafeAreaView = styled(RNSafeAreaView)
cssInterop(RNSafeAreaView, {
	className: 'style',
})

const onboarding = () => {
	return (
		<RNSafeAreaView className='p-5'>
			<Text>onboarding</Text>
		</RNSafeAreaView>
	)
}

export default onboarding
