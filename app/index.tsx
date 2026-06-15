import { Redirect } from 'expo-router';
import { useSettings } from '@/store/selectors';

/** Entry gate: route to onboarding on first run, otherwise to the daily home. */
export default function Index() {
  const settings = useSettings();
  return <Redirect href={settings.hasOnboarded ? '/(tabs)/today' : '/(onboarding)'} />;
}
