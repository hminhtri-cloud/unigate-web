import React from 'react';
import CheckboxFilter from './CheckboxFilter';
import {emptySchoolFilters} from '../shared/domain.mjs';

export default function SchoolFilters({value,onChange}) {
  const groups=[
    {key:'area',title:'Theo khu vực',options:[
      {value:'hanoi',label:'Hà Nội'},
      {value:'north',label:'Miền Bắc'},
      {value:'danang',label:'Đà Nẵng'},
      {value:'hue',label:'Huế'},
      {value:'central',label:'Miền Trung – TN'},
      {value:'hcm',label:'TP.HCM'},
      {value:'cantho',label:'Cần Thơ'},
      {value:'south',label:'Miền Nam'},
    ]},
    {key:'level',title:'Theo bậc đào tạo',options:[{value:'university',label:'Đại học / Học viện'},{value:'college',label:'Cao đẳng'}]},
    {key:'system',title:'Theo hệ thống',options:[
      {value:'vnu-hn',label:'ĐHQG Hà Nội'},
      {value:'vnu-hcm',label:'ĐHQG TP.HCM'},
      {value:'ud',label:'Đại học Đà Nẵng'},
      {value:'hueuni',label:'Đại học Huế'},
      {value:'tnu',label:'Đại học Thái Nguyên'},
      {value:'ctu',label:'Đại học Cần Thơ'},
      {value:'police-military',label:'Công an & Quân đội'},
      {value:'other',label:'Khác'},
    ]},
    {key:'type',title:'Theo loại hình',options:[{value:'public',label:'Trường công'},{value:'private',label:'Tư thục'}]},
  ];
  return <CheckboxFilter label="Nhóm trường" groups={groups} value={value} onChange={onChange} emptyValue={emptySchoolFilters} allLabel="Tất cả nhóm trường" help="Cùng nhóm: chọn một trong các mục. Khác nhóm: kết hợp điều kiện. Hỗ trợ tra cứu toàn quốc (Bắc – Trung – Nam)."/>;
}
