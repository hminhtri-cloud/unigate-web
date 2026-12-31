import {comparableAnnualTuition} from './domain.mjs';
import {estimatedAnnualTuition} from './programme-facts.mjs';
import {northVnuTechTuitionRanges} from '../data/north-vnu-tech-2026.mjs';
import {northEconLawTuitionRanges} from '../data/north-econ-law-dip-2026.mjs';
import {northHealthEduEngTuitionRanges} from '../data/north-health-edu-eng-2026.mjs';
import {northRegionsPrivateTuitionRanges} from '../data/north-regions-private-2026.mjs';
import {centralDanangTuitionRanges} from '../data/central-danang-2026.mjs';
import {centralHueNorthTuitionRanges} from '../data/central-hue-northcentral-2026.mjs';
import {centralSouthHighlandsTuitionRanges} from '../data/central-southcentral-highlands-2026.mjs';
import {nwNorthVnuSpecTuitionRanges} from '../data/nw-north-vnu-spec-2026.mjs';
import {nwNorthArtsPrivTuitionRanges} from '../data/nw-north-arts-sports-priv-2026.mjs';
import {nwNorthProvincesTuitionRanges} from '../data/nw-north-provinces-2026.mjs';
import {nwPoliceMilitaryTuitionRanges} from '../data/nw-police-military-2026.mjs';
import {nwCentralExtraTuitionRanges} from '../data/nw-central-extra-2026.mjs';
import {nwSouthExtraTuitionRanges} from '../data/nw-south-extra-2026.mjs';
import {nwPoliceMilitaryCompleteTuitionRanges} from '../data/nw-police-military-complete-2026.mjs';

// Reference annual tuition ranges (million VND/year) for major Southern universities/colleges
// compiled from 2025–2026 published tuition schedules. Used as a concise school-level overview;
// always verify exact cohort/programme fees on each school's official portal.
export const SCHOOL_TUITION_RANGES={
  UIT:{min:42,max:42,label:'~42 triệu/năm (tham khảo)'},
  HCMUT:{min:31.5,max:31.5,label:'~31,5 triệu/năm (CT tiêu chuẩn)'},
  HCMUS:{min:32,max:65,label:'32 – 65 triệu/năm'},
  IU:{min:50,max:60,label:'50 – 60 triệu/năm (chương trình IU)'},
  UEL:{min:35.8,max:35.8,label:'~35,8 triệu/năm (CT tiếng Việt)'},
  USSH:{min:16.7,max:29.8,label:'16,7 – 29,8 triệu/năm (tham khảo 2025–2026)'},
  UHS:{min:55,max:80,label:'55 – 80 triệu/năm (tham khảo)'},
  AGU:{min:10,max:15,label:'10 – 15 triệu/năm (SP được hỗ trợ)'},
  UEH:{min:33,max:60,label:'33 – 60 triệu/năm (chuẩn & tiếng Anh)'},
  UMP:{min:48,max:90,label:'48 – 90 triệu/năm'},
  HCMUE:{min:14,max:16,label:'Miễn học phí ngành SP · 14 – 16 triệu/năm ngoài SP'},
  HCMUTE:{min:32.5,max:62,label:'32,5 – 62 triệu/năm (đại trà & CLC)'},
  ULAW:{min:35,max:48,label:'35 – 48 triệu/năm (ước tính theo tín chỉ)'},
  NLU:{min:19,max:44,label:'19 – 44 triệu/năm (đại trà & tiên tiến)'},
  UFM:{min:30,max:30,label:'~30 triệu/năm (CT chuẩn)'},
  UAH:{min:28,max:36,label:'28 – 36 triệu/năm (ước tính theo tín chỉ)'},
  OU:{min:26.5,max:32,label:'26,5 – 32 triệu/năm (CT chuẩn)'},
  HUTECH:{min:66,max:68,label:'~66 – 68 triệu/năm (4 đợt/năm)'},
  TDTU:{min:31.3,max:36.6,label:'31,3 – 36,6 triệu/năm (CT tiêu chuẩn)'},
  HUB:{min:25.5,max:26,label:'~25,5 triệu/năm (CT chuẩn)'},
  SGU:{min:22,max:41,label:'22 – 41 triệu/năm (quy đổi từ toàn khóa)'},
  IUH:{min:32,max:54,label:'32 – 34 triệu/năm (Dược ~50–54 triệu)'},
  'PTIT-HCM':{min:29.6,max:55,label:'29,6 – 55 triệu/năm (đại trà & CLC)'},
  UTC2:{min:18,max:25,label:'18 – 25 triệu/năm (tham khảo)'},
  UTH:{min:18,max:28,label:'18 – 28 triệu/năm (tham khảo)'},
  HUIT:{min:28,max:35,label:'28 – 35 triệu/năm (tham khảo)'},
  HSU:{min:45,max:85,label:'45 – 85 triệu/năm'},
  VLU:{min:65,max:72,label:'65 – 72 triệu/năm (CT tiêu chuẩn)'},
  UEF:{min:80,max:88,label:'80 – 88 triệu/năm (đã gồm tiếng Anh)'},
  HUFLIT:{min:28,max:42,label:'28 – 42 triệu/năm (theo tín chỉ)'},
  NTTU:{min:37,max:60,label:'37 – 60 triệu/năm (Y/RHM mức riêng)'},
  GDU:{min:27,max:30,label:'27 – 30 triệu/năm (CT đại trà)'},
  HIU:{min:55,max:75,label:'55 – 75 triệu/năm (khối sức khỏe riêng)'},
  'FPT-HCM':{min:94,max:95,label:'~94 – 95 triệu/năm (3 học kỳ/năm)'},
  'RMIT-SGS':{min:375,max:390,label:'375 – 390 triệu/năm'},
  CTU:{min:19,max:30,label:'19 – 30 triệu/năm (đại trà; CLC ~44 triệu)'},
  CTUMP:{min:50.1,max:64.1,label:'50,1 – 64,1 triệu/năm (tùy ngành sức khỏe)'},
  TVU:{min:12,max:20,label:'12 – 20 triệu/năm (Sức khỏe 35 – 60 triệu)'},
  DTHU:{min:14,max:18,label:'14 – 18 triệu/năm (SP được hỗ trợ)'},
  TGU:{min:14,max:18,label:'14 – 18 triệu/năm (tham khảo)'},
  VGU:{min:80,max:90,label:'~80 – 90 triệu/năm (tham khảo)'},
  FTU2:{min:25,max:45,label:'25 – 45 triệu/năm (chuẩn & CLC)'},
  PNTU:{min:41,max:55,label:'41 – 55 triệu/năm (tham khảo)'},
  VHU:{min:35,max:45,label:'35 – 45 triệu/năm (tham khảo)'},
  STU:{min:34,max:42,label:'34 – 42 triệu/năm (tham khảo)'},
  // Public specialized / Southern universities (verified 2025–2026)
  HCMUNRE:{min:23,max:29.6,label:'23 – 29,6 triệu/năm (tham khảo 2025–2026)',source:'https://vietjack.com/'},
  HCMUC:{min:20,max:20,label:'~20 triệu/năm (CT đại trà 2025–2026)',source:'https://giaoduc.net.vn/'},
  HCMUFA:{min:15.2,max:15.2,label:'~15,2 triệu/năm (SP Mỹ thuật được hỗ trợ)',source:'https://vietjack.com/'},
  ULSA2:{min:15.4,max:20.1,label:'~17,9 triệu/năm (513 – 669 nghìn/tín chỉ)',source:'https://vietjack.com/'},
  UPES:{min:16.9,max:16.9,label:'Miễn học phí ngành SP · ~16,9 triệu/năm ngoài SP',source:'https://vietjack.com/'},
  VAA:{min:29.4,max:44.4,label:'29,4 – 44,4 triệu/năm (tùy ngành)',source:'https://tienphong.vn/'},
  USH:{min:10.6,max:19.1,label:'10,6 – 19,1 triệu/năm (SP được hỗ trợ)',source:'https://laodong.vn/'},
  TLUS:{min:16,max:18,label:'16 – 18 triệu/năm (tính theo tín chỉ)',source:'https://cellphones.com.vn/'},
  TDMU:{min:25.6,max:31.3,label:'25,6 – 31,3 triệu/năm (760 – 925 nghìn/TC)',source:'https://tdmu.edu.vn/'},
  DNU:{min:11.9,max:13.5,label:'11,9 – 13,5 triệu/năm (SP được hỗ trợ)',source:'https://truongvietnam.net/'},
  BLU:{min:12,max:17.5,label:'12 – 17,5 triệu/năm (SP được hỗ trợ)',source:'https://blu.edu.vn/'},
  VLUTE:{min:20,max:24,label:'20 – 24 triệu/năm (CT đại trà)',source:'https://vietjack.com/'},
  MTU:{min:12.6,max:15,label:'12,6 – 15 triệu/năm (463 – 493 nghìn/TC)',source:'https://mtu.edu.vn/'},
  CTUT:{min:20,max:28,label:'20 – 28 triệu/năm (tính theo tín chỉ)',source:'https://ctuet.edu.vn/'},
  VNUF2:{min:15,max:19,label:'15 – 19 triệu/năm (450 – 550 nghìn/TC)',source:'https://vnuf2.edu.vn/'},
  HCMCONS:{min:15.2,max:15.2,label:'15,2 triệu/năm (bậc ĐH chính quy)',source:'https://gf.edu.vn/'},
  SKDA:{min:15.2,max:15.2,label:'15,2 triệu/năm (bậc ĐH chính quy)',source:'https://vietjack.com/'},
  PVU:{min:16.4,max:18,label:'~16,4 – 18 triệu/năm (hệ đại trà công lập)',source:'https://vietjack.com/'},
  TDNU:{min:18.5,max:20,label:'Miễn 100% hệ quân sự · 18,5 – 20 triệu/năm hệ dân sự',source:'https://dantri.com.vn/'},
  ANND:{min:0,max:0,label:'Miễn 100% học phí (NĐ 238/2025)',source:'https://chinhphu.vn/'},
  HVC:{min:36.1,max:39.6,label:'36,1 – 39,6 triệu/năm (theo ngành 2025–2026)',source:'https://unizone.edu.vn/'},
  'VYA-HCM':{min:14,max:16,label:'14 – 16 triệu/năm (tham khảo)',source:'https://baodanang.vn/'},
  // Private Southern universities (verified 2025–2026)
  LHU:{min:33,max:49,label:'33 – 49 triệu/năm (ổn định toàn khóa)',source:'https://lhu.edu.vn/'},
  BDU:{min:23,max:27,label:'23 – 27 triệu/năm (ổn định toàn khóa)',source:'https://bdu.edu.vn/'},
  MKU:{min:16,max:37.5,label:'16 – 37,5 triệu/năm (Y/RHM 60 – 78 triệu)',source:'https://thanhnien.vn/'},
  SIU:{min:55,max:145,label:'55 – 72 triệu/năm (CT tiếng Anh 130 – 145 triệu)',source:'https://siu.edu.vn/'},
  UMT:{min:64,max:72,label:'64 – 72 triệu/năm (ổn định toàn khóa)',source:'https://umt.edu.vn/'},
  DHV:{min:37.5,max:37.5,label:'~37,5 triệu/năm (ổn định toàn khóa)',source:'https://vietjack.com/'},
  EIU:{min:18,max:52,label:'18 – 52 triệu/năm (ổn định toàn khóa)',source:'https://laodong.vn/'},
  BETU:{min:14.9,max:16,label:'14,9 – 16 triệu/năm (CT đại trà)',source:'https://vietjack.com/'},
  BVU:{min:28.5,max:31.6,label:'28,5 – 31,6 triệu/năm (ổn định toàn khóa)',source:'https://bvu.edu.vn/'},
  // HCM public & private colleges (verified 2025–2026)
  CTTC:{min:14,max:18,label:'14 – 18 triệu/năm (Kinh tế ~14 triệu)',source:'https://caothang.edu.vn/'},
  LTTC:{min:9,max:14,label:'9 – 14 triệu/năm (300 – 388 nghìn/TC)',source:'https://lttc.edu.vn/'},
  TDC:{min:13,max:17,label:'13 – 17 triệu/năm (ngành độc hại giảm 70%)',source:'https://ai-hay.vn/'},
  HITC:{min:15,max:20,label:'15 – 20 triệu/năm (ngành độc hại giảm 70%)',source:'https://hitu.edu.vn/'},
  COFER:{min:12.8,max:15,label:'~12,8 – 15 triệu/năm (hệ CLC riêng)',source:'https://cofer.edu.vn/'},
  HCE:{min:13.8,max:16,label:'13,8 – 16 triệu/năm (~465 nghìn/TC)',source:'https://kthcm.edu.vn/'},
  HOTEC:{min:10.5,max:13.5,label:'10,5 – 13,5 triệu/năm (350 – 450 nghìn/TC)',source:'https://ktkthcm.edu.vn/'},
  HVCT:{min:13,max:15.6,label:'13 – 15,6 triệu/năm (ngành độc hại giảm 70% còn ~6,2 triệu)',source:'https://hvct.edu.vn/'},
  HCMCT:{min:13,max:17.4,label:'13 – 17,4 triệu/năm (ngành độc hại giảm 70%)',source:'https://hcmct.edu.vn/'},
  CTC3:{min:9.8,max:11,label:'9,8 – 11 triệu/năm (ngành độc hại giảm 70% còn ~5,9 – 6,1 triệu)',source:'https://cvct3.edu.vn/'},
  DLSG:{min:24,max:28,label:'24 – 28 triệu/năm (tham khảo 5 HK/2,5 năm)',source:'https://dulichsaigon.edu.vn/'},
  SAIGONACT:{min:19,max:24,label:'19 – 24 triệu/năm (ổn định toàn khóa)',source:'https://saigonact.edu.vn/'},
  CVN:{min:8,max:10,label:'8 – 10 triệu/năm (khung công lập)',source:'https://thanhnien.vn/'},
  VOVC:{min:10,max:13.5,label:'10 – 13,5 triệu/năm (378 – 450 nghìn/TC)',source:'https://vov.edu.vn/'},
  NCEHCM:{min:13.6,max:16,label:'13,6 – 16 triệu/năm (SP Mầm non được hỗ trợ)',source:'https://ncehcm.edu.vn/'},
  ITC:{min:13.5,max:16,label:'13,5 – 16 triệu/năm (450 – 495 nghìn/TC)',source:'https://itc.edu.vn/'},
  YDSG:{min:15.5,max:15.5,label:'~15,5 triệu/năm (1,55 triệu/tháng)',source:'https://cdyduocsaigon.edu.vn/'},
  HONGDUC:{min:19,max:24,label:'19 – 24 triệu/năm (9,5 – 12 triệu/HK)',source:'https://hongduccollege.edu.vn/'},
  VIENDONG:{min:14.1,max:20.1,label:'14,1 – 20,1 triệu/năm (470 – 670 nghìn/TC)',source:'https://viendong.edu.vn/'},
  DVSG:{min:12.9,max:15,label:'~12,9 – 15 triệu/năm (ngành sức khỏe hỗ trợ 70%)',source:'https://daivietsaigon.edu.vn/'},
  NSG:{min:11.2,max:16.8,label:'11,2 – 16,8 triệu/năm (ngành giảm 70% còn 7,2 – 8,4 triệu)',source:'https://namsaigon.edu.vn/'},
  BACHNGHE:{min:7.8,max:9.4,label:'7,8 – 9,4 triệu/năm (nhiều ngành giảm 70%)',source:'https://bachnghehcm.edu.vn/'},
  BKC:{min:14,max:21.6,label:'14 – 21,6 triệu/năm (460 – 600 nghìn/TC)',source:'https://bkc.edu.vn/'},
  'FPOLY-HCM':{min:37.2,max:39.9,label:'37,2 – 39,9 triệu/năm (3 học kỳ/năm)',source:'https://fpt.edu.vn/'},
  ...northVnuTechTuitionRanges,
  ...northEconLawTuitionRanges,
  ...northHealthEduEngTuitionRanges,
  ...northRegionsPrivateTuitionRanges,
  ...centralDanangTuitionRanges,
  ...centralHueNorthTuitionRanges,
  ...centralSouthHighlandsTuitionRanges,
  ...nwNorthVnuSpecTuitionRanges,
  ...nwNorthArtsPrivTuitionRanges,
  ...nwNorthProvincesTuitionRanges,
  ...nwPoliceMilitaryTuitionRanges,
  ...nwCentralExtraTuitionRanges,
  ...nwSouthExtraTuitionRanges,
  ...nwPoliceMilitaryCompleteTuitionRanges,
};

function fmtMillion(vnd){
  const m=Math.round((vnd/1_000_000)*10)/10;
  return m.toLocaleString('vi-VN',{maximumFractionDigits:1});
}

export function getSchoolAnnualTuitionSummary(university,programs=[]){
  const values=[];
  for(const m of programs){
    const annual=comparableAnnualTuition(m);
    if(annual!=null&&annual>0){values.push(annual);continue;}
    const est=estimatedAnnualTuition(m);
    if(est?.min>0)values.push(est.min);
    if(est?.max>0)values.push(est.max);
  }
  if(values.length){
    const min=Math.min(...values);
    const max=Math.max(...values);
    return min===max
      ?`Học phí: ~${fmtMillion(min)} triệu/năm`
      :`Học phí: ${fmtMillion(min)} – ${fmtMillion(max)} triệu/năm`;
  }
  const ref=SCHOOL_TUITION_RANGES[university?.id];
  if(ref)return `Học phí tham khảo: ${ref.label}`;
  return null;
}
