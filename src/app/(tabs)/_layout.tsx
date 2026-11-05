import { colors, components } from '@/constants/theme'
import clsx from 'clsx'
import { Tabs } from 'expo-router'
import React from 'react'
import {
	Image,
	ImageSourcePropType,
	View
} from 'react-native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { tabs } from '../../../constants/data'

const tabCircle = components.tabCircle

interface TabIconProps {
	focused: boolean
	icon: ImageSourcePropType
}
const TabLayout = () => {
	const insets = useSafeAreaInsets() //says how much space device elements take up
	const TabIcon = ({ focused, icon }: TabIconProps) => {
		return (
			<View className='tabs-icon'>
				<View className={clsx('tabs-pill', focused && 'tabs-active')}>
					<Image source={icon} className='tabs-glyph h-11 w-11' />
				</View>
			</View>
		)
	}

	return (
		<Tabs
			screenOptions={{
				headerShown: false,
				tabBarShowLabel: false,
				tabBarStyle: {
					position: 'absolute',
					bottom: Math.max(insets.bottom, tabCircle.horizontalInset),
					height: tabCircle.height,
					marginHorizontal: tabCircle.horizontalInset,
					borderRadius: tabCircle.radius,
					backgroundColor: colors.primary,
					borderTopWidth: 0,
					elevation: 0,
				},
				tabBarItemStyle: {
					paddingVertical: tabCircle.height / 2 - tabCircle.iconFrame / 1.6,
				},
				tabBarIconStyle: {
					width: tabCircle.iconFrame,
					height: tabCircle.iconFrame,
					alignItems: 'center',
					backgroundColor: colors.accent,
					borderRadius: tabCircle.radius,
				},
			}}
		>
			{tabs.map((tab) => (
				<Tabs.Screen
					key={tab.name}
					name={tab.name}
					options={{
						title: tab.title,
						tabBarIcon: ({ focused }) => (
							<TabIcon focused={focused} icon={tab.icon} />
						),
					}}
				/>
			))}
		</Tabs>
	)
}

export default TabLayout
