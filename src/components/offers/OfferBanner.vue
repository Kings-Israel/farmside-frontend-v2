<template>
  <aside v-if="bannerOffer" class="offer-banner" aria-label="Featured offer">
    <div class="offer-banner__content">
      <span v-if="bannerOffer.discount_label" class="offer-banner__discount">
        {{ bannerOffer.discount_label }}
      </span>
      <p class="offer-banner__title">{{ bannerOffer.title }}</p>
      <OfferButton :offer="bannerOffer" />
    </div>
    <button
      type="button"
      class="offer-banner__close"
      aria-label="Close offer"
      @click="closeBanner(bannerOffer)"
    >
      <X aria-hidden="true" />
    </button>
  </aside>
</template>

<script setup lang="ts">
import { X } from "lucide-vue-next";
import { useOffers } from "@/lib/offers";
import OfferButton from "./OfferButton.vue";

const { bannerOffer, closeBanner } = useOffers();
</script>

<style scoped>
.offer-banner {
  align-items: center;
  background: #12351f;
  color: #ffffff;
  display: flex;
  gap: 12px;
  padding: 8px clamp(16px, 4vw, 56px);
}

.offer-banner__content {
  align-items: center;
  display: flex;
  flex: 1;
  flex-wrap: wrap;
  gap: 8px 16px;
  justify-content: center;
  min-width: 0;
}

.offer-banner__discount {
  color: #9fe6b3;
  font-weight: 900;
  overflow-wrap: anywhere;
}

.offer-banner__title {
  font-weight: 800;
  margin: 0;
  min-width: 0;
  overflow-wrap: anywhere;
}

.offer-banner__close {
  align-items: center;
  background: transparent;
  border: 0;
  border-radius: 6px;
  color: #ffffff;
  display: inline-flex;
  flex: none;
  height: 44px;
  justify-content: center;
  width: 44px;
}

.offer-banner__close:hover {
  background: rgba(255, 255, 255, 0.14);
}
</style>
