"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { fetchJson } from "@/lib/client-api";
import type {
  AuthSessionPayload,
  AuthUser,
} from "@/lib/auth/shared";
import type { Locale } from "@/lib/i18n";
import { queryKeys } from "@/lib/query-keys";
import type { ApiRoom } from "@/lib/rooms-api";

type AuthPayload = {
  authenticated: boolean;
  user: AuthUser | null;
};

type AuthInput = {
  email: string;
  password: string;
  fullName?: string;
};

export type ManagedRoomPayload = {
  slug: string;
  name: string;
  building?: string | null;
  shortDescription: string;
  description: string;
  basePrice: number;
  currency?: string;
  maxGuests: number;
  bedrooms: number;
  bathrooms: number;
  areaSquareMeters?: number | null;
  status?: ApiRoom["status"];
  images?: Array<{
    url: string;
    alt?: string;
    sortOrder?: number;
  }>;
  amenities?: Array<{
    slug: string;
    name: string;
    sortOrder?: number;
  }>;
};

export type UploadedRoomImagePayload = {
  filename: string;
  url: string;
};

export type QuoteRequestPayload = {
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  guestPhone: string;
  notes?: string;
};

export type QuoteRequestRecord = {
  id: string;
  guestUserId: string;
  guestName: string;
  guestEmail: string;
  guestPhone: string;
  location: string;
  checkIn: string;
  checkOut: string;
  guests: number;
  status: "NEW" | "CONTACTED" | "CLOSED";
  notes: string | null;
  createdAt: string;
  updatedAt: string;
};

export type QuoteRequestStatusInput = QuoteRequestRecord["status"];

export function useAuthSessionQuery(locale: Locale) {
  return useQuery({
    queryKey: queryKeys.authSession(locale),
    queryFn: () =>
      fetchJson<AuthSessionPayload>("/api/auth/session", {
        cache: "no-store",
        headers: {
          "x-locale": locale,
        },
      }),
    staleTime: 30_000,
  });
}

export function useAuthActionMutation(
  mode: "login" | "register",
  locale: Locale,
) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (input: AuthInput) =>
      fetchJson<AuthPayload>(`/api/auth/${mode}`, {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-locale": locale,
        },
        body: JSON.stringify(input),
      }),
    onSuccess: (payload) => {
      queryClient.setQueryData(queryKeys.authSession(locale), payload);
    },
  });
}

export function useLogoutMutation(locale: Locale) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () =>
      fetchJson<{ authenticated: false; success: true }>("/api/auth/logout", {
        method: "POST",
        headers: {
          "x-locale": locale,
        },
      }),
    onSuccess: () => {
      queryClient.setQueryData(queryKeys.authSession(locale), {
        authenticated: false,
        user: null,
      } satisfies AuthSessionPayload);
    },
  });
}

export function usePublishedRoomsQuery(locale: Locale) {
  return useQuery({
    queryKey: queryKeys.publishedRooms(locale),
    queryFn: () => fetchJson<ApiRoom[]>("/api/rooms", { cache: "no-store" }),
    staleTime: 60_000,
  });
}

export function usePublishedRoomQuery(locale: Locale, slug: string, enabled = true) {
  return useQuery({
    queryKey: queryKeys.publishedRoom(locale, slug),
    queryFn: () =>
      fetchJson<ApiRoom>(`/api/rooms/${slug}`, {
        cache: "no-store",
      }),
    enabled,
    retry: false,
    staleTime: 60_000,
  });
}

export function useManagedRoomsQuery(locale: Locale, enabled = true) {
  return useQuery({
    queryKey: queryKeys.managedRooms(locale),
    queryFn: () =>
      fetchJson<ApiRoom[]>("/api/admin/rooms", {
        cache: "no-store",
        headers: {
          "x-locale": locale,
        },
      }),
    enabled,
    retry: false,
    staleTime: 15_000,
  });
}

export function useCreateManagedRoomMutation(locale: Locale) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: ManagedRoomPayload) =>
      fetchJson<ApiRoom>("/api/admin/rooms", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-locale": locale,
        },
        body: JSON.stringify(payload),
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.managedRooms(locale) });
      await queryClient.invalidateQueries({ queryKey: ["rooms"] });
    },
  });
}

export function useUpdateManagedRoomMutation(locale: Locale) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      payload,
    }: {
      id: string;
      payload: ManagedRoomPayload;
    }) =>
      fetchJson<ApiRoom>(`/api/admin/rooms/${id}`, {
        method: "PATCH",
        headers: {
          "content-type": "application/json",
          "x-locale": locale,
        },
        body: JSON.stringify(payload),
      }),
    onSuccess: async (room) => {
      queryClient.setQueryData(queryKeys.managedRoom(locale, room.id), room);
      await queryClient.invalidateQueries({ queryKey: queryKeys.managedRooms(locale) });
      await queryClient.invalidateQueries({ queryKey: ["rooms"] });
    },
  });
}

export function useDeleteManagedRoomMutation(locale: Locale) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) =>
      fetchJson<{ success: true }>(`/api/admin/rooms/${id}`, {
        method: "DELETE",
        headers: {
          "x-locale": locale,
        },
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.managedRooms(locale) });
      await queryClient.invalidateQueries({ queryKey: ["rooms"] });
    },
  });
}

export function useUploadRoomImageMutation(locale: Locale) {
  return useMutation({
    mutationFn: async (file: File) => {
      const formData = new FormData();
      formData.append("file", file);

      return fetchJson<UploadedRoomImagePayload>("/api/admin/uploads/room-image", {
        method: "POST",
        headers: {
          "x-locale": locale,
        },
        body: formData,
      });
    },
  });
}

export function useCreateQuoteRequestMutation(locale: Locale) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: QuoteRequestPayload) =>
      fetchJson<QuoteRequestRecord>("/api/quote-requests", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "x-locale": locale,
        },
        body: JSON.stringify(payload),
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.managedQuoteRequests(locale),
      });
    },
  });
}

export function useManagedQuoteRequestsQuery(locale: Locale, enabled = true) {
  return useQuery({
    queryKey: queryKeys.managedQuoteRequests(locale),
    queryFn: () =>
      fetchJson<QuoteRequestRecord[]>("/api/admin/quote-requests", {
        cache: "no-store",
        headers: {
          "x-locale": locale,
        },
      }),
    enabled,
    retry: false,
    staleTime: 15_000,
  });
}

export function useUpdateQuoteRequestStatusMutation(locale: Locale) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      status,
    }: {
      id: string;
      status: QuoteRequestStatusInput;
    }) =>
      fetchJson<QuoteRequestRecord>(`/api/admin/quote-requests/${id}`, {
        method: "PATCH",
        headers: {
          "content-type": "application/json",
          "x-locale": locale,
        },
        body: JSON.stringify({ status }),
      }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: queryKeys.managedQuoteRequests(locale),
      });
    },
  });
}
