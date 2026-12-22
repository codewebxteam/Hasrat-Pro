import { View } from 'react-native';
import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Calendar, Home, Package, User } from 'lucide-react-native';
import { COLORS } from '@/theme';

function TabIconWithUnderline({
  focused,
  children,
}: {
  focused: boolean;
  children: React.ReactNode;
}) {
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
      {focused ? (
        <View
          style={{
            position: 'absolute',
            top: -8,
            width: 28,
            height: 3,
            borderRadius: 2,
            backgroundColor: COLORS.primary,
          }}
        />
      ) : null}
      {children}
    </View>
  );
}

export default function BuyerLayout() {
  const insets = useSafeAreaInsets();
  const bottomPad = Math.max(insets.bottom, 12);

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: COLORS.white,
          borderTopWidth: 1,
          borderTopColor: COLORS.border,
          height: 58 + bottomPad,
          paddingBottom: bottomPad,
          paddingTop: 8,
          shadowColor: '#0F172A',
          shadowOpacity: 0.08,
          shadowRadius: 8,
          shadowOffset: { width: 0, height: -2 },
          elevation: 8,
        },
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: COLORS.textMuted,
        tabBarLabelStyle: {
          fontSize: 10.5,
          fontWeight: '700',
          marginTop: 2,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, focused }) => (
            <TabIconWithUnderline focused={focused}>
              <Home size={20} color={color} strokeWidth={focused ? 2.4 : 1.9} />
            </TabIconWithUnderline>
          ),
        }}
      />
      <Tabs.Screen
        name="orders"
        options={{
          title: 'Bookings',
          tabBarIcon: ({ color, focused }) => (
            <TabIconWithUnderline focused={focused}>
              <Calendar size={20} color={color} strokeWidth={focused ? 2.4 : 1.9} />
            </TabIconWithUnderline>
          ),
        }}
      />
      <Tabs.Screen
        name="categories"
        options={{
          title: 'Orders',
          tabBarIcon: ({ color, focused }) => (
            <TabIconWithUnderline focused={focused}>
              <Package size={20} color={color} strokeWidth={focused ? 2.4 : 1.9} />
            </TabIconWithUnderline>
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          href: null,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, focused }) => (
            <TabIconWithUnderline focused={focused}>
              <User size={20} color={color} strokeWidth={focused ? 2.4 : 1.9} />
            </TabIconWithUnderline>
          ),
        }}
      />
    </Tabs>
  );
}
