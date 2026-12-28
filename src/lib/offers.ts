import { computed, ref } from "vue";
import { useLocalStorage } from "@vueuse/core";
import { http } from "./axios";

export interface Offer {
  id: number;
  title: string;
  discount_label: string | null;
  description: string | null;
  terms: string | null;
  promo_code: string | null;
  button_label: string | null;
  button_url: string | null;
  image_url: string | null;
  starts_on: string | null;
  ends_on: string | null;
  is_featured: boolean;
}

const REFRESH_INTERVAL = 60 * 60 * 1000;

// Shared by the banner, the offers section and the booking form.
const offers = ref<Offer[]>([]);
const selectedOffer = ref<Offer | null>(null);
const closedOfferIds = useLocalStorage<number[]>("farmside-closed-offers", []);

const bannerOffer = computed(() => {
  const first = offers.value[0];
  return first?.is_featured && !closedOfferIds.value.includes(first.id)
    ? first
    : null;
});

// A failed request counts as no offers, so the rest of the page keeps working.
const fetchOffers = async () => {
  try {
    const { data } = await http.get("offers", {
      headers: { Accept: "application/json" },
    });
    offers.value = Array.isArray(data) ? data : [];
  } catch {
    offers.value = [];
  }
};

// Call once, from the app shell. Keeps tabs that stay open up to date.
export const startOffers = () => {
  fetchOffers();
  setInterval(fetchOffers, REFRESH_INTERVAL);
};

export const useOffers = () => ({
  offers,
  bannerOffer,
  selectedOffer,
  closeBanner: (offer: Offer) => {
    closedOfferIds.value = [...closedOfferIds.value, offer.id];
  },
});

// Without a time, "2027-01-31" is read as UTC and can show the day before.
export const formatOfferDate = (date: string) =>
  new Date(`${date}T00:00:00`).toLocaleDateString(undefined, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
