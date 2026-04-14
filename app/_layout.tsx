import '../global.css';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { Stack } from 'expo-router';

export default function Layout() {
  return (
    <SafeAreaProvider>
      <Stack initialRouteName='index'>
        <Stack.Screen name='weatherSearch' options={{headerShown:false}}/>
        <Stack.Screen name='index' options={{headerShown:false}}/>
      </Stack>
    </SafeAreaProvider>
  );
}
