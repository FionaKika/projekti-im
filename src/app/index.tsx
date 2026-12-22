import { Redirect } from 'expo-router';

import { useSesioni } from '../lib/sesioni';

export default function Index() {
  const { perdoruesi } = useSesioni();
  return <Redirect href={perdoruesi ? '/(tabs)' : '/hyrja'} />;
}
