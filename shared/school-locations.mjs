import {northVnuTechLocations} from '../data/north-vnu-tech-2026.mjs';
import {northEconLawLocations} from '../data/north-econ-law-dip-2026.mjs';
import {northHealthEduEngLocations} from '../data/north-health-edu-eng-2026.mjs';
import {northRegionsPrivateLocations} from '../data/north-regions-private-2026.mjs';
import {centralDanangLocations} from '../data/central-danang-2026.mjs';
import {centralHueNorthLocations} from '../data/central-hue-northcentral-2026.mjs';
import {centralSouthHighlandsLocations} from '../data/central-southcentral-highlands-2026.mjs';
import {nwNorthVnuSpecLocations} from '../data/nw-north-vnu-spec-2026.mjs';
import {nwNorthArtsPrivLocations} from '../data/nw-north-arts-sports-priv-2026.mjs';
import {nwNorthProvincesLocations} from '../data/nw-north-provinces-2026.mjs';
import {nwPoliceMilitaryLocations} from '../data/nw-police-military-2026.mjs';
import {nwCentralExtraLocations} from '../data/nw-central-extra-2026.mjs';
import {nwSouthExtraLocations} from '../data/nw-south-extra-2026.mjs';
import {nwPoliceMilitaryCompleteLocations} from '../data/nw-police-military-complete-2026.mjs';

// Real campus coordinates for Vietnam universities & colleges (North – Central – South) in UniGate.
// Supports multiple distant campuses per university (e.g. HCMUT Q.10 + Làng ĐH Thủ Đức).
export const SCHOOL_CLUSTERS={
  // Miền Bắc
  'hanoi-caugiay':{label:'Hà Nội · Cầu Giấy & ĐHQG-HN',lat:21.038,lng:105.783},
  'hanoi-bachkhoa':{label:'Hà Nội · Hai Bà Trưng (Bách – Kinh – Xây)',lat:21.004,lng:105.843},
  'hanoi-dongda':{label:'Hà Nội · Đống Đa & Ba Đình',lat:21.015,lng:105.820},
  'hanoi-hadong':{label:'Hà Nội · Thanh Xuân & Hà Đông',lat:20.980,lng:105.787},
  'hanoi-longbien':{label:'Hà Nội · Gia Lâm & Long Biên',lat:21.006,lng:105.932},
  'hanoi-hoalac':{label:'Hà Nội · Hòa Lạc & Sơn Tây',lat:21.013,lng:105.527},
  'haiphong':{label:'TP. Hải Phòng',lat:20.844,lng:106.688},
  'thainguyen':{label:'Thái Nguyên (ĐH Thái Nguyên)',lat:21.585,lng:105.815},
  'vinhphuc':{label:'Vĩnh Phúc',lat:21.258,lng:105.724},
  'thaibinh':{label:'Thái Bình',lat:20.446,lng:106.342},
  'quangninh':{label:'Quảng Ninh (Hạ Long – Uông Bí)',lat:21.034,lng:106.774},
  'bacninh':{label:'Bắc Ninh',lat:21.178,lng:106.071},
  'bacgiang':{label:'Bắc Giang',lat:21.273,lng:106.195},
  'haiduong':{label:'Hải Dương',lat:20.937,lng:106.314},
  'hungyen':{label:'Hưng Yên',lat:20.935,lng:105.948},
  'namdinh':{label:'Nam Định',lat:20.434,lng:106.174},
  'ninhbinh':{label:'Ninh Bình',lat:20.251,lng:105.974},
  'phutho':{label:'Phú Thọ (Việt Trì)',lat:21.323,lng:105.402},
  'sonla':{label:'Sơn La (Tây Bắc)',lat:21.325,lng:103.919},
  'tuyenquang':{label:'Tuyên Quang',lat:21.823,lng:105.214},
  // Miền Trung & Tây Nguyên
  'thanhhoa':{label:'Thanh Hóa',lat:19.776,lng:105.781},
  'nghean':{label:'Nghệ An (TP. Vinh)',lat:18.659,lng:105.695},
  'hatinh':{label:'Hà Tĩnh',lat:18.335,lng:105.902},
  'quangbinh':{label:'Quảng Bình (Đồng Hới)',lat:17.469,lng:106.622},
  'hue':{label:'TP. Huế (Đại học Huế)',lat:16.463,lng:107.590},
  'danang':{label:'TP. Đà Nẵng (Đại học Đà Nẵng)',lat:16.054,lng:108.202},
  'quangnam':{label:'Quảng Nam (Tam Kỳ)',lat:15.573,lng:108.474},
  'quangngai':{label:'Quảng Ngãi',lat:15.119,lng:108.803},
  'binhdinh':{label:'Bình Định (Quy Nhơn)',lat:13.759,lng:109.218},
  'phuyen':{label:'Phú Yên (Tuy Hòa)',lat:13.095,lng:109.318},
  'khanhhoa':{label:'Khánh Hòa (Nha Trang)',lat:12.268,lng:109.202},
  'binhthuan':{label:'Bình Thuận (Phan Thiết)',lat:10.941,lng:108.165},
  'kontum':{label:'Kon Tum (Tây Nguyên)',lat:14.354,lng:108.008},
  'lamdong':{label:'Lâm Đồng (Đà Lạt)',lat:11.955,lng:108.444},
  'taynguyen':{label:'Đắk Lắk (Buôn Ma Thuột)',lat:12.654,lng:108.023},
  // Miền Nam
  'longan':{label:'Long An',lat:10.536,lng:106.413},
  'haugiang':{label:'Hậu Giang',lat:9.936,lng:105.667},
  'kiengiang':{label:'Kiên Giang (Rạch Giá)',lat:9.934,lng:105.134},
  'thuduc-vnu':{label:'Làng ĐH Quốc gia & TP. Thủ Đức',lat:10.870,lng:106.795},
  'hcm-center':{label:'Trung tâm TP.HCM (Q.1, Q.3, Q.5, Q.10)',lat:10.773,lng:106.682},
  'hcm-binhthanh':{label:'Bình Thạnh & Phú Nhuận',lat:10.803,lng:106.706},
  'hcm-govap':{label:'Gò Vấp & Quận 12',lat:10.838,lng:106.670},
  'hcm-tanbinh':{label:'Tân Bình & Tân Phú',lat:10.795,lng:106.640},
  'hcm-south':{label:'Nam Sài Gòn (Q.4, Q.7, Q.8, Bình Chánh, Nhà Bè)',lat:10.725,lng:106.685},
  'binhduong':{label:'Bình Dương (phía Bắc TP.HCM)',lat:11.022,lng:106.665},
  'vungtau':{label:'Bà Rịa – Vũng Tàu',lat:10.355,lng:107.090},
  'dongnai':{label:'Đồng Nai',lat:10.957,lng:106.842},
  'cantho':{label:'TP. Cần Thơ & Hậu Giang',lat:10.030,lng:105.770},
  'vinhlong':{label:'Vĩnh Long & Trà Vinh',lat:10.120,lng:106.150},
  'dongthap':{label:'Đồng Tháp & Tiền Giang',lat:10.420,lng:105.980},
  'angiang':{label:'An Giang',lat:10.372,lng:105.432},
  'camau':{label:'Cà Mau / Bạc Liêu',lat:9.285,lng:105.724},
};

const EXACT_LOCATIONS={
  UIT:{lat:10.8700,lng:106.8031,area:'Làng ĐH Quốc gia, TP. Thủ Đức',cluster:'thuduc-vnu'},
  HCMUS:{
    lat:10.7629,lng:106.6822,area:'227 Nguyễn Văn Cừ, Q.5',cluster:'hcm-center',
    campuses:[
      {name:'Cơ sở 1 · Nguyễn Văn Cừ (Q.5)',lat:10.7629,lng:106.6822,area:'227 Nguyễn Văn Cừ, Q.5',cluster:'hcm-center'},
      {name:'Cơ sở 2 · Linh Trung (Làng ĐH Thủ Đức)',lat:10.8758,lng:106.7991,area:'Khu đô thị ĐHQG-HCM, TP. Thủ Đức',cluster:'thuduc-vnu'},
    ],
  },
  HCMUT:{
    lat:10.7721,lng:106.6579,area:'268 Lý Thường Kiệt, Q.10',cluster:'hcm-center',
    campuses:[
      {name:'Cơ sở 1 · Lý Thường Kiệt (Q.10)',lat:10.7721,lng:106.6579,area:'268 Lý Thường Kiệt, Q.10',cluster:'hcm-center'},
      {name:'Cơ sở 2 · Dĩ An (Làng ĐH Quốc gia)',lat:10.8806,lng:106.8054,area:'Khu đô thị ĐHQG-HCM, Làng ĐH Thủ Đức',cluster:'thuduc-vnu'},
    ],
  },
  IU:{lat:10.8775,lng:106.8016,area:'Làng ĐH Quốc gia, TP. Thủ Đức',cluster:'thuduc-vnu'},
  UEL:{lat:10.8705,lng:106.7782,area:'669 QL1A, Linh Xuân, TP. Thủ Đức',cluster:'thuduc-vnu'},
  USSH:{
    lat:10.7859,lng:106.7027,area:'10–12 Đinh Tiên Hoàng, Q.1',cluster:'hcm-center',
    campuses:[
      {name:'Cơ sở 1 · Đinh Tiên Hoàng (Q.1)',lat:10.7859,lng:106.7027,area:'10–12 Đinh Tiên Hoàng, Q.1',cluster:'hcm-center'},
      {name:'Cơ sở 2 · Linh Trung (Làng ĐH Thủ Đức)',lat:10.8719,lng:106.8020,area:'Khu đô thị ĐHQG-HCM, TP. Thủ Đức',cluster:'thuduc-vnu'},
    ],
  },
  UHS:{lat:10.8768,lng:106.8065,area:'Làng ĐH Quốc gia, TP. Thủ Đức',cluster:'thuduc-vnu'},
  AGU:{lat:10.3717,lng:105.4323,area:'18 Ung Văn Khiêm, Long Xuyên, An Giang',cluster:'angiang'},
  UEH:{
    lat:10.7827,lng:106.6947,area:'59C Nguyễn Đình Chiểu, Q.3',cluster:'hcm-center',
    campuses:[
      {name:'Cơ sở A · Nguyễn Đình Chiểu (Q.3)',lat:10.7827,lng:106.6947,area:'59C Nguyễn Đình Chiểu, Q.3',cluster:'hcm-center'},
      {name:'Cơ sở N · Nguyễn Văn Linh (Nam Sài Gòn)',lat:10.7049,lng:106.6391,area:'Nguyễn Văn Linh, Bình Chánh',cluster:'hcm-south'},
    ],
  },
  UMP:{lat:10.7554,lng:106.6642,area:'217 Hồng Bàng, Q.5',cluster:'hcm-center'},
  HCMUE:{
    lat:10.7614,lng:106.6823,area:'280 An Dương Vương, Q.5',cluster:'hcm-center',
    campuses:[
      {name:'Cơ sở chính · An Dương Vương (Q.5)',lat:10.7614,lng:106.6823,area:'280 An Dương Vương, Q.5',cluster:'hcm-center'},
      {name:'Cơ sở 2 · Lê Văn Sỹ (Q.3)',lat:10.7885,lng:106.6789,area:'222 Lê Văn Sỹ, Q.3',cluster:'hcm-center'},
    ],
  },
  HCMUTE:{lat:10.8507,lng:106.7719,area:'01 Võ Văn Ngân, TP. Thủ Đức',cluster:'thuduc-vnu'},
  ULAW:{
    lat:10.7676,lng:106.7059,area:'02 Nguyễn Tất Thành, Q.4',cluster:'hcm-south',
    campuses:[
      {name:'Cơ sở 1 · Nguyễn Tất Thành (Q.4)',lat:10.7676,lng:106.7059,area:'02 Nguyễn Tất Thành, Q.4',cluster:'hcm-south'},
      {name:'Cơ sở 2 · Bình Triệu (TP. Thủ Đức)',lat:10.8318,lng:106.7159,area:'123 Quốc lộ 13, Hiệp Bình, TP. Thủ Đức',cluster:'thuduc-vnu'},
    ],
  },
  NLU:{lat:10.8713,lng:106.7917,area:'Khu phố 6, Linh Trung, TP. Thủ Đức',cluster:'thuduc-vnu'},
  UFM:{
    lat:10.8062,lng:106.6780,area:'778 Nguyễn Kiệm, Phú Nhuận',cluster:'hcm-binhthanh',
    campuses:[
      {name:'Cơ sở Phú Nhuận · Nguyễn Kiệm',lat:10.8062,lng:106.6780,area:'778 Nguyễn Kiệm, Phú Nhuận',cluster:'hcm-binhthanh'},
      {name:'Cơ sở TP. Thủ Đức · Tăng Nhơn Phú',lat:10.8407,lng:106.7870,area:'Đường số 2, Tăng Nhơn Phú, TP. Thủ Đức',cluster:'thuduc-vnu'},
    ],
  },
  UAH:{lat:10.7819,lng:106.6944,area:'196 Pasteur, Q.3',cluster:'hcm-center'},
  OU:{
    lat:10.7764,lng:106.6902,area:'97 Võ Văn Tần, Q.3',cluster:'hcm-center',
    campuses:[
      {name:'Cơ sở Võ Văn Tần (Q.3)',lat:10.7764,lng:106.6902,area:'97 Võ Văn Tần, Q.3',cluster:'hcm-center'},
      {name:'Cơ sở Nhơn Đức (Nhà Bè)',lat:10.6762,lng:106.6909,area:'Nhơn Đức, Nhà Bè',cluster:'hcm-south'},
    ],
  },
  HUTECH:{
    lat:10.8017,lng:106.7145,area:'475A Điện Biên Phủ, Bình Thạnh',cluster:'hcm-binhthanh',
    campuses:[
      {name:'Saigon Campus · Điện Biên Phủ (Bình Thạnh)',lat:10.8017,lng:106.7145,area:'475A Điện Biên Phủ, Bình Thạnh',cluster:'hcm-binhthanh'},
      {name:'Thu Duc Campus · Khu Công nghệ cao',lat:10.8556,lng:106.7854,area:'Khu Công nghệ cao, TP. Thủ Đức',cluster:'thuduc-vnu'},
    ],
  },
  TDTU:{lat:10.7327,lng:106.6997,area:'19 Nguyễn Hữu Thọ, Q.7',cluster:'hcm-south'},
  HUB:{
    lat:10.8568,lng:106.7634,area:'56 Hoàng Diệu 2, TP. Thủ Đức',cluster:'thuduc-vnu',
    campuses:[
      {name:'Cơ sở Thủ Đức · Hoàng Diệu 2',lat:10.8568,lng:106.7634,area:'56 Hoàng Diệu 2, TP. Thủ Đức',cluster:'thuduc-vnu'},
      {name:'Cơ sở Quận 1 · Tôn Thất Đạm',lat:10.7707,lng:106.7035,area:'36 Tôn Thất Đạm, Q.1',cluster:'hcm-center'},
    ],
  },
  SGU:{lat:10.7599,lng:106.6824,area:'273 An Dương Vương, Q.5',cluster:'hcm-center'},
  UTH:{
    lat:10.8045,lng:106.7166,area:'02 Võ Oanh, Bình Thạnh',cluster:'hcm-binhthanh',
    campuses:[
      {name:'Cơ sở 1 · Võ Oanh (Bình Thạnh)',lat:10.8045,lng:106.7166,area:'02 Võ Oanh, Bình Thạnh',cluster:'hcm-binhthanh'},
      {name:'Cơ sở 3 · Tô Ký (Quận 12)',lat:10.8657,lng:106.6182,area:'70 Tô Ký, Q.12',cluster:'hcm-govap'},
    ],
  },
  UTC2:{lat:10.8458,lng:106.7945,area:'450–451 Lê Văn Việt, TP. Thủ Đức',cluster:'thuduc-vnu'},
  'PTIT-HCM':{
    lat:10.8480,lng:106.7866,area:'97 Man Thiện, TP. Thủ Đức',cluster:'thuduc-vnu',
    campuses:[
      {name:'Cơ sở Thủ Đức · Man Thiện',lat:10.8480,lng:106.7866,area:'97 Man Thiện, TP. Thủ Đức',cluster:'thuduc-vnu'},
      {name:'Cơ sở Quận 1 · Nguyễn Đình Chiểu',lat:10.7852,lng:106.7003,area:'11 Nguyễn Đình Chiểu, Q.1',cluster:'hcm-center'},
    ],
  },
  HCMUNRE:{lat:10.7966,lng:106.6669,area:'236B Lê Văn Sỹ, Tân Bình',cluster:'hcm-tanbinh'},
  HCMUC:{lat:10.8070,lng:106.7510,area:'51 Quốc Hương, TP. Thủ Đức',cluster:'thuduc-vnu'},
  HCMUFA:{lat:10.8029,lng:106.6942,area:'05 Phan Đăng Lưu, Bình Thạnh',cluster:'hcm-binhthanh'},
  ULSA2:{lat:10.8650,lng:106.6184,area:'1018 Tô Ký, Q.12',cluster:'hcm-govap'},
  UPES:{lat:10.7610,lng:106.6780,area:'639 Nguyễn Trãi, Q.5',cluster:'hcm-center'},
  PNTU:{lat:10.7745,lng:106.6660,area:'02 Dương Quang Trung, Q.10',cluster:'hcm-center'},
  VAA:{lat:10.8000,lng:106.6542,area:'104 Nguyễn Văn Trỗi, Phú Nhuận',cluster:'hcm-tanbinh'},
  USH:{lat:10.8680,lng:106.7850,area:'Linh Trung, TP. Thủ Đức',cluster:'thuduc-vnu'},
  HUIT:{lat:10.8062,lng:106.6288,area:'140 Lê Trọng Tấn, Tân Phú',cluster:'hcm-tanbinh'},
  TLUS:{lat:10.7885,lng:106.7068,area:'02 Trường Sa, Bình Thạnh',cluster:'hcm-binhthanh'},
  TDMU:{lat:10.9805,lng:106.6754,area:'06 Trần Văn Ơn, Thủ Dầu Một',cluster:'binhduong'},
  VGU:{lat:11.1066,lng:106.6152,area:'Vành đai 4, Bến Cát, Bình Dương',cluster:'binhduong'},
  DNU:{lat:10.9642,lng:106.8632,area:'Biên Hòa, Đồng Nai',cluster:'dongnai'},
  TVU:{lat:9.9235,lng:106.3465,area:'126 Nguyễn Thiện Thành, Trà Vinh',cluster:'vinhlong'},
  DTHU:{lat:10.4209,lng:105.6435,area:'783 Phạm Hữu Lầu, Cao Lãnh, Đồng Tháp',cluster:'dongthap'},
  TGU:{lat:10.3652,lng:106.3642,area:'119 Ấp Bắc, Mỹ Tho',cluster:'dongthap'},
  BLU:{lat:9.2861,lng:105.7244,area:'178 Võ Thị Sáu, Bạc Liêu',cluster:'camau'},
  VLUTE:{lat:10.2500,lng:105.9616,area:'73 Nguyễn Huệ, Vĩnh Long',cluster:'vinhlong'},
  MTU:{lat:10.2442,lng:105.9678,area:'20B Phó Cơ Điều, Vĩnh Long',cluster:'vinhlong'},
  CTUT:{lat:10.0468,lng:105.7681,area:'256 Nguyễn Văn Cừ, Ninh Kiều, Cần Thơ',cluster:'cantho'},
  CTUMP:{lat:10.0342,lng:105.7556,area:'179 Nguyễn Văn Cừ, Tân An, TP. Cần Thơ',cluster:'cantho'},
  VNUF2:{lat:10.9465,lng:107.0012,area:'Trảng Bom, Đồng Nai',cluster:'dongnai'},
  HSU:{
    lat:10.7704,lng:106.6924,area:'08 Nguyễn Văn Tráng, Q.1',cluster:'hcm-center',
    campuses:[
      {name:'Cơ sở Nguyễn Văn Tráng (Q.1)',lat:10.7704,lng:106.6924,area:'08 Nguyễn Văn Tráng, Q.1',cluster:'hcm-center'},
      {name:'Cơ sở Thành Thái (Q.10)',lat:10.7736,lng:106.6641,area:'7/1 Thành Thái, Q.10',cluster:'hcm-center'},
    ],
  },
  NTTU:{
    lat:10.7611,lng:106.7104,area:'300A Nguyễn Tất Thành, Q.4',cluster:'hcm-south',
    campuses:[
      {name:'Cơ sở Quận 4 · Nguyễn Tất Thành',lat:10.7611,lng:106.7104,area:'300A Nguyễn Tất Thành, Q.4',cluster:'hcm-south'},
      {name:'Cơ sở Quận 12 · An Phú Đông',lat:10.8594,lng:106.6946,area:'331 Quốc lộ 1A, An Phú Đông, Q.12',cluster:'hcm-govap'},
    ],
  },
  LHU:{lat:10.9554,lng:106.7963,area:'Biên Hòa, Đồng Nai',cluster:'dongnai'},
  HIU:{lat:10.7968,lng:106.7037,area:'215 Điện Biên Phủ, Bình Thạnh',cluster:'hcm-binhthanh'},
  UEF:{lat:10.7972,lng:106.7038,area:'141–145 Điện Biên Phủ, Bình Thạnh',cluster:'hcm-binhthanh'},
  BDU:{lat:10.9718,lng:106.6663,area:'Thủ Dầu Một, Bình Dương',cluster:'binhduong'},
  VLU:{
    lat:10.8275,lng:106.7000,area:'69/68 Đặng Thùy Trâm, Bình Thạnh',cluster:'hcm-binhthanh',
    campuses:[
      {name:'Cơ sở chính · Đặng Thùy Trâm (Bình Thạnh)',lat:10.8275,lng:106.7000,area:'69/68 Đặng Thùy Trâm, Bình Thạnh',cluster:'hcm-binhthanh'},
      {name:'Cơ sở 1 · Nguyễn Khắc Nhu (Q.1)',lat:10.7632,lng:106.6934,area:'45 Nguyễn Khắc Nhu, Q.1',cluster:'hcm-center'},
    ],
  },
  GDU:{lat:10.8147,lng:106.6795,area:'371 Nguyễn Kiệm, Gò Vấp',cluster:'hcm-govap'},
  MKU:{lat:10.2286,lng:105.9206,area:'Long Hồ, Vĩnh Long',cluster:'vinhlong'},
  IUH:{lat:10.8222,lng:106.6874,area:'12 Nguyễn Văn Bảo, Gò Vấp',cluster:'hcm-govap'},
  HUFLIT:{
    lat:10.7760,lng:106.6674,area:'828 Sư Vạn Hạnh, Q.10',cluster:'hcm-center',
    campuses:[
      {name:'Cơ sở Sư Vạn Hạnh (Q.10)',lat:10.7760,lng:106.6674,area:'828 Sư Vạn Hạnh, Q.10',cluster:'hcm-center'},
      {name:'Cơ sở Hóc Môn',lat:10.8654,lng:106.6006,area:'Quốc lộ 22, Hóc Môn',cluster:'hcm-govap'},
    ],
  },
  VHU:{
    lat:10.7908,lng:106.6520,area:'665–667–669 Điện Biên Phủ / Âu Cơ',cluster:'hcm-tanbinh',
    campuses:[
      {name:'Cơ sở Âu Cơ (Tân Bình)',lat:10.7908,lng:106.6520,area:'613 Âu Cơ, Tân Phú / Tân Bình',cluster:'hcm-tanbinh'},
      {name:'HungHau Campus · Nam Sài Gòn',lat:10.7131,lng:106.6478,area:'Nguyễn Văn Linh, Bình Chánh',cluster:'hcm-south'},
    ],
  },
  STU:{lat:10.7380,lng:106.6778,area:'180 Cao Lỗ, Q.8',cluster:'hcm-south'},
  SIU:{lat:10.8058,lng:106.7372,area:'Thảo Điền, TP. Thủ Đức',cluster:'thuduc-vnu'},
  UMT:{lat:10.7689,lng:106.7902,area:'Cát Lái, TP. Thủ Đức',cluster:'thuduc-vnu'},
  DHV:{lat:10.7775,lng:106.6625,area:'Quận 10',cluster:'hcm-center'},
  HCMCONS:{lat:10.7749,lng:106.6939,area:'112 Nguyễn Du, Q.1',cluster:'hcm-center'},
  SKDA:{lat:10.7662,lng:106.6911,area:'125 Cống Quỳnh, Q.1',cluster:'hcm-center'},
  FTU2:{lat:10.8065,lng:106.7131,area:'15 Đường D5, Bình Thạnh',cluster:'hcm-binhthanh'},
  'RMIT-SGS':{lat:10.7292,lng:106.6943,area:'702 Nguyễn Văn Linh, Q.7',cluster:'hcm-south'},
  'FPT-HCM':{lat:10.8411,lng:106.8099,area:'Khu Công nghệ cao, TP. Thủ Đức',cluster:'thuduc-vnu'},
  EIU:{lat:11.0528,lng:106.6661,area:'Thành phố mới Bình Dương',cluster:'binhduong'},
  BETU:{lat:10.9776,lng:106.6841,area:'Thuận An, Bình Dương',cluster:'binhduong'},
  BVU:{lat:10.3519,lng:107.0846,area:'80 Trương Công Định, Vũng Tàu',cluster:'vungtau'},
  PVU:{lat:10.4952,lng:107.1778,area:'762 Cách Mạng Tháng 8, Bà Rịa',cluster:'vungtau'},
  TDNU:{lat:10.8322,lng:106.6752,area:'189 Nguyễn Oanh, Gò Vấp',cluster:'hcm-govap'},
  ANND:{lat:10.8626,lng:106.7945,area:'Km18 Xa lộ Hà Nội, TP. Thủ Đức',cluster:'thuduc-vnu'},
  HVC:{lat:10.8152,lng:106.7069,area:'324 Chu Văn An, Bình Thạnh',cluster:'hcm-binhthanh'},
  'VYA-HCM':{lat:10.7932,lng:106.6524,area:'261 Hoàng Hữu Nam / Tân Bình',cluster:'hcm-tanbinh'},
  CTTC:{lat:10.7716,lng:106.7013,area:'65 Huỳnh Thúc Kháng, Q.1',cluster:'hcm-center'},
  LTTC:{lat:10.7913,lng:106.6478,area:'390 Hoàng Văn Thụ, Tân Bình',cluster:'hcm-tanbinh'},
  TDC:{lat:10.8513,lng:106.7582,area:'53 Võ Văn Ngân, TP. Thủ Đức',cluster:'thuduc-vnu'},
  HITC:{lat:10.8307,lng:106.7745,area:'20 Tăng Nhơn Phú, TP. Thủ Đức',cluster:'thuduc-vnu'},
  COFER:{lat:10.7984,lng:106.6879,area:'287 Phan Đình Phùng, Phú Nhuận',cluster:'hcm-binhthanh'},
  HCE:{lat:10.7685,lng:106.6662,area:'33 Vĩnh Viễn, Q.10',cluster:'hcm-center'},
  HOTEC:{lat:10.7445,lng:106.6311,area:'215–217 Nguyễn Văn Luông, Q.6',cluster:'hcm-south'},
  HVCT:{lat:10.8482,lng:106.7689,area:'502 Đỗ Xuân Hợp, TP. Thủ Đức',cluster:'thuduc-vnu'},
  HCMCT:{lat:10.7652,lng:106.6531,area:'252 Lý Chính Thắng / Q.11',cluster:'hcm-center'},
  CTC3:{lat:10.7748,lng:106.6251,area:'73 Văn Cao, Tân Phú',cluster:'hcm-tanbinh'},
  DLSG:{lat:10.7810,lng:106.6805,area:'347A Nguyễn Thượng Hiền, Q.3',cluster:'hcm-center'},
  SAIGONACT:{lat:10.8473,lng:106.6248,area:'70 Tân Thới Nhất 8, Q.12',cluster:'hcm-govap'},
  CVN:{lat:10.7975,lng:106.6812,area:'05 Nam Quốc Cang / Phú Nhuận',cluster:'hcm-binhthanh'},
  VOVC:{lat:10.7858,lng:106.6976,area:'75 Trần Nhân Tôn / Q.1',cluster:'hcm-center'},
  NCEHCM:{lat:10.7655,lng:106.6626,area:'182 Nguyễn Chí Thanh, Q.10',cluster:'hcm-center'},
  ITC:{lat:10.7754,lng:106.6344,area:'12 Trịnh Đình Thảo, Tân Phú',cluster:'hcm-tanbinh'},
  YDSG:{lat:10.8548,lng:106.6472,area:'Gò Vấp & Quận 12',cluster:'hcm-govap'},
  HONGDUC:{lat:10.8352,lng:106.6615,area:'05 Quang Trung, Gò Vấp',cluster:'hcm-govap'},
  VIENDONG:{lat:10.8535,lng:106.6285,area:'CVPM Quang Trung, Q.12',cluster:'hcm-govap'},
  DVSG:{lat:10.8180,lng:106.6225,area:'Tân Phú & Gò Vấp',cluster:'hcm-tanbinh'},
  NSG:{lat:10.7376,lng:106.6788,area:'47 Cao Lỗ, Q.8',cluster:'hcm-south'},
  BACHNGHE:{lat:10.7689,lng:106.6975,area:'Quận 1',cluster:'hcm-center'},
  BKC:{lat:10.8511,lng:106.6272,area:'Quận 12',cluster:'hcm-govap'},
  'FPOLY-HCM':{lat:10.8538,lng:106.6274,area:'CVPM Quang Trung, Q.12',cluster:'hcm-govap'},
  CTU:{
    lat:10.0299,lng:105.7706,area:'Khu 2, Đường 3/2, Ninh Kiều, Cần Thơ',cluster:'cantho',
    campuses:[
      {name:'Khu 2 · Đường 3/2 (Ninh Kiều, Cần Thơ)',lat:10.0299,lng:105.7706,area:'Đường 3/2, Ninh Kiều, Cần Thơ',cluster:'cantho'},
      {name:'Khu Hòa An (Phụng Hiệp, Hậu Giang)',lat:9.7618,lng:105.6054,area:'Hòa An, Phụng Hiệp, Hậu Giang',cluster:'cantho'},
    ],
  },
  ...northVnuTechLocations,
  ...northEconLawLocations,
  ...northHealthEduEngLocations,
  ...northRegionsPrivateLocations,
  ...centralDanangLocations,
  ...centralHueNorthLocations,
  ...centralSouthHighlandsLocations,
  ...nwNorthVnuSpecLocations,
  ...nwNorthArtsPrivLocations,
  ...nwNorthProvincesLocations,
  ...nwPoliceMilitaryLocations,
  ...nwCentralExtraLocations,
  ...nwSouthExtraLocations,
  ...nwPoliceMilitaryCompleteLocations,
};

const PROVINCE_FALLBACK={
  'Hà Nội':SCHOOL_CLUSTERS['hanoi-caugiay'],
  'TP. Hải Phòng':SCHOOL_CLUSTERS.haiphong,
  'Thái Nguyên':SCHOOL_CLUSTERS.thainguyen,
  'Vĩnh Phúc':SCHOOL_CLUSTERS.vinhphuc,
  'Thái Bình':SCHOOL_CLUSTERS.thaibinh,
  'Quảng Ninh':SCHOOL_CLUSTERS.quangninh,
  'Bắc Ninh':SCHOOL_CLUSTERS.bacninh,
  'Bắc Giang':SCHOOL_CLUSTERS.bacgiang,
  'Hải Dương':SCHOOL_CLUSTERS.haiduong,
  'Hưng Yên':SCHOOL_CLUSTERS.hungyen,
  'Nam Định':SCHOOL_CLUSTERS.namdinh,
  'Ninh Bình':SCHOOL_CLUSTERS.ninhbinh,
  'Phú Thọ':SCHOOL_CLUSTERS.phutho,
  'Sơn La':SCHOOL_CLUSTERS.sonla,
  'Tuyên Quang':SCHOOL_CLUSTERS.tuyenquang,
  'Thanh Hóa':SCHOOL_CLUSTERS.thanhhoa,
  'Nghệ An':SCHOOL_CLUSTERS.nghean,
  'Hà Tĩnh':SCHOOL_CLUSTERS.hatinh,
  'Quảng Bình':SCHOOL_CLUSTERS.quangbinh,
  'TP. Huế':SCHOOL_CLUSTERS.hue,
  'TP. Đà Nẵng':SCHOOL_CLUSTERS.danang,
  'Quảng Nam':SCHOOL_CLUSTERS.quangnam,
  'Quảng Ngãi':SCHOOL_CLUSTERS.quangngai,
  'Bình Định':SCHOOL_CLUSTERS.binhdinh,
  'Phú Yên':SCHOOL_CLUSTERS.phuyen,
  'Khánh Hòa':SCHOOL_CLUSTERS.khanhhoa,
  'Bình Thuận':SCHOOL_CLUSTERS.binhthuan,
  'Kon Tum':SCHOOL_CLUSTERS.kontum,
  'Lâm Đồng':SCHOOL_CLUSTERS.lamdong,
  'Đắk Lắk':SCHOOL_CLUSTERS.taynguyen,
  'TP. Hồ Chí Minh':SCHOOL_CLUSTERS['hcm-center'],
  'TP. Cần Thơ':SCHOOL_CLUSTERS.cantho,
  'Đồng Nai':SCHOOL_CLUSTERS.dongnai,
  'Long An':SCHOOL_CLUSTERS.longan,
  'Vĩnh Long':SCHOOL_CLUSTERS.vinhlong,
  'Đồng Tháp':SCHOOL_CLUSTERS.dongthap,
  'An Giang':SCHOOL_CLUSTERS.angiang,
  'Hậu Giang':SCHOOL_CLUSTERS.haugiang,
  'Kiên Giang':SCHOOL_CLUSTERS.kiengiang,
  'Cà Mau':SCHOOL_CLUSTERS.camau,
};

export function getSchoolCampuses(university){
  if(!university)return [];
  const exact=EXACT_LOCATIONS[university.id];
  if(exact?.campuses?.length)return exact.campuses;
  if(exact)return [{name:'Cơ sở chính',lat:exact.lat,lng:exact.lng,area:exact.area,cluster:exact.cluster}];
  const fallback=PROVINCE_FALLBACK[university.province]||SCHOOL_CLUSTERS['hcm-center'];
  return [{name:'Cơ sở chính',lat:fallback.lat,lng:fallback.lng,area:university.province||'TP. Hồ Chí Minh',cluster:'hcm-center'}];
}

export function getSchoolLocation(university){
  const campuses=getSchoolCampuses(university);
  return campuses[0]||null;
}

export function googleMapsUrl(university,campus){
  const loc=campus||getSchoolLocation(university);
  const query=encodeURIComponent(`${university.name}, ${loc?.area||university.province||''}`);
  return `https://www.google.com/maps/search/?api=1&query=${query}`;
}
