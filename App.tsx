/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import {
  AccessContext,
  Paywall,
  RestrictedContent,
  Snippet,
} from '@poool/react-native-access-webview';
import { createStaticNavigation, ParamListBase, useNavigation } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useEffect } from 'react';
import {
  Appearance,
  SafeAreaView,
  ScrollView,
  Text,
  TouchableHighlight,
  View,
} from 'react-native';

function Article(): React.JSX.Element {
  useEffect(() => {
    Appearance.setColorScheme('light');
  }, []);

  return (
    <ScrollView>
      <SafeAreaView>
        <AccessContext
          appId="155PF-L7Q6Q-EB2GG-04TF8"
          config={{ context: 'test', cookies_enabled: true, debug: true }}
        >
          <Snippet><Text>Snippet</Text></Snippet>
          <RestrictedContent><Text>Full content</Text></RestrictedContent>
          <Paywall />
        </AccessContext>
      </SafeAreaView>
    </ScrollView>
  );
}

function Home(): React.JSX.Element {
  const navigation = useNavigation<any>();

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <TouchableHighlight onPress={() => {
        navigation.navigate('Article');
      }}>
        <Text>Open article</Text>
      </TouchableHighlight>
    </View>
  );
}

const RootStack = createNativeStackNavigator({
  screens: {
    Home,
    Article,
  },
});

const Navigation = createStaticNavigation(RootStack);

export default function App() {
  return <Navigation />;
}
