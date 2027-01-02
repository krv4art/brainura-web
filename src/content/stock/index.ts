// Собрано `node scripts/stock.mjs sync` — руками не править.
import type { Locale } from "@/lib/i18n";
import type { StockSpec, StockText } from "./types";
import { SPEC as b3_spec } from "./b3/spec";
import b3_af from "./b3/af";
import b3_am from "./b3/am";
import b3_ar from "./b3/ar";
import b3_az from "./b3/az";
import b3_be from "./b3/be";
import b3_bg from "./b3/bg";
import b3_bn from "./b3/bn";
import b3_ca from "./b3/ca";
import b3_cs from "./b3/cs";
import b3_da from "./b3/da";
import b3_de from "./b3/de";
import b3_el from "./b3/el";
import b3_en from "./b3/en";
import b3_es from "./b3/es";
import b3_et from "./b3/et";
import b3_eu from "./b3/eu";
import b3_fa from "./b3/fa";
import b3_fi from "./b3/fi";
import b3_fil from "./b3/fil";
import b3_fr from "./b3/fr";
import b3_gl from "./b3/gl";
import b3_gu from "./b3/gu";
import b3_he from "./b3/he";
import b3_hi from "./b3/hi";
import b3_hr from "./b3/hr";
import b3_hu from "./b3/hu";
import b3_hy from "./b3/hy";
import b3_id from "./b3/id";
import b3_is from "./b3/is";
import b3_it from "./b3/it";
import b3_ja from "./b3/ja";
import b3_ka from "./b3/ka";
import b3_kk from "./b3/kk";
import b3_km from "./b3/km";
import b3_kn from "./b3/kn";
import b3_ko from "./b3/ko";
import b3_ky from "./b3/ky";
import b3_lo from "./b3/lo";
import b3_lt from "./b3/lt";
import b3_lv from "./b3/lv";
import b3_mk from "./b3/mk";
import b3_ml from "./b3/ml";
import b3_mn from "./b3/mn";
import b3_mr from "./b3/mr";
import b3_ms from "./b3/ms";
import b3_my from "./b3/my";
import b3_nb from "./b3/nb";
import b3_ne from "./b3/ne";
import b3_nl from "./b3/nl";
import b3_pa from "./b3/pa";
import b3_pl from "./b3/pl";
import b3_pt from "./b3/pt";
import b3_rm from "./b3/rm";
import b3_ro from "./b3/ro";
import b3_ru from "./b3/ru";
import b3_si from "./b3/si";
import b3_sk from "./b3/sk";
import b3_sl from "./b3/sl";
import b3_sq from "./b3/sq";
import b3_sr from "./b3/sr";
import b3_sv from "./b3/sv";
import b3_sw from "./b3/sw";
import b3_ta from "./b3/ta";
import b3_te from "./b3/te";
import b3_tg from "./b3/tg";
import b3_th from "./b3/th";
import b3_tr from "./b3/tr";
import b3_uk from "./b3/uk";
import b3_ur from "./b3/ur";
import b3_uz from "./b3/uz";
import b3_vi from "./b3/vi";
import b3_zh from "./b3/zh";
import b3_zhs from "./b3/zhs";
import b3_zu from "./b3/zu";
import { SPEC as b4_spec } from "./b4/spec";
import b4_af from "./b4/af";
import b4_am from "./b4/am";
import b4_ar from "./b4/ar";
import b4_az from "./b4/az";
import b4_be from "./b4/be";
import b4_bg from "./b4/bg";
import b4_bn from "./b4/bn";
import b4_ca from "./b4/ca";
import b4_cs from "./b4/cs";
import b4_da from "./b4/da";
import b4_de from "./b4/de";
import b4_el from "./b4/el";
import b4_en from "./b4/en";
import b4_es from "./b4/es";
import b4_et from "./b4/et";
import b4_eu from "./b4/eu";
import b4_fa from "./b4/fa";
import b4_fi from "./b4/fi";
import b4_fil from "./b4/fil";
import b4_fr from "./b4/fr";
import b4_gl from "./b4/gl";
import b4_gu from "./b4/gu";
import b4_he from "./b4/he";
import b4_hi from "./b4/hi";
import b4_hr from "./b4/hr";
import b4_hu from "./b4/hu";
import b4_hy from "./b4/hy";
import b4_id from "./b4/id";
import b4_is from "./b4/is";
import b4_it from "./b4/it";
import b4_ja from "./b4/ja";
import b4_ka from "./b4/ka";
import b4_kk from "./b4/kk";
import b4_km from "./b4/km";
import b4_kn from "./b4/kn";
import b4_ko from "./b4/ko";
import b4_ky from "./b4/ky";
import b4_lo from "./b4/lo";
import b4_lt from "./b4/lt";
import b4_lv from "./b4/lv";
import b4_mk from "./b4/mk";
import b4_ml from "./b4/ml";
import b4_mn from "./b4/mn";
import b4_mr from "./b4/mr";
import b4_ms from "./b4/ms";
import b4_my from "./b4/my";
import b4_nb from "./b4/nb";
import b4_ne from "./b4/ne";
import b4_nl from "./b4/nl";
import b4_pa from "./b4/pa";
import b4_pl from "./b4/pl";
import b4_pt from "./b4/pt";
import b4_rm from "./b4/rm";
import b4_ro from "./b4/ro";
import b4_ru from "./b4/ru";
import b4_si from "./b4/si";
import b4_sk from "./b4/sk";
import b4_sl from "./b4/sl";
import b4_sq from "./b4/sq";
import b4_sr from "./b4/sr";
import b4_sv from "./b4/sv";
import b4_sw from "./b4/sw";
import b4_ta from "./b4/ta";
import b4_te from "./b4/te";
import b4_tg from "./b4/tg";
import b4_th from "./b4/th";
import b4_tr from "./b4/tr";
import b4_uk from "./b4/uk";
import b4_ur from "./b4/ur";
import b4_uz from "./b4/uz";
import b4_vi from "./b4/vi";
import b4_zh from "./b4/zh";
import b4_zhs from "./b4/zhs";
import b4_zu from "./b4/zu";
import { SPEC as b5_spec } from "./b5/spec";
import b5_af from "./b5/af";
import b5_am from "./b5/am";
import b5_ar from "./b5/ar";
import b5_az from "./b5/az";
import b5_be from "./b5/be";
import b5_bg from "./b5/bg";
import b5_bn from "./b5/bn";
import b5_ca from "./b5/ca";
import b5_cs from "./b5/cs";
import b5_da from "./b5/da";
import b5_de from "./b5/de";
import b5_el from "./b5/el";
import b5_en from "./b5/en";
import b5_es from "./b5/es";
import b5_et from "./b5/et";
import b5_eu from "./b5/eu";
import b5_fa from "./b5/fa";
import b5_fi from "./b5/fi";
import b5_fil from "./b5/fil";
import b5_fr from "./b5/fr";
import b5_gl from "./b5/gl";
import b5_gu from "./b5/gu";
import b5_he from "./b5/he";
import b5_hi from "./b5/hi";
import b5_hr from "./b5/hr";
import b5_hu from "./b5/hu";
import b5_hy from "./b5/hy";
import b5_id from "./b5/id";
import b5_is from "./b5/is";
import b5_it from "./b5/it";
import b5_ja from "./b5/ja";
import b5_ka from "./b5/ka";
import b5_kk from "./b5/kk";
import b5_km from "./b5/km";
import b5_kn from "./b5/kn";
import b5_ko from "./b5/ko";
import b5_ky from "./b5/ky";
import b5_lo from "./b5/lo";
import b5_lt from "./b5/lt";
import b5_lv from "./b5/lv";
import b5_mk from "./b5/mk";
import b5_ml from "./b5/ml";
import b5_mn from "./b5/mn";
import b5_mr from "./b5/mr";
import b5_ms from "./b5/ms";
import b5_my from "./b5/my";
import b5_nb from "./b5/nb";
import b5_ne from "./b5/ne";
import b5_nl from "./b5/nl";
import b5_pa from "./b5/pa";
import b5_pl from "./b5/pl";
import b5_pt from "./b5/pt";
import b5_rm from "./b5/rm";
import b5_ro from "./b5/ro";
import b5_ru from "./b5/ru";
import b5_si from "./b5/si";
import b5_sk from "./b5/sk";
import b5_sl from "./b5/sl";
import b5_sq from "./b5/sq";
import b5_sr from "./b5/sr";
import b5_sv from "./b5/sv";
import b5_sw from "./b5/sw";
import b5_ta from "./b5/ta";
import b5_te from "./b5/te";
import b5_tg from "./b5/tg";
import b5_th from "./b5/th";
import b5_tr from "./b5/tr";
import b5_uk from "./b5/uk";
import b5_ur from "./b5/ur";
import b5_uz from "./b5/uz";
import b5_vi from "./b5/vi";
import b5_zh from "./b5/zh";
import b5_zhs from "./b5/zhs";
import b5_zu from "./b5/zu";
import { SPEC as b6_spec } from "./b6/spec";
import b6_ar from "./b6/ar";
import b6_bg from "./b6/bg";
import b6_bn from "./b6/bn";
import b6_ca from "./b6/ca";
import b6_cs from "./b6/cs";
import b6_da from "./b6/da";
import b6_de from "./b6/de";
import b6_el from "./b6/el";
import b6_en from "./b6/en";
import b6_es from "./b6/es";
import b6_et from "./b6/et";
import b6_fa from "./b6/fa";
import b6_fi from "./b6/fi";
import b6_fil from "./b6/fil";
import b6_fr from "./b6/fr";
import b6_gu from "./b6/gu";
import b6_he from "./b6/he";
import b6_hi from "./b6/hi";
import b6_hr from "./b6/hr";
import b6_hu from "./b6/hu";
import b6_id from "./b6/id";
import b6_it from "./b6/it";
import b6_ja from "./b6/ja";
import b6_kn from "./b6/kn";
import b6_lt from "./b6/lt";
import b6_lv from "./b6/lv";
import b6_ml from "./b6/ml";
import b6_mr from "./b6/mr";
import b6_ms from "./b6/ms";
import b6_nb from "./b6/nb";
import b6_ne from "./b6/ne";
import b6_nl from "./b6/nl";
import b6_pl from "./b6/pl";
import b6_pt from "./b6/pt";
import b6_ro from "./b6/ro";
import b6_ru from "./b6/ru";
import b6_sk from "./b6/sk";
import b6_sl from "./b6/sl";
import b6_sr from "./b6/sr";
import b6_sv from "./b6/sv";
import b6_ta from "./b6/ta";
import b6_te from "./b6/te";
import b6_th from "./b6/th";
import b6_tr from "./b6/tr";
import b6_uk from "./b6/uk";
import b6_ur from "./b6/ur";
import b6_vi from "./b6/vi";
import { SPEC as b7_spec } from "./b7/spec";
import b7_ar from "./b7/ar";
import b7_bg from "./b7/bg";
import b7_bn from "./b7/bn";
import b7_ca from "./b7/ca";
import b7_cs from "./b7/cs";
import b7_da from "./b7/da";
import b7_de from "./b7/de";
import b7_el from "./b7/el";
import b7_en from "./b7/en";
import b7_es from "./b7/es";
import b7_et from "./b7/et";
import b7_fa from "./b7/fa";
import b7_fi from "./b7/fi";
import b7_fil from "./b7/fil";
import b7_fr from "./b7/fr";
import b7_he from "./b7/he";
import b7_hi from "./b7/hi";
import b7_hr from "./b7/hr";
import b7_hu from "./b7/hu";
import b7_id from "./b7/id";
import b7_it from "./b7/it";
import b7_ja from "./b7/ja";
import b7_lt from "./b7/lt";
import b7_lv from "./b7/lv";
import b7_mr from "./b7/mr";
import b7_ms from "./b7/ms";
import b7_nb from "./b7/nb";
import b7_ne from "./b7/ne";
import b7_nl from "./b7/nl";
import b7_pl from "./b7/pl";
import b7_pt from "./b7/pt";
import b7_ro from "./b7/ro";
import b7_ru from "./b7/ru";
import b7_sk from "./b7/sk";
import b7_sl from "./b7/sl";
import b7_sr from "./b7/sr";
import b7_sv from "./b7/sv";
import b7_tr from "./b7/tr";
import b7_uk from "./b7/uk";
import b7_ur from "./b7/ur";
import b7_vi from "./b7/vi";

export const SPECS: StockSpec[] = [...b3_spec, ...b4_spec, ...b5_spec, ...b6_spec, ...b7_spec];

export const TEXTS: Partial<Record<Locale, Partial<Record<string, StockText>>>> = {
  en: { ...b3_en, ...b4_en, ...b5_en, ...b6_en, ...b7_en },
  ru: { ...b3_ru, ...b4_ru, ...b5_ru, ...b6_ru, ...b7_ru },
  uk: { ...b3_uk, ...b4_uk, ...b5_uk, ...b6_uk, ...b7_uk },
  de: { ...b3_de, ...b4_de, ...b5_de, ...b6_de, ...b7_de },
  es: { ...b3_es, ...b4_es, ...b5_es, ...b6_es, ...b7_es },
  pt: { ...b3_pt, ...b4_pt, ...b5_pt, ...b6_pt, ...b7_pt },
  it: { ...b3_it, ...b4_it, ...b5_it, ...b6_it, ...b7_it },
  fr: { ...b3_fr, ...b4_fr, ...b5_fr, ...b6_fr, ...b7_fr },
  pl: { ...b3_pl, ...b4_pl, ...b5_pl, ...b6_pl, ...b7_pl },
  nl: { ...b3_nl, ...b4_nl, ...b5_nl, ...b6_nl, ...b7_nl },
  ja: { ...b3_ja, ...b4_ja, ...b5_ja, ...b6_ja, ...b7_ja },
  tr: { ...b3_tr, ...b4_tr, ...b5_tr, ...b6_tr, ...b7_tr },
  cs: { ...b3_cs, ...b4_cs, ...b5_cs, ...b6_cs, ...b7_cs },
  sv: { ...b3_sv, ...b4_sv, ...b5_sv, ...b6_sv, ...b7_sv },
  ro: { ...b3_ro, ...b4_ro, ...b5_ro, ...b6_ro, ...b7_ro },
  hu: { ...b3_hu, ...b4_hu, ...b5_hu, ...b6_hu, ...b7_hu },
  el: { ...b3_el, ...b4_el, ...b5_el, ...b6_el, ...b7_el },
  id: { ...b3_id, ...b4_id, ...b5_id, ...b6_id, ...b7_id },
  vi: { ...b3_vi, ...b4_vi, ...b5_vi, ...b6_vi, ...b7_vi },
  da: { ...b3_da, ...b4_da, ...b5_da, ...b6_da, ...b7_da },
  nb: { ...b3_nb, ...b4_nb, ...b5_nb, ...b6_nb, ...b7_nb },
  fi: { ...b3_fi, ...b4_fi, ...b5_fi, ...b6_fi, ...b7_fi },
  sk: { ...b3_sk, ...b4_sk, ...b5_sk, ...b6_sk, ...b7_sk },
  hr: { ...b3_hr, ...b4_hr, ...b5_hr, ...b6_hr, ...b7_hr },
  bg: { ...b3_bg, ...b4_bg, ...b5_bg, ...b6_bg, ...b7_bg },
  sr: { ...b3_sr, ...b4_sr, ...b5_sr, ...b6_sr, ...b7_sr },
  sl: { ...b3_sl, ...b4_sl, ...b5_sl, ...b6_sl, ...b7_sl },
  lt: { ...b3_lt, ...b4_lt, ...b5_lt, ...b6_lt, ...b7_lt },
  lv: { ...b3_lv, ...b4_lv, ...b5_lv, ...b6_lv, ...b7_lv },
  et: { ...b3_et, ...b4_et, ...b5_et, ...b6_et, ...b7_et },
  ms: { ...b3_ms, ...b4_ms, ...b5_ms, ...b6_ms, ...b7_ms },
  ar: { ...b3_ar, ...b4_ar, ...b5_ar, ...b6_ar, ...b7_ar },
  fil: { ...b3_fil, ...b4_fil, ...b5_fil, ...b6_fil, ...b7_fil },
  ca: { ...b3_ca, ...b4_ca, ...b5_ca, ...b6_ca, ...b7_ca },
  he: { ...b3_he, ...b4_he, ...b5_he, ...b6_he, ...b7_he },
  fa: { ...b3_fa, ...b4_fa, ...b5_fa, ...b6_fa, ...b7_fa },
  ur: { ...b3_ur, ...b4_ur, ...b5_ur, ...b6_ur, ...b7_ur },
  hi: { ...b3_hi, ...b4_hi, ...b5_hi, ...b6_hi, ...b7_hi },
  mr: { ...b3_mr, ...b4_mr, ...b5_mr, ...b6_mr, ...b7_mr },
  ne: { ...b3_ne, ...b4_ne, ...b5_ne, ...b6_ne, ...b7_ne },
  bn: { ...b3_bn, ...b4_bn, ...b5_bn, ...b6_bn, ...b7_bn },
  ta: { ...b3_ta, ...b4_ta, ...b5_ta, ...b6_ta },
  te: { ...b3_te, ...b4_te, ...b5_te, ...b6_te },
  gu: { ...b3_gu, ...b4_gu, ...b5_gu, ...b6_gu },
  kn: { ...b3_kn, ...b4_kn, ...b5_kn, ...b6_kn },
  ml: { ...b3_ml, ...b4_ml, ...b5_ml, ...b6_ml },
  th: { ...b3_th, ...b4_th, ...b5_th, ...b6_th },
  ko: { ...b3_ko, ...b4_ko, ...b5_ko },
  pa: { ...b3_pa, ...b4_pa, ...b5_pa },
  km: { ...b3_km, ...b4_km, ...b5_km },
  si: { ...b3_si, ...b4_si, ...b5_si },
  ky: { ...b3_ky, ...b4_ky, ...b5_ky },
  my: { ...b3_my, ...b4_my, ...b5_my },
  az: { ...b3_az, ...b4_az, ...b5_az },
  be: { ...b3_be, ...b4_be, ...b5_be },
  uz: { ...b3_uz, ...b4_uz, ...b5_uz },
  kk: { ...b3_kk, ...b4_kk, ...b5_kk },
  tg: { ...b3_tg, ...b4_tg, ...b5_tg },
  zh: { ...b3_zh, ...b4_zh, ...b5_zh },
  zhs: { ...b3_zhs, ...b4_zhs, ...b5_zhs },
  is: { ...b3_is, ...b4_is, ...b5_is },
  hy: { ...b3_hy, ...b4_hy, ...b5_hy },
  ka: { ...b3_ka, ...b4_ka, ...b5_ka },
  sw: { ...b3_sw, ...b4_sw, ...b5_sw },
  sq: { ...b3_sq, ...b4_sq, ...b5_sq },
  af: { ...b3_af, ...b4_af, ...b5_af },
  rm: { ...b3_rm, ...b4_rm, ...b5_rm },
  mk: { ...b3_mk, ...b4_mk, ...b5_mk },
  mn: { ...b3_mn, ...b4_mn, ...b5_mn },
  eu: { ...b3_eu, ...b4_eu, ...b5_eu },
  gl: { ...b3_gl, ...b4_gl, ...b5_gl },
  am: { ...b3_am, ...b4_am, ...b5_am },
  zu: { ...b3_zu, ...b4_zu, ...b5_zu },
  lo: { ...b3_lo, ...b4_lo, ...b5_lo },
};
