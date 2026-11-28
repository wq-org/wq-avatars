"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.ts
var index_exports = {};
__export(index_exports, {
  DEFAULT_CDN_BASE: () => DEFAULT_CDN_BASE,
  JSDELIVR_CDN_BASE: () => JSDELIVR_CDN_BASE,
  getAllAvatarIds: () => getAllAvatarIds,
  getAllAvatars: () => getAllAvatars,
  getAvatar: () => getAvatar,
  getAvatarImageUrl: () => getAvatarImageUrl,
  getAvatarUrl: () => getAvatarUrl,
  getAvatarUrls: () => getAvatarUrls,
  getAvatarsByCountryCode: () => getAvatarsByCountryCode,
  getRandomAvatar: () => getRandomAvatar,
  memoji_avatars: () => memoji_avatars,
  withImageUrl: () => withImageUrl
});
module.exports = __toCommonJS(index_exports);

// memoji_avatars.json
var memoji_avatars_default = [
  {
    id: "avatar_female_01",
    name: "Anna",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Serious Games are fun",
    sloganEn: "Serious Games are fun",
    avatarIndex: 0,
    src: "/avatars/avatar_female_01.png"
  },
  {
    id: "avatar_female_brazil_01",
    name: "Fernanda",
    country: "Brazil",
    countryCode: "BR",
    flag: "\u{1F1E7}\u{1F1F7}",
    locale: "pt-BR",
    slogan: "Alegria contagiante!",
    sloganEn: "Infectious joy!",
    avatarIndex: 1,
    src: "/avatars/avatar_female_brazil_01.png"
  },
  {
    id: "avatar_female_french_01",
    name: "Sophie",
    country: "France",
    countryCode: "FR",
    flag: "\u{1F1EB}\u{1F1F7}",
    locale: "fr-FR",
    slogan: "Pr\xEAte \xE0 apprendre!",
    sloganEn: "Ready to learn!",
    avatarIndex: 2,
    src: "/avatars/avatar_female_french_01.png"
  },
  {
    id: "avatar_female_french_02",
    name: "Camille",
    country: "France",
    countryCode: "FR",
    flag: "\u{1F1EB}\u{1F1F7}",
    locale: "fr-FR",
    slogan: "Pr\xEAte \xE0 apprendre!",
    sloganEn: "Ready to learn!",
    avatarIndex: 3,
    src: "/avatars/avatar_female_french_02.png"
  },
  {
    id: "avatar_female_granny_teacher_01",
    name: "Female Granny Teacher",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Serious Games are fun",
    sloganEn: "Serious Games are fun",
    avatarIndex: 4,
    src: "/avatars/avatar_female_granny_teacher_01.png"
  },
  {
    id: "avatar_female_Igptq_01",
    name: "Michelle",
    country: "Unknown",
    countryCode: "XX",
    flag: "\u{1F3F3}\uFE0F\u200D\u{1F308}",
    locale: "en-US",
    slogan: "Ready to learn!",
    sloganEn: "Ready to learn!",
    avatarIndex: 5,
    src: "/avatars/avatar_female_Igptq_01.png"
  },
  {
    id: "avatar_female_nigerian_01",
    name: "Ada",
    country: "Nigeria",
    countryCode: "NG",
    flag: "\u{1F1F3}\u{1F1EC}",
    locale: "en-NG",
    slogan: "Dancing queen!",
    sloganEn: "Dancing queen!",
    avatarIndex: 6,
    src: "/avatars/avatar_female_nigerian_01.png"
  },
  {
    id: "avatar_female_spanish_01",
    name: "Luc\xEDa",
    country: "Spain",
    countryCode: "ES",
    flag: "\u{1F1EA}\u{1F1F8}",
    locale: "es-ES",
    slogan: "Coraz\xF3n flamenco.",
    sloganEn: "Flamenco heart.",
    avatarIndex: 7,
    src: "/avatars/avatar_female_spanish_01.png"
  },
  {
    id: "avatar_female_spanish_02",
    name: "Isabel",
    country: "Spain",
    countryCode: "ES",
    flag: "\u{1F1EA}\u{1F1F8}",
    locale: "es-ES",
    slogan: "\xA1Ol\xE9 y alegr\xEDa!",
    sloganEn: "Ol\xE9 and joy!",
    avatarIndex: 8,
    src: "/avatars/avatar_female_spanish_02.png"
  },
  {
    id: "avatar_female_turkey",
    name: "Ay\u015Fe",
    country: "Turkey",
    countryCode: "TR",
    flag: "\u{1F1F9}\u{1F1F7}",
    locale: "tr-TR",
    slogan: "\xD6\u011Frenmeye haz\u0131r!",
    sloganEn: "Ready to learn!",
    avatarIndex: 9,
    src: "/avatars/avatar_female_turkey.png"
  },
  {
    id: "avatar_male_black_01",
    name: "Willfried",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Serious Games are fun",
    sloganEn: "Serious Games are fun",
    avatarIndex: 10,
    src: "/avatars/avatar_male_black_01.png"
  },
  {
    id: "avatar_male_brazil_01",
    name: "Mateus",
    country: "Brazil",
    countryCode: "BR",
    flag: "\u{1F1E7}\u{1F1F7}",
    locale: "pt-BR",
    slogan: "Vida \xE9 festa!",
    sloganEn: "Life is a party!",
    avatarIndex: 11,
    src: "/avatars/avatar_male_brazil_01.png"
  },
  {
    id: "avatar_male_german_01",
    name: "Lukas",
    country: "Germany",
    countryCode: "DE",
    flag: "\u{1F1E9}\u{1F1EA}",
    locale: "de-DE",
    slogan: "Bereit f\xFCr Abenteuer!",
    sloganEn: "Ready for adventure!",
    avatarIndex: 12,
    src: "/avatars/avatar_male_german_01.png"
  },
  {
    id: "avatar_male_german_02",
    name: "Felix",
    country: "Germany",
    countryCode: "DE",
    flag: "\u{1F1E9}\u{1F1EA}",
    locale: "de-DE",
    slogan: "Bereit zu lernen!",
    sloganEn: "Ready to learn!",
    avatarIndex: 13,
    src: "/avatars/avatar_male_german_02.png"
  },
  {
    id: "avatar_male_Igptq_01",
    name: "James",
    country: "Unknown",
    countryCode: "XX",
    flag: "\u{1F3F3}\uFE0F\u200D\u{1F308}",
    locale: "en-US",
    slogan: "Ready to learn!",
    sloganEn: "Ready to learn!",
    avatarIndex: 14,
    src: "/avatars/avatar_male_Igptq_01.png"
  },
  {
    id: "avatar_male_irland_01",
    name: "Liam",
    country: "Ireland",
    countryCode: "IE",
    flag: "\u{1F1EE}\u{1F1EA}",
    locale: "en-IE",
    slogan: "The craic is mighty!",
    sloganEn: "The craic is mighty!",
    avatarIndex: 15,
    src: "/avatars/avatar_male_irland_01.png"
  },
  {
    id: "avatar_male_panama_01",
    name: "Carlos",
    country: "Panama",
    countryCode: "PA",
    flag: "\u{1F1F5}\u{1F1E6}",
    locale: "es-PA",
    slogan: "\xA1Orgullo paname\xF1o!",
    sloganEn: "Panamanian pride!",
    avatarIndex: 16,
    src: "/avatars/avatar_male_panama_01.png"
  },
  {
    id: "avatar_male_turkish_01",
    name: "Elias",
    country: "Turkey",
    countryCode: "TR",
    flag: "\u{1F1F9}\u{1F1F7}",
    locale: "tr-TR",
    slogan: "\xD6\u011Fren, uygula, iyile\u015Ftir",
    sloganEn: "Learn, apply, heal",
    avatarIndex: 17,
    src: "/avatars/avatar_male_turkish_01.png"
  },
  {
    id: "avatar_female_german_01",
    name: "Lena",
    country: "Germany",
    countryCode: "DE",
    flag: "\u{1F1E9}\u{1F1EA}",
    locale: "de-DE",
    slogan: "Bereit zu lernen!",
    sloganEn: "Ready to learn!",
    avatarIndex: 18,
    src: "/avatars/avatar_female_german_01.png"
  },
  {
    id: "avatar_female_vietnamese_01",
    name: "Linh",
    country: "Vietnam",
    countryCode: "VN",
    flag: "\u{1F1FB}\u{1F1F3}",
    locale: "vi-VN",
    slogan: "S\u1EB5n s\xE0ng h\u1ECDc!",
    sloganEn: "Ready to learn!",
    avatarIndex: 19,
    src: "/avatars/avatar_female_vietnamese_01.png"
  },
  {
    id: "avatar_female_global_01",
    name: "Anna",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Serious Games are fun",
    sloganEn: "Serious Games are fun",
    avatarIndex: 20,
    src: "/avatars/avatar_female_global_01.png"
  },
  {
    id: "avatar_male_global_02",
    name: "Arthur",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Experience beats rote memorization",
    sloganEn: "Experience beats rote memorization",
    avatarIndex: 21,
    src: "/avatars/avatar_male_global_02.png"
  },
  {
    id: "avatar_female_global_03",
    name: "Nadia",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Curiosity powers every level",
    sloganEn: "Curiosity powers every level",
    avatarIndex: 22,
    src: "/avatars/avatar_female_global_03.png"
  },
  {
    id: "avatar_male_global_04",
    name: "Devon",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Play smart, learn deeper",
    sloganEn: "Play smart, learn deeper",
    avatarIndex: 23,
    src: "/avatars/avatar_male_global_04.png"
  },
  {
    id: "avatar_female_global_05",
    name: "Chloe",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Every scenario builds real skill",
    sloganEn: "Every scenario builds real skill",
    avatarIndex: 24,
    src: "/avatars/avatar_female_global_05.png"
  },
  {
    id: "avatar_child_global_06",
    name: "Leo",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Big discoveries start with play",
    sloganEn: "Big discoveries start with play",
    avatarIndex: 25,
    src: "/avatars/avatar_child_global_06.png"
  },
  {
    id: "avatar_male_global_07",
    name: "Finn",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Turn tough topics into quests",
    sloganEn: "Turn tough topics into quests",
    avatarIndex: 26,
    src: "/avatars/avatar_male_global_07.png"
  },
  {
    id: "avatar_female_global_08",
    name: "Mei",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Practice makes confident decisions",
    sloganEn: "Practice makes confident decisions",
    avatarIndex: 27,
    src: "/avatars/avatar_female_global_08.png"
  },
  {
    id: "avatar_person_global_09",
    name: "Sam",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Test ideas without the risk",
    sloganEn: "Test ideas without the risk",
    avatarIndex: 28,
    src: "/avatars/avatar_person_global_09.png"
  },
  {
    id: "avatar_female_global_10",
    name: "Rosa",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Learning feels better together",
    sloganEn: "Learning feels better together",
    avatarIndex: 29,
    src: "/avatars/avatar_female_global_10.png"
  },
  {
    id: "avatar_female_global_11",
    name: "Zara",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Sharp focus, playful momentum",
    sloganEn: "Sharp focus, playful momentum",
    avatarIndex: 30,
    src: "/avatars/avatar_female_global_11.png"
  },
  {
    id: "avatar_male_global_12",
    name: "Tariq",
    country: "Globe",
    countryCode: "globe",
    flag: "\u{1F30E}",
    locale: "default",
    slogan: "Mastery unlocked one step at a time",
    sloganEn: "Mastery unlocked one step at a time",
    avatarIndex: 31,
    src: "/avatars/avatar_male_global_12.png"
  },
  {
    id: "avatar_female_portuguese_01",
    name: "Beatriz",
    country: "Portugal",
    countryCode: "PT",
    flag: "\u{1F1F5}\u{1F1F9}",
    locale: "pt-PT",
    slogan: "Pronta para aprender!",
    sloganEn: "Ready to learn!",
    avatarIndex: 32,
    src: "/avatars/avatar_female_portuguese_01.png"
  },
  {
    id: "avatar_female_spanish_03",
    name: "Carmen",
    country: "Spain",
    countryCode: "ES",
    flag: "\u{1F1EA}\u{1F1F8}",
    locale: "es-ES",
    slogan: "\xA1Lista para aprender!",
    sloganEn: "Ready to learn!",
    avatarIndex: 33,
    src: "/avatars/avatar_female_spanish_03.png"
  },
  {
    id: "avatar_male_dutch_01",
    name: "Daan",
    country: "Netherlands",
    countryCode: "NL",
    flag: "\u{1F1F3}\u{1F1F1}",
    locale: "nl-NL",
    slogan: "Klaar om te leren!",
    sloganEn: "Ready to learn!",
    avatarIndex: 34,
    src: "/avatars/avatar_male_dutch_01.png"
  },
  {
    id: "avatar_female_greek_01",
    name: "Eleni",
    country: "Greece",
    countryCode: "GR",
    flag: "\u{1F1EC}\u{1F1F7}",
    locale: "el-GR",
    slogan: "\u0388\u03C4\u03BF\u03B9\u03BC\u03B7 \u03BD\u03B1 \u03BC\u03AC\u03B8\u03C9!",
    sloganEn: "Ready to learn!",
    avatarIndex: 35,
    src: "/avatars/avatar_female_greek_01.png"
  },
  {
    id: "avatar_female_swiss_01",
    name: "Lea",
    country: "Switzerland",
    countryCode: "CH",
    flag: "\u{1F1E8}\u{1F1ED}",
    locale: "de-CH",
    slogan: "Bereit zum Lernen!",
    sloganEn: "Ready to learn!",
    avatarIndex: 36,
    src: "/avatars/avatar_female_swiss_01.png"
  }
];

// src/data.ts
var memoji_avatars = memoji_avatars_default;

// src/cdn.ts
var JSDELIVR_CDN_BASE = "https://cdn.jsdelivr.net/gh/wq-org/wq-avatars@main";
var DEFAULT_CDN_BASE = JSDELIVR_CDN_BASE;
function getAvatarImageUrl(src, cdnBase = DEFAULT_CDN_BASE) {
  if (src.startsWith("http://") || src.startsWith("https://")) {
    return src;
  }
  const normalizedBase = cdnBase.replace(/\/$/, "");
  const normalizedSrc = src.startsWith("/") ? src : `/${src}`;
  return `${normalizedBase}${normalizedSrc}`;
}
function withImageUrl(avatar, cdnBase) {
  return {
    ...avatar,
    imageUrl: getAvatarImageUrl(avatar.src, cdnBase)
  };
}

// src/helpers.ts
var avatarById = new Map(
  memoji_avatars.map((a) => [a.id, a])
);
function getAvatar(id) {
  return avatarById.get(id);
}
function getAllAvatars() {
  return memoji_avatars;
}
function getAvatarUrl(id, cdnBase) {
  const avatar = getAvatar(id);
  return avatar ? withImageUrl(avatar, cdnBase) : void 0;
}
function getAvatarUrls(avatars = memoji_avatars, cdnBase) {
  return avatars.map((avatar) => withImageUrl(avatar, cdnBase));
}
function getAvatarsByCountryCode(countryCode, cdnBase) {
  return getAvatarUrls(
    memoji_avatars.filter(
      (avatar) => avatar.countryCode === countryCode
    ),
    cdnBase
  );
}
function getAllAvatarIds() {
  return memoji_avatars.map((a) => a.id);
}
function getRandomAvatar() {
  const randomIndex = Math.floor(Math.random() * memoji_avatars.length);
  return memoji_avatars[randomIndex];
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  DEFAULT_CDN_BASE,
  JSDELIVR_CDN_BASE,
  getAllAvatarIds,
  getAllAvatars,
  getAvatar,
  getAvatarImageUrl,
  getAvatarUrl,
  getAvatarUrls,
  getAvatarsByCountryCode,
  getRandomAvatar,
  memoji_avatars,
  withImageUrl
});
