//import { styled } from 'nativewind' -> removed in v4
import ListHeading from '@/components/ListHeading'
import SubscriptionCard from '@/components/SubscriptionCard'
import UpcomingSubscriptionCard from '@/components/UpcomingSubscriptionCard'
import {
	HOME_BALANCE,
	HOME_USER,
	UPCOMING_SUBSCRIPTIONS,
} from '@/constants/data'
import { icons } from '@/constants/icons'
import images from '@/constants/images'
import { FlatList, Image, Text, View } from 'react-native'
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
			<View className='home-header'>
				<View className='home-user'>
					<Image className='home-avatar' source={images.avatar} />
					<Text className='home-user-name'> {HOME_USER.name}</Text>
				</View>

				<Image source={icons.add} className='home-add-icon' />
			</View>

			<View className='home-balance-card'>
				<Text className='home-balance-label'>Balance</Text>

				<View className='home-balance-row'>
					<Text className='home-balance-amount'>
						{formatCurrency(HOME_BALANCE.amount)}
					</Text>
				</View>

				<Text className='home-balance-date'>
					{dayjs(HOME_BALANCE.nextRenewalDate).format('MM/DD')}
				</Text>
			</View>

			<View>
				<ListHeading title='Upcoming'></ListHeading>

				<FlatList
					data={UPCOMING_SUBSCRIPTIONS}
					renderItem={({ item }) => <UpcomingSubscriptionCard {...item} />}
					keyExtractor={(item) => item.id}
					horizontal
					showsHorizontalScrollIndicator={false}
					ListEmptyComponent={
						<Text className='home-empty-state'>No upcoming renewals yet.</Text>
					}
				/>
			</View>

			<View>
				<ListHeading title='Subscriptions'></ListHeading>
				<SubscriptionCard />
			</View>
		</RNSafeAreaView>
	)
}
