<template>
  <template v-if="offer.button_label && offer.button_url">
    <RouterLink
      v-if="isSitePage"
      :to="offer.button_url"
      class="offer-button"
      @click="selectedOffer = offer"
    >
      {{ offer.button_label }}
    </RouterLink>
    <a v-else-if="isFullAddress" :href="offer.button_url" class="offer-button">
      {{ offer.button_label }}
    </a>
  </template>
</template>

<script setup lang="ts">
import { computed } from "vue";
import { useRouter } from "vue-router";
import { useOffers, type Offer } from "@/lib/offers";

const props = defineProps<{ offer: Offer }>();

const router = useRouter();
const { selectedOffer } = useOffers();

// Staff type these addresses, so skip pages that don't exist on the site:
// the button would lead to a blank page.
const isSitePage = computed(() => {
  const url = props.offer.button_url ?? "";
  return /^\/(?!\/)/.test(url) && router.resolve(url).matched.length > 0;
});

const isFullAddress = computed(() =>
  /^https?:\/\//i.test(props.offer.button_url ?? "")
);
</script>

<style scoped>
.offer-button {
  align-items: center;
  background: #2fb85e;
  border-radius: 6px;
  color: #061008;
  display: inline-flex;
  font-weight: 800;
  justify-content: center;
  min-height: 44px;
  padding: 8px 20px;
  text-align: center;
  text-decoration: none;
}

.offer-button:hover {
  background: #9fe6b3;
}
</style>
