import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Principal } from '@icp-sdk/core/principal';

export function useWhoAmI() {
  const { actor, isFetching } = useActor();

  return useQuery<Principal>({
    queryKey: ['whoami'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.whoami();
    },
    enabled: !!actor && !isFetching,
  });
}
