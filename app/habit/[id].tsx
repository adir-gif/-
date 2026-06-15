import { useLocalSearchParams } from 'expo-router';
import { HabitEditor } from '@/features/HabitEditor';

export default function EditHabit() {
  const { id } = useLocalSearchParams<{ id: string }>();
  return <HabitEditor habitId={id} />;
}
