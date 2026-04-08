import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AiToolType,
  BlogPost,
  Product,
  Purchase,
  RevenueStats,
  StripeConfiguration,
  Transaction,
  UsageRecord,
  UserSubscriptionPublic,
} from "../types";

// ---- Subscription ----
export function useMySubscription() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserSubscriptionPublic | null>({
    queryKey: ["mySubscription"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMySubscription();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateSubscriptionCheckout() {
  const { actor } = useActor(createActor);
  return useMutation<string, Error, { successUrl: string; cancelUrl: string }>({
    mutationFn: async ({ successUrl, cancelUrl }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createSubscriptionCheckout(successUrl, cancelUrl);
    },
  });
}

export function useActivateSubscription() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (sessionId) => {
      if (!actor) throw new Error("Not connected");
      return actor.activateSubscription(sessionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mySubscription"] });
    },
  });
}

// ---- Products ----
export function useProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProduct(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product | null>({
    queryKey: ["product", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getProduct(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCreateProductCheckout() {
  const { actor } = useActor(createActor);
  return useMutation<
    string,
    Error,
    { productId: bigint; successUrl: string; cancelUrl: string }
  >({
    mutationFn: async ({ productId, successUrl, cancelUrl }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createProductCheckout(productId, successUrl, cancelUrl);
    },
  });
}

export function useMyPurchases() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Purchase[]>({
    queryKey: ["myPurchases"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyPurchases();
    },
    enabled: !!actor && !isFetching,
  });
}

// ---- Blog ----
export function useBlogPosts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BlogPost[]>({
    queryKey: ["blogPosts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBlogPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBlogPost(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BlogPost | null>({
    queryKey: ["blogPost", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getBlogPost(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

// ---- AI Tools ----
export function useEnhanceText() {
  const { actor } = useActor(createActor);
  return useMutation<string, Error, string>({
    mutationFn: async (text) => {
      if (!actor) throw new Error("Not connected");
      return actor.enhanceText(text);
    },
  });
}

export function useCreateAiToolCheckout() {
  const { actor } = useActor(createActor);
  return useMutation<
    string,
    Error,
    { toolType: AiToolType; successUrl: string; cancelUrl: string }
  >({
    mutationFn: async ({ toolType, successUrl, cancelUrl }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createAiToolCheckout(toolType, successUrl, cancelUrl);
    },
  });
}

export function useMyUsageHistory() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UsageRecord[]>({
    queryKey: ["myUsageHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyUsageHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

// ---- Admin ----
export function useRevenueStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<RevenueStats>({
    queryKey: ["revenueStats"],
    queryFn: async () => {
      if (!actor) {
        return {
          totalProductSalesRevenue: BigInt(0),
          totalSubscriptionRevenue: BigInt(0),
          totalPayPerUseRevenue: BigInt(0),
        };
      }
      return actor.getRevenueStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecentTransactions(limit = 10) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Transaction[]>({
    queryKey: ["recentTransactions", limit],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRecentTransactions(BigInt(limit));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminGenerateBlogPost() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<string, Error, string>({
    mutationFn: async (topic) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminGenerateBlogPost(topic);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogPosts"] });
    },
  });
}

export function useIsStripeConfigured() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["isStripeConfigured"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isStripeConfigured();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSetStripeConfiguration() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<void, Error, StripeConfiguration>({
    mutationFn: async (config) => {
      if (!actor) throw new Error("Not connected");
      return actor.setStripeConfiguration(config);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["isStripeConfigured"] });
    },
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["isCallerAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useStripeSessionStatus(sessionId: string | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery({
    queryKey: ["stripeSession", sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return null;
      return actor.getStripeSessionStatus(sessionId);
    },
    enabled: !!actor && !isFetching && !!sessionId,
    refetchInterval: sessionId ? 3000 : false,
  });
}
