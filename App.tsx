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
import { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Appearance,
  SafeAreaView,
  ScrollView,
  Text,
} from 'react-native';
import PagerView from 'react-native-pager-view';

function App(): React.JSX.Element {
  useEffect(() => {
    Appearance.setColorScheme('light');
  }, []);

  const articles = Array.from({ length: 4 }, (_, i) => ({
    id: (i + 1).toString(),
    title: `Article ${i + 1}`,
    snippet: `This is a snippet of article ${i + 1}`,
    content: `This is the full content of article ${i + 1}`,
  }));

  // Keep the current page to only render the paywall when a page is visible
  const [page, setPage] = useState(0);

  // Keep released articles to prevent showing the paywall & snippet again
  const [released, setReleased] = useState<string[]>([]);

  // Prevents the paywall from being removed from the render tree when
  // releasing, which would cause the paywall to not being able to report
  // the article as released, hence showing the same paywall again & again
  // instead of progressing to the next one
  const [releasedByPaywall, setReleasedByPaywall] = useState(false);

  const onPageSelected = (e: { nativeEvent: { position: number } }) => {
    setReleasedByPaywall(false);
    setPage(e.nativeEvent.position);
  };

  const onRelease = (id: string) => {
    setReleasedByPaywall(true);
    setReleased(prev => [...prev, id]);
  };

  return (
    <AccessContext
      appId="155PF-L7Q6Q-EB2GG-04TF8"
      config={{ cookies_enabled: true, debug: true, context: 'test' }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <PagerView
          onPageSelected={onPageSelected}
          style={{ flex: 1 }}
          initialPage={0}
        >
          { articles.map((article, i) => (
            <ScrollView style={{ flex: 1 }} key={article.id}>
              { !released.includes(article.id) || releasedByPaywall ? (
                <>
                  { /**
                  * the `id` prop is required to identify which
                  * snippet/content belongs to which paywall
                  */}
                  <Snippet id={article.id}>
                    <Text>{article.snippet}</Text>
                  </Snippet>
                  <RestrictedContent id={article.id}>
                    <Text>{article.content}</Text>
                  </RestrictedContent>
                  { page === i ? (
                    <Paywall
                      id={article.id}
                      onRelease={onRelease.bind(null, article.id)}
                    />
                  ) : <ActivityIndicator /> }
                </>
              ) : (
                <Text>{ article.content }</Text>
              ) }
            </ScrollView>
          )) }
        </PagerView>
      </SafeAreaView>
    </AccessContext>
  );
}

export default App;
