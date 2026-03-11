import { useQuery } from "@tanstack/react-query";
import { getMyProfile, getMyRoom, getRoomByUsername } from "@/services/rooms";

export function useMyProfile(userId: string | undefined) {
  return useQuery({
    queryKey: ["profile", userId],
    queryFn: () => getMyProfile(userId!),
    enabled: Boolean(userId),
  });
}

export function useMyRoom(userId: string | undefined) {
  return useQuery({
    queryKey: ["room", "me", userId],
    queryFn: () => getMyRoom(userId!),
    enabled: Boolean(userId),
  });
}

export function usePublicRoom(username: string | undefined) {
  return useQuery({
    queryKey: ["room", "public", username],
    queryFn: () => getRoomByUsername(username!),
    enabled: Boolean(username),
  });
}
