import { Link } from 'expo-router'
import { Pressable, Text, View } from 'react-native'
import '../../global.css'; // Go up two levels: src -> app -> root

export default function App() {
	return (
		<View className='flex-1 items-center justify-center bg-gray-300'>
			<Text className='text-xl font-bold text-red-500'>
				Welcome to Nativewind!
			</Text>
			<Link href='/onboarding' asChild>
				<Pressable className=' mt-4 p-4 rounded bg-black'>
					<Text className='text-sm font-bold text-white'>Go to onboarding</Text>
				</Pressable>
			</Link>

			<Link href='/SignIn' asChild>
				<Pressable className=' mt-4 p-4 rounded bg-black'>
					<Text className='text-sm font-bold text-white'>Go to Sign In</Text>
				</Pressable>
			</Link>

			<Link href='/SignUp' asChild>
				<Pressable className=' mt-4 p-4 rounded bg-black'>
					<Text className='text-sm font-bold text-white'>Go to Sign Up</Text>
				</Pressable>
			</Link>

			<Link href='./subscriptions/spotify' asChild>
				<Pressable className=' mt-4 p-4 rounded bg-black'>
					<Text className='text-sm font-bold text-white'>
						Spotify Subscription
					</Text>
				</Pressable>
			</Link>

			<Link
				href={{
					pathname: './subscriptions/[id]',
					params: { id: 'claude' },
				}}
				asChild
			>
				<Pressable className=' mt-4 p-4 rounded bg-black'>
					<Text className='text-sm font-bold text-white'>
						Claude Max Subscription
					</Text>
				</Pressable>
			</Link>
		</View>
	)
}
