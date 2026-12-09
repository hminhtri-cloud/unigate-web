import React,{useEffect,useState} from 'react';
import {BellRing,Check,Mail,Settings} from 'lucide-react';
import {api} from './api';
import {useApp} from './context';
import {Button,ErrorMessage,Modal} from './components';
import {defaultNewsSubscription,newsPublishers,newsTopics} from '../shared/news-subscriptions.mjs';

export default function NewsSubscription({publisher,category,school}){
  const {user,catalog,notify}=useApp();
  const [data,setData]=useState(null),[loading,setLoading]=useState(true),[error,setError]=useState(''),[open,setOpen]=useState(false),[busy,setBusy]=useState(false),[draft,setDraft]=useState(defaultNewsSubscription);
  const currentFilters=()=>({enabled:true,publisher:publisher||'all',category:category||'all',schoolId:publisher==='school'&&school?school:null});
  const schools=[...catalog.universities].sort((a,b)=>a.name.localeCompare(b.name,'vi'));
  async function load(){setLoading(true);setError('');try{setData(await api('/news-subscription'));}catch(e){setError(e.message);}finally{setLoading(false);}}
  useEffect(()=>{let active=true;api('/news-subscription').then(value=>{if(active)setData(value);}).catch(e=>{if(active)setError(e.message);}).finally(()=>{if(active)setLoading(false);});return()=>{active=false;};},[user.id]);
  const subscription=data?.subscription;
  function edit(){setError('');setDraft(subscription?.enabled?{enabled:true,publisher:subscription.publisher,category:subscription.category,schoolId:subscription.schoolId}:currentFilters());setOpen(true);}
  async function save(input){
    if(busy)return;setBusy(true);setError('');
    try{const next=await api('/news-subscription','PUT',input);setData(next);setOpen(false);notify(input.enabled?(next.emailConfigured?'Đã đăng ký nhận tin mới qua email.':'Đã lưu đăng ký. Email sẽ được gửi sau khi UniGate cấu hình dịch vụ gửi thư.'):'Đã hủy nhận email tuyển sinh.');}
    catch(e){setError(e.message);}finally{setBusy(false);}
  }
  const schoolName=subscription?.schoolId&&schools.find(s=>s.id===subscription.schoolId)?.name;
  return <>
    <section className="news-subscription" aria-labelledby="news-subscription-heading">
      <span className="news-subscription-icon" aria-hidden="true">{subscription?.enabled?<BellRing size={23}/>:<Mail size={23}/>}</span>
      <div className="news-subscription-copy"><h2 id="news-subscription-heading">Không bỏ lỡ tin tuyển sinh bạn quan tâm</h2>
        {loading?<p role="status">Đang tải đăng ký nhận tin…</p>:subscription?.enabled?<>
          <p><strong className="news-subscribed"><Check size={15}/> {data.emailConfigured?'Đã đăng ký nhận email':'Đã lưu đăng ký · Chờ cấu hình email'}</strong></p>
          <p>{newsPublishers[subscription.publisher]}{schoolName&&` · ${schoolName}`} · {newsTopics[subscription.category]}<br/>Gửi đến <strong>{user.email}</strong>.</p>
        </>:<p>Chọn nguồn và chủ đề, nhận email tổng hợp khi có tin mới phù hợp. Không cần vào web kiểm tra mỗi ngày.</p>}
        <small>Tối đa một email mỗi ngày khi có bài mới. Không gửi lại kho tin cũ khi đăng ký hoặc đổi lựa chọn.</small>
        {data&&!data.emailConfigured&&<p className="news-email-pending">UniGate chưa cấu hình dịch vụ gửi email. Bạn vẫn có thể lưu lựa chọn; hệ thống chưa gửi thư thật.</p>}
        {!open&&<ErrorMessage>{error}</ErrorMessage>}
      </div>
      <div className="news-subscription-actions">{error&&!data?<Button onClick={load} busy={loading}>Thử tải lại đăng ký</Button>:<>
        <Button className={subscription?.enabled?'':'primary'} onClick={edit} disabled={loading||!data||busy}>{subscription?.enabled?<Settings size={17}/>:<Mail size={17}/>} {subscription?.enabled?'Đổi lựa chọn':'Đăng ký nhận tin qua email'}</Button>
        {subscription?.enabled&&<Button className="news-unsubscribe" busy={busy} onClick={()=>save({enabled:false,publisher:subscription.publisher,category:subscription.category,schoolId:subscription.schoolId})}>Hủy nhận email</Button>}
      </>}</div>
    </section>
    {open&&<Modal title={subscription?.enabled?'Quản lý đăng ký nhận tin':'Đăng ký nhận tin tuyển sinh'} onClose={()=>{if(!busy)setOpen(false);}}>
      <form className="news-subscription-form" onSubmit={event=>{event.preventDefault();save({...draft,enabled:true});}}>
        <p>Email nhận tin: <strong className="news-recipient">{user.email}</strong></p>
        <label>Nguồn tin muốn nhận<select value={draft.publisher} onChange={event=>setDraft({...draft,publisher:event.target.value,schoolId:null})}>{Object.entries(newsPublishers).map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></label>
        {draft.publisher==='school'&&<label>Trường muốn theo dõi<select value={draft.schoolId||''} onChange={event=>setDraft({...draft,schoolId:event.target.value||null})}><option value="">Tất cả trường</option>{schools.map(item=><option key={item.id} value={item.id}>{item.name}</option>)}</select></label>}
        <label>Chủ đề muốn nhận<select value={draft.category} onChange={event=>setDraft({...draft,category:event.target.value})}>{Object.entries(newsTopics).map(([value,label])=><option value={value} key={value}>{label}</option>)}</select></label>
        <Button type="button" disabled={busy} onClick={()=>setDraft(currentFilters())}>Dùng bộ lọc đang xem</Button>
        <p className="caption">Nguồn và chủ đề được kết hợp với nhau. Ví dụ: Bộ GD&ĐT + Học bổng chỉ nhận bài học bổng từ Bộ. Từ khóa tìm kiếm không dùng để đăng ký email.</p>
        <p className="caption">Có thể đổi hoặc hủy bất cứ lúc nào tại đây, hoặc dùng liên kết hủy trong email.</p>
        <ErrorMessage>{error}</ErrorMessage>
        <div className="news-subscription-form-actions"><Button type="button" disabled={busy} onClick={()=>setOpen(false)}>Để sau</Button><Button type="submit" className="primary" busy={busy}>{subscription?.enabled?'Lưu lựa chọn':'Xác nhận đăng ký'}</Button></div>
      </form>
    </Modal>}
  </>;
}
