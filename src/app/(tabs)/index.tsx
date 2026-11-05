import { Link } from 'expo-router'
//import { styled } from 'nativewind' -> removed in v4
import { Pressable, Text } from 'react-native'
import { cssInterop } from 'react-native-css-interop'
import { SafeAreaView as RNSafeAreaView } from 'react-native-safe-area-context'
import '../../../global.css'; // Go up two levels: src -> app -> root

//const SafeAreaView = styled(RNSafeAreaView)
cssInterop(RNSafeAreaView, {
	className: 'style',
})

export default function App() {
	return (
		<RNSafeAreaView className='flex-1 bg-background p-5'>
			{/* <Text className='text-7xl font-bold text-primary'>
				Welcome to Nativewind!
			</Text> */}
			<Text className='text-7xl font-sans-extrabold text-primary'>
				Welcome to Nativewind!
			</Text>
			<Link href='/onboarding' asChild>
				<Pressable className=' mt-4 p-4 rounded bg-black'>
					<Text className='text-sm font-sans-bold text-white'>
						Go to onboarding
					</Text>
				</Pressable>
			</Link>

			<Link href='/(auth)/SignIn' asChild>
				<Pressable className=' mt-4  p-4 rounded bg-black'>
					<Text className='text-sm font-sans-bold text-white'>
						Go to Sign In
					</Text>
				</Pressable>
			</Link>

			<Link href='/(auth)/SignUp' asChild>
				<Pressable className=' mt-4  p-4 rounded bg-black'>
					<Text className='text-sm font-sans-bold text-white'>
						Go to Sign Up
					</Text>
				</Pressable>
			</Link>
		</RNSafeAreaView>
	)
}
