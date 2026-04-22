import { useData } from '../context/DataContext';

export function useUsers() {
  return useData();
}
