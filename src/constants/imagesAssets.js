 
const BASE_PATH = `img`;
const CAROUSEL_PATH = `${BASE_PATH}/carousel`;
const CAT_PATH = `${BASE_PATH}/cat`;
const OFFER_PATH = `${BASE_PATH}/offer`;
const PAYMENTS_PATH = `${BASE_PATH}/payments`;
const PRODUCTS_PATH = `${BASE_PATH}/product`;
const USER_PATH = `${BASE_PATH}/user`;
const VENDOR_PATH = `${BASE_PATH}/vendor`;

// تعريف كائن الصور بشكل آمن
const IMAGES_ASSETS = {
  carousel: CAROUSEL_PATH,
  cat: CAT_PATH,
  Offer: OFFER_PATH,
  payments: PAYMENTS_PATH,
  products: PRODUCTS_PATH,
  user: USER_PATH,
  vendor: VENDOR_PATH,

  //LOGOS/////************************************************8 */
  carousel1: `${CAROUSEL_PATH}/carousel-1.jpg`, // تأكد من وجود الملف
  carousel2: `${CAROUSEL_PATH}/carousel-2.jpg`,
  carousel3: `${CAROUSEL_PATH}/carousel-3.jpg`,

  cat1: `${CAT_PATH}/cat-1.jpg`, // تأكد من وجود الملف
  cat2: `${CAT_PATH}/cat-2.jpg`,
  cat3: `${CAT_PATH}/cat-3.jpg`,
  cat4: `${CAT_PATH}/cat-4.jpg`,

  offer1: `${OFFER_PATH}/offer-1.jpg`,
  offer2: `${OFFER_PATH}/offer-2.jpg`,

  payments1: `${PAYMENTS_PATH}/payments.png`,
  user1: `${USER_PATH}/user.jpg`,

  product1: `${PRODUCTS_PATH}/product-1.jpg`, // تأكد من وجود الملف
  product2: `${PRODUCTS_PATH}/product-2.jpg`,
  product3: `${PRODUCTS_PATH}/product-3.jpg`,
  product4: `${PRODUCTS_PATH}/product-4.jpg`,
  product5: `${PRODUCTS_PATH}/product-5.jpg`,
  product6: `${PRODUCTS_PATH}/product-6.jpg`, // تأكد من وجود الملف
  product7: `${PRODUCTS_PATH}/product-7.jpg`,
  product8: `${PRODUCTS_PATH}/product-8.jpg`,
  product9: `${PRODUCTS_PATH}/product-9.jpg`,

  vendor1: `${VENDOR_PATH}/vendor-1.jpg`, // تأكد من وجود الملف
  vendor2: `${VENDOR_PATH}/vendor-2.jpg`,
  vendor3: `${VENDOR_PATH}/vendor-3.jpg`,
  vendor4: `${VENDOR_PATH}/vendor-4.jpg`,
  vendor5: `${VENDOR_PATH}/vendor-5.jpg`,
  vendor6: `${VENDOR_PATH}/vendor-6.jpg`, // تأكد من وجود الملف
  vendor7: `${VENDOR_PATH}/vendor-7.jpg`,
  vendor8: `${VENDOR_PATH}/vendor-8.jpg`,
};

// تصدير الكائن لاستخدامه في ملفات أخرى
export default IMAGES_ASSETS;
