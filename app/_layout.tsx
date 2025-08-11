// 1. Импорты
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import React from 'react'
import { HomeScreen } from './pages/HomeScreen'
import { ProfileScreen } from './pages/ProfileScreen'
import { SavedScreen } from './pages/SavedScreen'
import { SearchScreen } from './pages/SearchScreen'

const Tabs = createBottomTabNavigator()

export default function Layout() {
	return (
		<Tabs.Navigator
			screenOptions={{
				headerShown: false,
			}}
		>
			<Tabs.Screen
				name='Home'
				component={HomeScreen}
				options={{ title: 'Home' }}
			/>
			<Tabs.Screen
				name='Search'
				component={SearchScreen}
				options={{ title: 'Search' }}
			/>
			<Tabs.Screen
				name='Saved'
				component={SavedScreen}
				options={{ title: 'Saved' }}
			/>
			<Tabs.Screen
				name='Profile'
				component={ProfileScreen}
				options={{ title: 'Profile' }}
			/>
		</Tabs.Navigator>
	)
}
