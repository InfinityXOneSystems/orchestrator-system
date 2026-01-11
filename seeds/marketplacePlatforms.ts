/**
 * Infinity X AI - Marketplace Platforms Seed Data
 * 
 * Top 20 platforms for autonomous garage sale posting
 * Each platform includes Playwright automation configuration
 */

export interface MarketplacePlatform {
  id: string;
  name: string;
  url: string;
  category: "general" | "specialized" | "local" | "social";
  features: {
    imageUpload: boolean;
    multipleImages: boolean;
    pricing: boolean;
    shipping: boolean;
    localPickup: boolean;
    messaging: boolean;
  };
  automation: {
    loginSelector: string;
    listingFormSelector: string;
    titleSelector: string;
    descriptionSelector: string;
    priceSelector: string;
    imageUploadSelector: string;
    submitSelector: string;
    successIndicator: string;
  };
  rateLimit: {
    postsPerDay: number;
    postsPerHour: number;
    cooldownMinutes: number;
  };
  priority: number; // 1-10, higher = more important
  active: boolean;
}

export const MARKETPLACE_PLATFORMS: MarketplacePlatform[] = [
  // === TIER 1: Major Platforms (Priority 10) ===
  {
    id: "facebook-marketplace",
    name: "Facebook Marketplace",
    url: "https://www.facebook.com/marketplace",
    category: "general",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: true,
      localPickup: true,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='royal_login_button']",
      listingFormSelector: "[aria-label='Create new listing']",
      titleSelector: "[aria-label='Title']",
      descriptionSelector: "[aria-label='Description']",
      priceSelector: "[aria-label='Price']",
      imageUploadSelector: "[aria-label='Add photos']",
      submitSelector: "[aria-label='Publish']",
      successIndicator: "[data-testid='listing-success']",
    },
    rateLimit: {
      postsPerDay: 20,
      postsPerHour: 5,
      cooldownMinutes: 15,
    },
    priority: 10,
    active: true,
  },
  {
    id: "craigslist",
    name: "Craigslist",
    url: "https://www.craigslist.org",
    category: "local",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: false,
      localPickup: true,
      messaging: true,
    },
    automation: {
      loginSelector: "#inputEmailHandle",
      listingFormSelector: "#postingForm",
      titleSelector: "#PostingTitle",
      descriptionSelector: "#PostingBody",
      priceSelector: "#price",
      imageUploadSelector: "#uploader",
      submitSelector: "button[type='submit']",
      successIndicator: ".posting-success",
    },
    rateLimit: {
      postsPerDay: 10,
      postsPerHour: 3,
      cooldownMinutes: 30,
    },
    priority: 10,
    active: true,
  },
  {
    id: "offerup",
    name: "OfferUp",
    url: "https://offerup.com",
    category: "general",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: true,
      localPickup: true,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='login-button']",
      listingFormSelector: "[data-testid='post-item-button']",
      titleSelector: "[name='title']",
      descriptionSelector: "[name='description']",
      priceSelector: "[name='price']",
      imageUploadSelector: "[data-testid='image-upload']",
      submitSelector: "[data-testid='submit-listing']",
      successIndicator: "[data-testid='listing-success']",
    },
    rateLimit: {
      postsPerDay: 25,
      postsPerHour: 8,
      cooldownMinutes: 10,
    },
    priority: 10,
    active: true,
  },
  
  // === TIER 2: Major Secondary Platforms (Priority 8-9) ===
  {
    id: "mercari",
    name: "Mercari",
    url: "https://www.mercari.com",
    category: "general",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: true,
      localPickup: false,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='login-button']",
      listingFormSelector: "[data-testid='sell-button']",
      titleSelector: "[name='name']",
      descriptionSelector: "[name='description']",
      priceSelector: "[name='price']",
      imageUploadSelector: "[data-testid='photo-upload']",
      submitSelector: "[data-testid='list-item']",
      successIndicator: "[data-testid='success-message']",
    },
    rateLimit: {
      postsPerDay: 50,
      postsPerHour: 15,
      cooldownMinutes: 5,
    },
    priority: 9,
    active: true,
  },
  {
    id: "poshmark",
    name: "Poshmark",
    url: "https://poshmark.com",
    category: "specialized",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: true,
      localPickup: false,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='login']",
      listingFormSelector: "[data-testid='sell']",
      titleSelector: "[name='title']",
      descriptionSelector: "[name='description']",
      priceSelector: "[name='originalPrice']",
      imageUploadSelector: "[data-testid='upload-photos']",
      submitSelector: "[data-testid='list-item']",
      successIndicator: ".listing-success",
    },
    rateLimit: {
      postsPerDay: 100,
      postsPerHour: 20,
      cooldownMinutes: 3,
    },
    priority: 9,
    active: true,
  },
  {
    id: "ebay",
    name: "eBay",
    url: "https://www.ebay.com",
    category: "general",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: true,
      localPickup: true,
      messaging: true,
    },
    automation: {
      loginSelector: "#signin-reg-msg",
      listingFormSelector: "#gh-sell",
      titleSelector: "#editpane_title",
      descriptionSelector: "#editor",
      priceSelector: "#editpane_price",
      imageUploadSelector: "#photo-upload",
      submitSelector: "#submit-listing",
      successIndicator: ".listing-confirmation",
    },
    rateLimit: {
      postsPerDay: 50,
      postsPerHour: 10,
      cooldownMinutes: 10,
    },
    priority: 9,
    active: true,
  },
  {
    id: "letgo",
    name: "Letgo (OfferUp)",
    url: "https://www.letgo.com",
    category: "general",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: false,
      localPickup: true,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='login']",
      listingFormSelector: "[data-testid='post']",
      titleSelector: "[name='title']",
      descriptionSelector: "[name='description']",
      priceSelector: "[name='price']",
      imageUploadSelector: "[data-testid='upload']",
      submitSelector: "[data-testid='submit']",
      successIndicator: ".success",
    },
    rateLimit: {
      postsPerDay: 20,
      postsPerHour: 5,
      cooldownMinutes: 15,
    },
    priority: 8,
    active: true,
  },
  {
    id: "nextdoor",
    name: "Nextdoor",
    url: "https://nextdoor.com",
    category: "local",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: false,
      localPickup: true,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='login-button']",
      listingFormSelector: "[data-testid='for-sale-button']",
      titleSelector: "[name='title']",
      descriptionSelector: "[name='body']",
      priceSelector: "[name='price']",
      imageUploadSelector: "[data-testid='photo-upload']",
      submitSelector: "[data-testid='post-button']",
      successIndicator: "[data-testid='success']",
    },
    rateLimit: {
      postsPerDay: 10,
      postsPerHour: 3,
      cooldownMinutes: 30,
    },
    priority: 8,
    active: true,
  },
  
  // === TIER 3: Specialized Platforms (Priority 6-7) ===
  {
    id: "depop",
    name: "Depop",
    url: "https://www.depop.com",
    category: "specialized",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: true,
      localPickup: false,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='login']",
      listingFormSelector: "[data-testid='sell']",
      titleSelector: "[name='description']",
      descriptionSelector: "[name='description']",
      priceSelector: "[name='price']",
      imageUploadSelector: "[data-testid='upload']",
      submitSelector: "[data-testid='list']",
      successIndicator: ".success",
    },
    rateLimit: {
      postsPerDay: 50,
      postsPerHour: 15,
      cooldownMinutes: 5,
    },
    priority: 7,
    active: true,
  },
  {
    id: "vinted",
    name: "Vinted",
    url: "https://www.vinted.com",
    category: "specialized",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: true,
      localPickup: false,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='login']",
      listingFormSelector: "[data-testid='sell']",
      titleSelector: "[name='title']",
      descriptionSelector: "[name='description']",
      priceSelector: "[name='price']",
      imageUploadSelector: "[data-testid='upload']",
      submitSelector: "[data-testid='upload-item']",
      successIndicator: ".success",
    },
    rateLimit: {
      postsPerDay: 50,
      postsPerHour: 15,
      cooldownMinutes: 5,
    },
    priority: 7,
    active: true,
  },
  {
    id: "thredup",
    name: "ThredUp",
    url: "https://www.thredup.com",
    category: "specialized",
    features: {
      imageUpload: false,
      multipleImages: false,
      pricing: false,
      shipping: true,
      localPickup: false,
      messaging: false,
    },
    automation: {
      loginSelector: "[data-testid='login']",
      listingFormSelector: "[data-testid='sell']",
      titleSelector: "",
      descriptionSelector: "",
      priceSelector: "",
      imageUploadSelector: "",
      submitSelector: "[data-testid='order-bag']",
      successIndicator: ".success",
    },
    rateLimit: {
      postsPerDay: 1,
      postsPerHour: 1,
      cooldownMinutes: 1440,
    },
    priority: 6,
    active: true,
  },
  {
    id: "tradesy",
    name: "Tradesy",
    url: "https://www.tradesy.com",
    category: "specialized",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: true,
      localPickup: false,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='login']",
      listingFormSelector: "[data-testid='sell']",
      titleSelector: "[name='title']",
      descriptionSelector: "[name='description']",
      priceSelector: "[name='price']",
      imageUploadSelector: "[data-testid='upload']",
      submitSelector: "[data-testid='list']",
      successIndicator: ".success",
    },
    rateLimit: {
      postsPerDay: 30,
      postsPerHour: 10,
      cooldownMinutes: 10,
    },
    priority: 6,
    active: true,
  },
  
  // === TIER 4: Social Platforms (Priority 5-6) ===
  {
    id: "instagram-shop",
    name: "Instagram Shop",
    url: "https://www.instagram.com",
    category: "social",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: true,
      localPickup: false,
      messaging: true,
    },
    automation: {
      loginSelector: "[name='username']",
      listingFormSelector: "[aria-label='New post']",
      titleSelector: "[aria-label='Write a caption']",
      descriptionSelector: "[aria-label='Write a caption']",
      priceSelector: "[aria-label='Price']",
      imageUploadSelector: "[aria-label='Select from computer']",
      submitSelector: "[aria-label='Share']",
      successIndicator: "[aria-label='Post shared']",
    },
    rateLimit: {
      postsPerDay: 10,
      postsPerHour: 3,
      cooldownMinutes: 30,
    },
    priority: 6,
    active: true,
  },
  {
    id: "tiktok-shop",
    name: "TikTok Shop",
    url: "https://seller.tiktok.com",
    category: "social",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: true,
      localPickup: false,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='login']",
      listingFormSelector: "[data-testid='add-product']",
      titleSelector: "[name='productName']",
      descriptionSelector: "[name='description']",
      priceSelector: "[name='price']",
      imageUploadSelector: "[data-testid='upload']",
      submitSelector: "[data-testid='submit']",
      successIndicator: ".success",
    },
    rateLimit: {
      postsPerDay: 20,
      postsPerHour: 5,
      cooldownMinutes: 15,
    },
    priority: 6,
    active: true,
  },
  
  // === TIER 5: Additional Platforms (Priority 4-5) ===
  {
    id: "5miles",
    name: "5miles",
    url: "https://www.5miles.com",
    category: "local",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: false,
      localPickup: true,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='login']",
      listingFormSelector: "[data-testid='sell']",
      titleSelector: "[name='title']",
      descriptionSelector: "[name='description']",
      priceSelector: "[name='price']",
      imageUploadSelector: "[data-testid='upload']",
      submitSelector: "[data-testid='post']",
      successIndicator: ".success",
    },
    rateLimit: {
      postsPerDay: 15,
      postsPerHour: 5,
      cooldownMinutes: 20,
    },
    priority: 5,
    active: true,
  },
  {
    id: "varagesale",
    name: "VarageSale",
    url: "https://www.varagesale.com",
    category: "local",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: false,
      localPickup: true,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='login']",
      listingFormSelector: "[data-testid='sell']",
      titleSelector: "[name='title']",
      descriptionSelector: "[name='description']",
      priceSelector: "[name='price']",
      imageUploadSelector: "[data-testid='upload']",
      submitSelector: "[data-testid='post']",
      successIndicator: ".success",
    },
    rateLimit: {
      postsPerDay: 15,
      postsPerHour: 5,
      cooldownMinutes: 20,
    },
    priority: 5,
    active: true,
  },
  {
    id: "bonanza",
    name: "Bonanza",
    url: "https://www.bonanza.com",
    category: "general",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: true,
      localPickup: false,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='login']",
      listingFormSelector: "[data-testid='sell']",
      titleSelector: "[name='title']",
      descriptionSelector: "[name='description']",
      priceSelector: "[name='price']",
      imageUploadSelector: "[data-testid='upload']",
      submitSelector: "[data-testid='list']",
      successIndicator: ".success",
    },
    rateLimit: {
      postsPerDay: 50,
      postsPerHour: 15,
      cooldownMinutes: 5,
    },
    priority: 5,
    active: true,
  },
  {
    id: "swappa",
    name: "Swappa",
    url: "https://swappa.com",
    category: "specialized",
    features: {
      imageUpload: true,
      multipleImages: true,
      pricing: true,
      shipping: true,
      localPickup: false,
      messaging: true,
    },
    automation: {
      loginSelector: "[data-testid='login']",
      listingFormSelector: "[data-testid='sell']",
      titleSelector: "[name='title']",
      descriptionSelector: "[name='description']",
      priceSelector: "[name='price']",
      imageUploadSelector: "[data-testid='upload']",
      submitSelector: "[data-testid='list']",
      successIndicator: ".success",
    },
    rateLimit: {
      postsPerDay: 20,
      postsPerHour: 5,
      cooldownMinutes: 15,
    },
    priority: 5,
    active: true,
  },
  {
    id: "decluttr",
    name: "Decluttr",
    url: "https://www.decluttr.com",
    category: "specialized",
    features: {
      imageUpload: false,
      multipleImages: false,
      pricing: false,
      shipping: true,
      localPickup: false,
      messaging: false,
    },
    automation: {
      loginSelector: "[data-testid='login']",
      listingFormSelector: "[data-testid='sell']",
      titleSelector: "[name='barcode']",
      descriptionSelector: "",
      priceSelector: "",
      imageUploadSelector: "",
      submitSelector: "[data-testid='get-price']",
      successIndicator: ".price-result",
    },
    rateLimit: {
      postsPerDay: 100,
      postsPerHour: 50,
      cooldownMinutes: 1,
    },
    priority: 4,
    active: true,
  },
  {
    id: "gazelle",
    name: "Gazelle",
    url: "https://www.gazelle.com",
    category: "specialized",
    features: {
      imageUpload: false,
      multipleImages: false,
      pricing: false,
      shipping: true,
      localPickup: false,
      messaging: false,
    },
    automation: {
      loginSelector: "[data-testid='login']",
      listingFormSelector: "[data-testid='sell']",
      titleSelector: "[name='device']",
      descriptionSelector: "",
      priceSelector: "",
      imageUploadSelector: "",
      submitSelector: "[data-testid='get-offer']",
      successIndicator: ".offer-result",
    },
    rateLimit: {
      postsPerDay: 50,
      postsPerHour: 20,
      cooldownMinutes: 5,
    },
    priority: 4,
    active: true,
  },
];

// Export summary for quick reference
export const PLATFORM_SUMMARY = {
  total: MARKETPLACE_PLATFORMS.length,
  byCategory: {
    general: MARKETPLACE_PLATFORMS.filter(p => p.category === "general").length,
    specialized: MARKETPLACE_PLATFORMS.filter(p => p.category === "specialized").length,
    local: MARKETPLACE_PLATFORMS.filter(p => p.category === "local").length,
    social: MARKETPLACE_PLATFORMS.filter(p => p.category === "social").length,
  },
  byPriority: {
    tier1: MARKETPLACE_PLATFORMS.filter(p => p.priority === 10).length,
    tier2: MARKETPLACE_PLATFORMS.filter(p => p.priority >= 8 && p.priority < 10).length,
    tier3: MARKETPLACE_PLATFORMS.filter(p => p.priority >= 6 && p.priority < 8).length,
    tier4: MARKETPLACE_PLATFORMS.filter(p => p.priority >= 4 && p.priority < 6).length,
  },
  active: MARKETPLACE_PLATFORMS.filter(p => p.active).length,
};

export default MARKETPLACE_PLATFORMS;
