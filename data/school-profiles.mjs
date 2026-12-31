import {extraSchoolProfiles} from './school-profiles-extra.mjs';
import {northCentralSchoolProfiles} from './school-profiles-north-central.mjs';
import {wave2SchoolProfiles} from './school-profiles-wave2.mjs';
import {LEGACY_FIELD_TO_MOET} from '../shared/moet-fields.mjs';
// Contact/support information read on the official pages below, 2026-11-09.
// Links to support services do not assert a guaranteed dormitory place,
// scholarship, employment outcome or a particular professional ranking.
export const schoolProfiles={
  ...extraSchoolProfiles,
  ...northCentralSchoolProfiles,
  ...wave2SchoolProfiles,
  CTU:{source:'https://tuyensinh.ctu.edu.vn/gioi-thieu-nganh/479-su-pham-lich-su',address:'Khu 2, đường 3/2, phường Ninh Kiều, TP. Cần Thơ',phone:'0292 3872 728 · 0886 889 922',email:'tuyensinh@ctu.edu.vn',links:[['Danh mục ngành và cơ sở tuyển sinh 2026','https://tuyensinh.ctu.edu.vn/chuong-trinh-dai-tra/177-thong-tin/841-danh-muc-nganh-va-chi-tieu-tuyen-sinh-dhcq.html'],['Học phí theo mã chương trình','https://tuyensinh.ctu.edu.vn/chuong-trinh-dai-tra/177-thong-tin/944-hoc-phi.html'],['Fanpage tư vấn được website dẫn','https://www.facebook.com/ctu.tvts/']]},
  CTUMP:{source:'https://www.ctump.edu.vn/Default.aspx?tabid=1085',address:'179 Nguyễn Văn Cừ, phường Tân An, TP. Cần Thơ',phone:'0292 3739 730',email:'ctump@ctump.edu.vn',links:[['Cổng tuyển sinh đại học chính quy','https://www.ctump.edu.vn/Default.aspx?tabid=1085'],['Trang chủ Trường Đại học Y Dược Cần Thơ','https://www.ctump.edu.vn/']]},
  UTC2:{source:'https://tuyensinh.utc2.edu.vn/',address:'450–451 Lê Văn Việt, phường Tăng Nhơn Phú, TP.HCM',phone:'028 3896 2819',email:'tuyensinh@utc2.edu.vn',links:[['Cổng tuyển sinh đúng mã GSA','https://tuyensinh.utc2.edu.vn/'],['Học bổng và chính sách sinh viên','https://tuyensinh.utc2.edu.vn/vi/nhieu-che-do-chinh-sach-va-hoc-bong-dang-cho-cac-tan-sinh-vien-cua-utc2-2416'],['Fanpage phân hiệu được website dẫn','https://www.facebook.com/utc2hcmc']]},
  ULAW:{source:'https://tuyensinh.hcmulaw.edu.vn/',address:'02 Nguyễn Tất Thành, phường Xóm Chiếu; 123 Quốc lộ 13, phường Hiệp Bình; phường Long Phước, TP.HCM',phone:'1900 5555 14 · 0879 5555 14',email:'tuvantuyensinh@hcmulaw.edu.vn',links:[['Tuyển sinh đại học — phân biệt cơ sở chính và Quảng Trị','https://tuyensinh.hcmulaw.edu.vn/thong-tin-tuyen-sinh-dai-hoc'],['Học phí theo chương trình','https://tuyensinh.hcmulaw.edu.vn/hoc-phi'],['Học bổng','https://tuyensinh.hcmulaw.edu.vn/hoc-bong'],['Thông tin ký túc xá','https://tuyensinh.hcmulaw.edu.vn/goc-nhin-ve-ulaw/ky-tuc-xa-xin-xo-danh-cho-sinh-vien-truong-dai-hoc-luat-tphcm-472.html'],['Fanpage tuyển sinh được website dẫn','https://www.facebook.com/tuyensinhdhluattphochiminh']]},
  UIT:{source:'https://tuyensinh.uit.edu.vn/nganh-dao-tao/nganh-cong-nghe-thong-tin',address:'Khu phố 34, phường Linh Xuân, TP.HCM',phone:'028 372 52002 · 090 883 1246',email:'tuyensinh@uit.edu.vn',links:[['Tuyển sinh và ngành đào tạo','https://tuyensinh.uit.edu.vn/nganh-dao-tao'],['Học phí và học bổng — kiểm tra khóa áp dụng','https://tuyensinh.uit.edu.vn/hoc-phi-hoc-bong'],['Đời sống sinh viên','https://tuyensinh.uit.edu.vn/cuoc-song-sinh-vien'],['Fanpage tuyển sinh chính thức','https://www.facebook.com/TuyenSinh.UIT/']]},
  HCMUTE:{source:'https://tuyensinh.hcmute.edu.vn/',address:'01 Võ Văn Ngân, phường Thủ Đức, TP.HCM',phone:'028 3722 5724',email:'tuyensinh@hcmute.edu.vn',links:[['Cổng tuyển sinh và tư vấn chuyên ngành','https://tuyensinh.hcmute.edu.vn/'],['Kiểm định và bảo đảm chất lượng','http://uteqa.hcmute.edu.vn/'],['Fanpage tuyển sinh được trường dẫn','https://www.facebook.com/SPKT.tuyensinh']]},
  HUB:{source:'https://tuyensinh.hub.edu.vn/',address:'56 Hoàng Diệu 2, phường Thủ Đức; 36 Tôn Thất Đạm và 39 Hàm Nghi, phường Sài Gòn, TP.HCM',phone:'0888 353 488',email:'tuvantuyensinh@hub.edu.vn',links:[['Chương trình đại học','https://tuyensinh.hub.edu.vn/dai-hoc'],['Đời sống sinh viên, học bổng và ký túc xá','https://tuyensinh.hub.edu.vn/doi-song-sinh-vien'],['Fanpage tuyển sinh được dẫn trong thông tin tuyển sinh','https://www.facebook.com/tuyensinhdaihocnganhang/']]},
  TDTU:{source:'https://admission.tdtu.edu.vn/',address:'19 Nguyễn Hữu Thọ, phường Tân Hưng, TP.HCM',phone:'1900 2024',email:'tuvantuyensinh@tdtu.edu.vn',links:[['Học phí và học bổng 2026','https://admission.tdtu.edu.vn/hoc-tai-tdtu/hoc-phi-hoc-bong-2026'],['Thông tin ký túc xá','https://admission.tdtu.edu.vn/thong-tin-ky-tuc-xa-truong-dai-hoc-ton-duc-thang'],['Hỗ trợ việc làm và thực tập','https://cecs.tdtu.edu.vn/viec-lam'],['Fanpage tư vấn tuyển sinh','https://www.facebook.com/tuyensinhtdtu']]},
  UAH:{source:'https://uah.edu.vn/chuong-trinh-dao-tao',address:'196 Pasteur, phường Xuân Hòa, TP.HCM',phone:'028 3822 2748',links:[['Chương trình và cơ sở đào tạo — phân biệt TP.HCM/Cần Thơ/Đà Lạt','https://uah.edu.vn/chuong-trinh-dao-tao'],['Quyết định học phí theo khóa','https://uah.edu.vn/hoc-phi'],['Học bổng và kết nối doanh nghiệp','https://uah.edu.vn/hoc-bong'],['Fanpage chính thức được website dẫn','https://www.facebook.com/truongdaihockientructphochiminh.uah']]},
  UFM:{source:'https://tuyensinh.ufm.edu.vn/',address:'778 Nguyễn Kiệm, phường Đức Nhuận, TP.HCM',phone:'028 3772 0406 · 028 3772 0407',email:'tuyensinh@ufm.edu.vn',links:[['Thông tin tuyển sinh chính quy','https://tuyensinh.ufm.edu.vn/vi/thong-tin-tuyen-sinh-dai-hoc-chinh-quy'],['Cơ sở vật chất','https://tuyensinh.ufm.edu.vn/vi/moi-truong-hoc-tap/co-so-vat-chat-ufm'],['Fanpage tuyển sinh được website dẫn','https://www.facebook.com/tuyensinhufm']]},
  TVU:{source:'https://tuyensinh.tvu.edu.vn/',address:'Khóm 4, phường Hòa Thuận, Vĩnh Long',phone:'0911 202 707 · 0294 3855 246',email:'tuyensinh@tvu.edu.vn',links:[['Khám phá ngành học và chương trình','https://tuyensinh.tvu.edu.vn/kham-pha-nganh-hoc/'],['Thông báo tuyển sinh chính quy','https://tuyensinh.tvu.edu.vn/dai-hoc-cao-dang/'],['Fanpage trường được website dẫn','https://www.facebook.com/TraVinhUniversity.TVU']]},
  DTHU:{source:'https://tuyensinh.dthu.edu.vn/',address:'783 Phạm Hữu Lầu, phường Cao Lãnh, Đồng Tháp',phone:'0277 3882 258',email:'dhdt@dthu.edu.vn',links:[['Thông tin tuyển sinh và tổ hợp','https://tuyensinh.dthu.edu.vn/'],['Giới thiệu và hỗ trợ người học','https://tuyensinh.dthu.edu.vn/gioi-thieu-ve-truong-dai-hoc-dong-thap.html'],['Fanpage trường được website dẫn','https://www.facebook.com/dongthapuni']]},
  TDC:{source:'https://tuyensinh.tdc.edu.vn/',address:'53 Võ Văn Ngân, phường Thủ Đức, TP.HCM',phone:'028 3897 0023 · 0962 108 879',email:'tdc@tdc.edu.vn',links:[['Ngành cao đẳng và thông tin tuyển sinh','https://tuyensinh.tdc.edu.vn/'],['Fanpage tư vấn tuyển sinh được website dẫn','https://www.facebook.com/tvtstdc/']]},
  ITC:{source:'https://itc.edu.vn/',address:'12 Trịnh Đình Thảo, phường Tân Phú, TP.HCM',phone:'093 886 1080 · 097 500 5356',email:'tuyensinh@itc.edu.vn',links:[['Tuyển sinh cao đẳng — phân biệt CLC, trung cấp và liên thông','https://itc.edu.vn/tuyen-sinh-cao-dang'],['Thông tin sinh viên, chương trình và kết nối doanh nghiệp','https://itc.edu.vn/'],['Fanpage trường được website dẫn','https://www.facebook.com/itcportal247']]},
  DLSG:{source:'https://dulichsaigon.edu.vn/huong-dan-du-lich/',address:'347A Nguyễn Thượng Hiền, phường Vườn Lài; 20/11C Kỳ Đồng, phường Nhiêu Lộc, TP.HCM',phone:'028 3834 4856 · 0906 783 686',email:'tuvantuyensinh.dlsg@gmail.com',links:[['Chương trình, thực tập và học phí','https://dulichsaigon.edu.vn/'],['Thông tin tuyển sinh','https://dulichsaigon.edu.vn/tuyen-sinh/'],['Fanpage được website trường dẫn','https://www.facebook.com/fanpage.cddulichsaigon/']]},
};
for(const profile of Object.values(schoolProfiles))if(!profile.checkedAt)profile.checkedAt='2026-11-09';

// Editorial shortlist for learning about a FIELD, not an official ranking and
// not a claim that every listed school offers every individual choice.
export const featuredSchools={
  '14':['HCMUE','HNUE','SGU','CTU'],'21':['UAH','HAU','HCMUFA','MTCN'],'22':['USSH','USSH-HN','ULIS','HANU'],
  '31':['USSH','UEH','NEU','DAV'],'32':['USSH','AJC','UEH','PTIT'],'34':['UEH','NEU','FTU','UEL'],
  '38':['ULAW','HLU','UEL','UL-VNU'],'42':['HCMUS','HUS','NLU','CTU'],'44':['HCMUS','HUS','CTU','IU'],
  '46':['HCMUS','HUS','HUST','NEU'],'48':['UIT','HCMUT','HCMUS'],'51':['HCMUTE','HAUI','IUH','TDTU'],
  '52':['HCMUT','HUST','UET','DUT'],'54':['HUIT','NLU','HCMUT','HUST'],'58':['UAH','HAU','HUCE','HCMUT'],
  '62':['NLU','VNUA','CTU','HUAF'],'64':['NLU','VNUA','CTU','HUAF'],'72':['UMP','HMU','UHS','CTUMP'],
  '76':['USSH','USSH-HN','ULSA','ULSA2'],'81':['UEH','UFM','USH','UPES'],'84':['UTH','UTC','VMU','VAA'],
  '85':['HCMUNRE','HUNRE','HCMUS','NLU'],'86':['PSA','PPA','ANND','HVKTQS'],
};
export function featuredForField(field,universities,majors) {
  const resolved=LEGACY_FIELD_TO_MOET[field]||field;
  return (featuredSchools[resolved]||[]).flatMap(id=>{
    const university=universities.find(u=>u.id===id),programs=majors.filter(m=>m.universityId===id&&m.field===resolved);
    return university&&programs.length?[{university,programs,reason:university.description,source:university.source}]:[];
  });
}
