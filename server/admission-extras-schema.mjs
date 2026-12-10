import {z} from 'zod';
import {awardLevels,awardPrizes,certificateTypes,priorityAreas,priorityGroups,schoolPriorityLists} from '../shared/admission-extras.mjs';

const text=max=>z.string().trim().max(max);
const date=z.union([z.literal(''),z.string().regex(/^\d{4}-\d{2}-\d{2}$/).refine(value=>{const d=new Date(`${value}T00:00:00Z`);return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===value;},'Ngày chưa hợp lệ.')]);
const year=z.number().int().min(1950).max(2100);
export const admissionExtrasSchema=z.object({
  priority:z.object({area:z.enum(Object.keys(priorityAreas)),group:z.enum(Object.keys(priorityGroups)),description:text(250)}).strict(),
  school:z.object({name:text(150),province:text(100),code:text(40),priorityList:z.enum(Object.keys(schoolPriorityLists)),listName:text(150),listYear:year}).strict().superRefine((s,ctx)=>{
    if(!['unknown','none'].includes(s.priorityList)&&!s.name)ctx.addIssue({code:'custom',path:['name'],message:'Nhập tên trường THPT cần đối chiếu danh sách.'});
    if(s.priorityList==='other'&&!s.listName)ctx.addIssue({code:'custom',path:['listName'],message:'Nhập tên danh sách trường.'});
  }),
  certificates:z.array(z.object({type:z.enum(Object.keys(certificateTypes)),name:text(100),score:z.string().trim().min(1).max(40),issuedOn:date}).strict().superRefine((c,ctx)=>{
    const type=certificateTypes[c.type];
    if(c.type==='other'){
      if(!c.name)ctx.addIssue({code:'custom',path:['name'],message:'Nhập tên chứng chỉ.'});
    }else{
      const score=Number(c.score);
      if(!/^\d+(?:\.\d+)?$/.test(c.score)||!Number.isFinite(score)||score<type.min||score>type.max||Math.abs(score/type.step-Math.round(score/type.step))>1e-8)ctx.addIssue({code:'custom',path:['score'],message:`Điểm ${type.label} phải từ ${type.min} đến ${type.max}, bước ${type.step}.`});
    }
  })).max(10),
  awards:z.array(z.object({level:z.enum(Object.keys(awardLevels)),prize:z.enum(Object.keys(awardPrizes)),subject:z.string().trim().min(1).max(100),competition:text(150),year}).strict()).max(10),
  notes:text(500),
}).strict();
