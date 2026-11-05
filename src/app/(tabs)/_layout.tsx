import { colors, components } from '@/constants/theme'
import clsx from 'clsx'
import { Tabs } from 'expo-router'
import React from 'react'
import { Image, ImageSourcePropType, View } from 'react-native'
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
		const isFocused = Boolean(focused)

		return (
			<View className='tabs-icon'>
				<View
					style={{
						width: tabCircle.iconFrame,
						height: tabCircle.iconFrame,
						borderRadius: tabCircle.radius,
						backgroundColor: isFocused ? colors.accent : 'transparent',
					}}
					className={clsx(
						'tabs-pill items-center justify-center',
						isFocused && 'tabs-active',
					)}
				>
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
					marginVertical: tabCircle.verticalInset,
					borderRadius: tabCircle.radius,
					backgroundColor: colors.primary,
					borderTopWidth: 0,
					elevation: 0,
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
