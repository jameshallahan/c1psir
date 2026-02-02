import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { RootStackParamList, MainTabParamList } from '../types';
import { colors, typography, spacing, layout } from '../theme';
import {
  HomeScreen,
  PropertyStoryScreen,
  PrivateScreen,
  LocalScreen,
  ProfileScreen,
  MoreScreen,
  RegistrationScreen,
  ConciergeFlowScreen,
  ContentDetailScreen,
  SavedPropertiesScreen,
  SettingsScreen,
  NotificationsScreen,
} from '../screens';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

// Tab bar icons
const TabIcon = ({
  name,
  focused,
}: {
  name: keyof MainTabParamList;
  focused: boolean;
}) => {
  const icons: Record<keyof MainTabParamList, { active: string; inactive: string }> = {
    Home: { active: '🏠', inactive: '🏡' },
    Private: { active: '🔐', inactive: '🔒' },
    Local: { active: '📍', inactive: '📌' },
    Profile: { active: '👤', inactive: '👤' },
    More: { active: '⋯', inactive: '⋯' },
  };

  const icon = icons[name];

  return (
    <View style={styles.tabIconContainer}>
      <Text style={[styles.tabIcon, focused && styles.tabIconFocused]}>
        {focused ? icon.active : icon.inactive}
      </Text>
    </View>
  );
};

// Main Tab Navigator
function MainTabNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: [
          styles.tabBar,
          { height: layout.tabBarHeight + insets.bottom },
        ],
        tabBarActiveTintColor: colors.primary.navy,
        tabBarInactiveTintColor: colors.gray[400],
        tabBarLabelStyle: styles.tabBarLabel,
        tabBarItemStyle: styles.tabBarItem,
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon name="Home" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Private"
        component={PrivateScreen}
        options={{
          tabBarLabel: 'Private',
          tabBarIcon: ({ focused }) => <TabIcon name="Private" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Local"
        component={LocalScreen}
        options={{
          tabBarLabel: 'Local',
          tabBarIcon: ({ focused }) => <TabIcon name="Local" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ focused }) => <TabIcon name="Profile" focused={focused} />,
        }}
      />
      <Tab.Screen
        name="More"
        component={MoreScreen}
        options={{
          tabBarLabel: 'More',
          tabBarIcon: ({ focused }) => <TabIcon name="More" focused={focused} />,
        }}
      />
    </Tab.Navigator>
  );
}

// Root Stack Navigator
export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: colors.primary.warmWhite },
          animation: 'slide_from_right',
        }}
      >
        <Stack.Screen name="Main" component={MainTabNavigator} />
        <Stack.Screen
          name="PropertyStory"
          component={PropertyStoryScreen}
          options={{
            animation: 'fade_from_bottom',
            gestureEnabled: true,
          }}
        />
        <Stack.Screen
          name="Registration"
          component={RegistrationScreen}
          options={{
            animation: 'slide_from_bottom',
            gestureEnabled: true,
            gestureDirection: 'vertical',
          }}
        />
        <Stack.Screen
          name="ConciergeFlow"
          component={ConciergeFlowScreen}
          options={{
            animation: 'slide_from_bottom',
            gestureEnabled: true,
            gestureDirection: 'vertical',
          }}
        />
        <Stack.Screen
          name="ContentDetail"
          component={ContentDetailScreen}
          options={{
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="SavedProperties"
          component={SavedPropertiesScreen}
          options={{
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
          options={{
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="Notifications"
          component={NotificationsScreen}
          options={{
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="AgentProfile"
          component={ContentDetailScreen} // Placeholder - reuse content detail for now
          options={{
            animation: 'slide_from_right',
          }}
        />
        <Stack.Screen
          name="Search"
          component={HomeScreen} // Placeholder
          options={{
            animation: 'fade',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: colors.primary.warmWhite,
    borderTopWidth: 1,
    borderTopColor: colors.gray[200],
    paddingTop: spacing.tight,
  },
  tabBarLabel: {
    fontSize: typography.fontSize.small,
    fontWeight: typography.fontWeight.medium,
    marginBottom: spacing.micro,
  },
  tabBarItem: {
    paddingTop: spacing.micro,
  },
  tabIconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 28,
    height: 28,
  },
  tabIcon: {
    fontSize: 22,
    opacity: 0.6,
  },
  tabIconFocused: {
    opacity: 1,
  },
});
