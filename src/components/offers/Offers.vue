<template>
  <section v-if="offers.length" class="offers" aria-labelledby="offers-heading">
    <div class="section-shell">
      <p class="section-kicker">Offers</p>
      <h2 id="offers-heading">Current deals on shoots and coverage.</h2>
      <div class="offers__grid">
        <article
          v-for="offer in offers"
          :key="offer.id"
          class="offer"
          :class="{ 'offer--featured': offer.is_featured }"
        >
          <img
            v-if="offer.image_url"
            :src="offer.image_url"
            alt=""
            loading="lazy"
            class="offer__image"
          />
          <div class="offer__body">
            <p v-if="offer.discount_label" class="offer__discount">
              {{ offer.discount_label }}
            </p>
            <h3>{{ offer.title }}</h3>
            <p v-if="offer.description" class="offer__description">{{ offer.description }}</p>
            <p v-if="offer.promo_code" class="offer__code">
              Mention code <strong>{{ offer.promo_code }}</strong> when booking
            </p>
            <p v-if="offer.ends_on" class="offer__ends">
              Ends {{ formatOfferDate(offer.ends_on) }}
            </p>
            <OfferButton :offer="offer" class="offer__button" />
            <p v-if="offer.terms" class="offer__terms">{{ offer.terms }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { formatOfferDate, useOffers } from "@/lib/offers";
import OfferButton from "./OfferButton.vue";

const { offers } = useOffers();
</script>

<style scoped>
.offers {
  background: #ffffff;
  padding: 96px 0;
}

.section-shell {
  margin: 0 auto;
  width: min(1360px, calc(100% - 40px));
}

.section-kicker {
  color: #238045;
  font-size: 0.92rem;
  font-weight: 900;
  letter-spacing: 0.14em;
  margin-bottom: 14px;
  text-transform: uppercase;
}

h2 {
  color: #101412;
  font-size: clamp(2rem, 4vw, 3.7rem);
  font-weight: 900;
  line-height: 1;
  margin: 0 0 36px;
}

.offers__grid {
  align-items: start;
  display: grid;
  gap: 20px;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr));
}

.offer {
  background: #f6f7f1;
  border: 1px solid rgba(16, 20, 18, 0.1);
  border-radius: 8px;
  min-width: 0;
  overflow: hidden;
}

.offer--featured {
  border-color: #2fb85e;
  box-shadow: 0 0 0 1px #2fb85e;
}

.offer__image {
  aspect-ratio: 3 / 2;
  display: block;
  object-fit: cover;
  width: 100%;
}

.offer__body {
  align-items: start;
  display: flex;
  flex-direction: column;
  gap: 12px;
  overflow-wrap: anywhere;
  padding: 24px;
}

.offer__body p {
  margin: 0;
  max-width: 100%;
}

.offer__discount {
  color: #238045;
  font-size: 1.5rem;
  font-weight: 900;
  line-height: 1.1;
}

h3 {
  color: #101412;
  font-size: 1.24rem;
  font-weight: 900;
  margin: 0;
  max-width: 100%;
}

.offer__description {
  color: #536158;
  font-size: 1.05rem;
  line-height: 1.6;
  white-space: pre-line;
}

.offer__code,
.offer__ends {
  color: #344039;
}

.offer__terms {
  color: #647168;
  font-size: 0.9rem;
  line-height: 1.5;
  white-space: pre-line;
}

@media (max-width: 700px) {
  .offers {
    padding: 64px 0;
  }
}
</style>
