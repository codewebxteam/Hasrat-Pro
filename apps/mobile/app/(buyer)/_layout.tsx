import { View } from 'react-native';
import { Tabs } from 'expo-router';
import { Briefcase, Home, LayoutGrid, MessageSquare, User } from 'lucide-react-native';
import { COLORS } from '@/theme';

function TabIcon({
  focused,
  children,
}: {
  focused: boolean;
  children: React.ReactNode;
}) {
  return (
    <View
      style={{
        paddingHorizontal: 12,
        paddingVertical: 3,
        borderRadius: 12,
        backgroundColor: focused ? 'rgba(255, 255, 255, 0.22)' : 'transparent',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {children}
    </View>
  );
}

export default function BuyerLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.primary,
          borderTopWidth: 1.5,
          borderTopColor: COLORS.white,
          height: 60,
          paddingBottom: 6,
          paddingTop: 5,
        },
        tabBarActiveTintColor: COLORS.white,
        tabBarInactiveTintColor: 'rgba(255,255,255,0.75)',
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '800',
          marginTop: 1,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused}>
              <Home size={20} color={color} strokeWidth={focused ? 2.5 : 2} />
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{
          title: 'Categories',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused}>
              <LayoutGrid size={20} color={color} strokeWidth={focused ? 2.5 : 2} />
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'My Bookings',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused}>
              <Briefcase size={20} color={color} strokeWidth={focused ? 2.5 : 2} />
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: 'Chat',
          tabBarBadge: 2,
          tabBarBadgeStyle: {
            backgroundColor: COLORS.white,
            color: COLORS.primary,
            fontWeight: '900',
            fontSize: 10,
          },
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused}>
              <MessageSquare size={20} color={color} strokeWidth={focused ? 2.5 : 2} />
            </TabIcon>
          ),
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <TabIcon focused={focused}>
              <User size={20} color={color} strokeWidth={focused ? 2.5 : 2} />
            </TabIcon>
          ),
        }}
      />
    </Tabs>
  );
}
