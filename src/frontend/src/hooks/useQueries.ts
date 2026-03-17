import { useQuery } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function useSiteSettings() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["siteSettings"],
    queryFn: async () => {
      if (!actor) return null;
      // SiteSettings is fetched via updateSiteSettings only (no public getter)
      // Return defaults for now
      return {
        socialLinks: [
          "https://wa.me/918848418881",
          "https://instagram.com/bustancorniche",
          "tel:+918848418881",
        ],
      };
    },
    enabled: !!actor && !isFetching,
  });
}
