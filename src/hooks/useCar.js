import { useQuery } from '@tanstack/react-query';
import api from '../lib/axios';

export function useCar(carId) {
  return useQuery({
    queryKey: ['car', carId],
    queryFn: async () => {
      const { data } = await api.get(`/cars/${carId}`);
      return data.car;
    },
    enabled: Boolean(carId),
  });
}
