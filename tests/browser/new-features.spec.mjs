import {test,expect} from '@playwright/test';
import {checkedAt,majors,universities} from '../../data/catalog.mjs';
import {encodeSharedCompare,encodeSharedPlan} from '../../shared/plan-share.mjs';

async function expectFits(page){
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
}

for(const width of [1440,390])test(`complete new features suite at ${width}px`,async({page})=>{
  const errors=[];
  page.on('pageerror',err=>errors.push(err.message));
  await page.setViewportSize({width,height:900});

  await page.route('**/api/**',async route=>{
    const path=new URL(route.request().url()).pathname;
    if(path==='/api/catalog')return route.fulfill({json:{updatedAt:checkedAt,majors,universities}});
    if(path==='/api/me')return route.fulfill({status:401,json:{error:'Chưa đăng nhập'}});
    return route.fulfill({status:401,json:{error:'Chưa đăng nhập'}});
  });

  // 1. Public shared links work without authentication
  const sampleMajors=majors.slice(0,2);
  const planToken=encodeSharedPlan({ownerName:'Minh Khôi',wishes:sampleMajors.map((m,i)=>({majorId:m.id,note:`Ghi chú ${i+1}`}))});
  await page.goto(`/#/shared-plan?d=${encodeURIComponent(planToken)}`);
  await expect(page.getByRole('heading',{name:/Kế hoạch nguyện vọng của Minh Khôi/})).toBeVisible();
  await expect(page.locator('.shared-plan-row')).toHaveCount(2);
  await expectFits(page);

  const compareIds=encodeSharedCompare(sampleMajors.map(m=>m.id));
  await page.goto(`/#/shared-compare?ids=${encodeURIComponent(compareIds)}`);
  await expect(page.getByRole('heading',{name:'Bảng so sánh ngành & trường được chia sẻ'})).toBeVisible();
  await expect(page.locator('.comparison-table')).toBeVisible();
  await expectFits(page);

  // 2. Demo Mode 1-click entry on Auth screen + Hero Holland + Sidebar order
  await page.goto('/#/');
  await expect(page.getByRole('button',{name:/Xem thử nhanh/})).toBeVisible();
  if(width===1440)await page.screenshot({path:'test-results/feature-auth-apple-1440.png',fullPage:true});
  await page.getByRole('button',{name:/Xem thử nhanh/}).click();
  await expect(page.getByRole('heading',{name:/Chào Khôi/})).toBeVisible();
  await expect(page.locator('.demo-banner')).toBeVisible();
  await expect(page.locator('.next-action')).toContainText('KHÁM PHÁ BẢN THÂN');
  await expectFits(page);
  if(width===1440)await page.screenshot({path:'test-results/feature-dashboard-holland-1440.png',fullPage:true});

  // 2b. Unified Khám phá bản thân (Holland results merged + rich narrative)
  await page.goto('/#/holland');
  await expect(page.getByRole('tab',{name:/Kết quả Holland/})).toBeVisible();
  await expect(page.locator('.holland-rich-copy')).toBeVisible();
  await expect(page.locator('.holland-traits')).toBeVisible();
  await expectFits(page);
  if(width===1440)await page.screenshot({path:'test-results/feature-holland-merged-1440.png',fullPage:true});

  // 2c. Điểm & phương thức: separated Save button + composite estimates + unpublished composite list
  await page.goto('/#/admission-scores');
  await expect(page.getByRole('button',{name:'Lưu hồ sơ',exact:true})).toBeVisible();
  await expect(page.locator('.composite-estimate-panel')).toBeVisible();
  await expect(page.locator('.composite-card')).toHaveCount(11);
  await expect(page.locator('.composite-unpublished-item')).toHaveCount(5);
  await expectFits(page);
  if(width===1440)await page.screenshot({path:'test-results/feature-scores-composite-1440.png',fullPage:true});

  // 3. Wishes & Compare inline picker + Simplified Lookup
  await page.goto('/#/wishes');
  await expect(page.getByRole('heading',{name:'Danh sách của riêng bạn'})).toBeVisible();
  await expect(page.getByRole('button',{name:/In \/ Lưu PDF/})).toBeVisible();
  await expect(page.getByRole('button',{name:/Chia sẻ link/})).toBeVisible();
  await expect(page.locator('.wish-row').first()).toBeVisible();
  await expectFits(page);

  await page.goto('/#/compare');
  await expect(page.locator('.compare-picker')).toBeVisible();
  await page.getByLabel('Tìm chương trình để so sánh').fill('UIT');
  await expect(page.locator('.compare-result-row').first()).toBeVisible();
  await expectFits(page);
  if(width===1440)await page.screenshot({path:'test-results/feature-compare-1440.png',fullPage:true});

  await page.goto('/#/lookup');
  await page.getByLabel('Tìm ngành hoặc trường').fill('UIT');
  await expect(page.locator('.major-card').first()).toBeVisible();
  await expectFits(page);
  if(width===1440)await page.screenshot({path:'test-results/feature-lookup-1440.png',fullPage:true});

  // 4. Choose Universities: Clean school cards, direct score comparison, and Score Simulator
  await page.goto('/#/universities');
  await expect(page.locator('.score-simulator')).toBeVisible();
  await expect(page.locator('.score-simulator')).not.toHaveAttribute('open','');
  await page.locator('.school-choice-card').first().getByRole('button',{name:/^Xem \d+ chương trình/}).click();
  await expect(page.locator('.card-score-compare').first()).toBeVisible();
  await expect(page.locator('.major-card-clean').first()).not.toContainText('Chỉ số sở thích');
  if(width===1440)await page.screenshot({path:'test-results/feature-schools-clean-1440.png',fullPage:true});
  await page.locator('.score-simulator > summary').click();
  await expect(page.locator('.sim-sliders input[type="range"]').first()).toBeVisible();
  await expectFits(page);

  // 5. Exam Tools: Score/Priority/Bonus Calculator (auto-filled from saved scores), Cost, FAQ
  await page.goto('/#/tools');
  await expect(page.getByRole('heading',{name:'Công cụ & Hỏi đáp mùa thi'})).toBeVisible();
  await expect(page.getByText(/Đã tự động điền điểm thi/)).toBeVisible();
  await expect(page.getByLabel('Điểm cộng chứng chỉ ngoại ngữ')).toHaveValue('1');
  await expectFits(page);
  if(width===1440)await page.screenshot({path:'test-results/feature-tools-1440.png',fullPage:true});

  await page.getByRole('tab',{name:/Ước tính chi phí/}).click();
  await expect(page.getByText(/Chênh lệch ước tính giữa 2 phương án/)).toBeVisible();
  await expectFits(page);

  await page.getByRole('tab',{name:/Thuật ngữ & FAQ/}).click();
  await page.getByLabel('Tìm thuật ngữ tuyển sinh').fill('lọc ảo');
  await expect(page.getByText(/Lọc ảo toàn quốc là gì/)).toBeVisible();
  await expectFits(page);

  // 6. Insights: Field Benchmarks Chart + Real Leaflet OpenStreetMap Multi-Campus Map
  await page.goto('/#/insights');
  await expect(page.getByRole('heading',{name:'Mặt bằng ngành & Bản đồ trường'})).toBeVisible();
  await expect(page.locator('.benchmark-row').first()).toBeVisible();
  await expectFits(page);

  await page.getByRole('tab',{name:/Bản đồ 99 trường/}).click();
  await expect(page.locator('.leaflet-map-container')).toBeVisible();
  await expect(page.locator('.leaflet-container')).toBeVisible();
  await expect(page.locator('.map-campus-list button')).toHaveCount(2);
  await expect(page.locator('.map-campus-list').getByText(/Làng ĐH Quốc gia/).first()).toBeVisible();
  await page.getByRole('button',{name:'Làng ĐH Thủ Đức',exact:true}).click();
  await expect(page.locator('.ug-leaflet-logo-pin').first()).toBeVisible();
  await expectFits(page);
  if(width===1440)await page.screenshot({path:'test-results/feature-map-1440.png',fullPage:true});

  // 7. School Detail Hub
  await page.goto('/#/school?id=UIT');
  await expect(page.getByRole('heading',{name:/Trường Đại học Công nghệ Thông tin/})).toBeVisible();
  await expect(page.locator('.school-hub-stats')).toBeVisible();
  await expectFits(page);
  if(width===1440)await page.screenshot({path:'test-results/feature-school-1440.png',fullPage:true});

  // 8. Data Coverage Dashboard on #/sources
  await page.goto('/#/sources');
  await expect(page.locator('.coverage-dashboard')).toBeVisible();
  await expect(page.locator('.coverage-bar-row')).toHaveCount(6);
  await expectFits(page);
  if(width===1440)await page.screenshot({path:'test-results/feature-sources-1440.png',fullPage:true});

  // 9. Counselor Separate Workspace: Overview, Classes & Join Code, Students, Exam Library, 2-Way Q&A Chat, News
  await page.locator('.demo-role-switcher').getByRole('button',{name:'Cố vấn THPT',exact:true}).click();
  await expect(page.getByRole('heading',{name:/Tổng quan Cố vấn/})).toBeVisible();
  // Sidebar must be Counselor-only (no student Nguyện vọng link) and include Tin tuyển sinh + Kho đề thi
  await expect(page.locator('.sidebar').getByRole('link',{name:/Nguyện vọng/})).toHaveCount(0);
  await expect(page.locator('.sidebar').getByRole('link',{name:'Tin tuyển sinh',exact:true})).toBeVisible();
  await expect(page.locator('.sidebar').getByRole('link',{name:'Kho đề thi & Tài liệu',exact:true})).toBeVisible();
  await expectFits(page);
  if(width===1440)await page.screenshot({path:'test-results/feature-counselor-overview-1440.png',fullPage:true});

  await page.goto('/#/counselor-classes');
  await expect(page.locator('.join-code-value').filter({hasText:'UG-12A1'})).toBeVisible();
  if(width===1440)await page.screenshot({path:'test-results/feature-counselor-classes-1440.png',fullPage:true});

  await page.goto('/#/counselor-exams');
  await expect(page.getByRole('heading',{name:'Kho đề thi & Tài liệu ôn tập'})).toBeVisible();
  await page.getByRole('button',{name:/Thêm đề thi \/ tài liệu/}).click();
  await page.getByLabel('Tiêu đề đề thi / tài liệu').fill('Đề thi thử Toán 2026 - THPT Mẫu UniGate (Lần 1)');
  await page.getByRole('button',{name:/Lưu vào kho đề/}).click();
  await expect(page.getByText('Đề thi thử Toán 2026 - THPT Mẫu UniGate (Lần 1)')).toBeVisible();
  await expectFits(page);
  if(width===1440)await page.screenshot({path:'test-results/feature-counselor-exams-1440.png',fullPage:true});

  await page.goto('/#/counselor-students');
  await expect(page.locator('.student-roster-item')).toHaveCount(6);
  await page.getByLabel('Nội dung góp ý tư vấn cho học sinh').fill('Ưu tiên giữ UIT ở NV1 và thêm 1 ngành dự phòng khối A00.');
  await page.getByRole('button',{name:/Gửi góp ý tới học sinh/}).click();
  await expect(page.getByText('Ưu tiên giữ UIT ở NV1 và thêm 1 ngành dự phòng khối A00.')).toBeVisible();

  await page.goto('/#/counselor-messages');
  await page.getByLabel('Nhập tin nhắn trả lời học sinh').fill('Cô đã xem điểm, em cứ yên tâm đặt UIT ở NV1 nhé!');
  await page.getByRole('button',{name:'Gửi',exact:true}).click();
  await expect(page.locator('.chat-thread').getByText('Cô đã xem điểm, em cứ yên tâm đặt UIT ở NV1 nhé!')).toBeVisible();
  if(width===1440)await page.screenshot({path:'test-results/feature-counselor-chat-1440.png',fullPage:true});

  // Switch back to Student: verify Counselor Feedback on Wishes + Student Classroom Hub (Leave & Rejoin by Code + Chat + Exam Library)
  await page.locator('.demo-role-switcher').getByRole('button',{name:'Học sinh',exact:true}).click();
  await page.goto('/#/wishes');
  await expect(page.locator('.counselor-feedback-card')).toContainText('Ưu tiên giữ UIT ở NV1');

  await page.goto('/#/student-counselor');
  await expect(page.getByText('Cô đã xem điểm, em cứ yên tâm đặt UIT ở NV1 nhé!')).toBeVisible();
  await page.getByRole('tab',{name:/Kho đề thi/}).click();
  await expect(page.getByText('Đề thi thử Toán 2026 - THPT Mẫu UniGate (Lần 1)')).toBeVisible();
  await page.getByRole('button',{name:/Rời lớp/}).click();
  await page.getByLabel('Nhập mã lớp để tham gia').fill('UG-12A1');
  await page.getByRole('button',{name:'Tham gia lớp',exact:true}).click();
  await expect(page.getByText(/MÃ LỚP UG-12A1/)).toBeVisible();
  await expectFits(page);
  if(width===1440)await page.screenshot({path:'test-results/feature-student-counselor-1440.png',fullPage:true});

  // 10. Admin Separate Workspace: Overview, Universities, Majors CRUD + CSV Import, Users, Logs
  await page.locator('.demo-role-switcher').getByRole('button',{name:'Quản trị',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Tổng quan quản trị hệ thống'})).toBeVisible();
  // Sidebar must be Admin-only (no student Khám phá bản thân link)
  await expect(page.locator('.sidebar').getByRole('link',{name:/Khám phá bản thân/})).toHaveCount(0);
  await expect(page.locator('.kpi-tile')).toHaveCount(4);
  await expectFits(page);
  if(width===1440)await page.screenshot({path:'test-results/feature-admin-overview-1440.png',fullPage:true});

  await page.goto('/#/admin-majors');
  await page.getByRole('button',{name:/Nhập CSV \/ JSON/}).click();
  await page.getByRole('button',{name:'Kiểm tra & Xem trước',exact:true}).click();
  await expect(page.getByText(/3 dòng hợp lệ/)).toBeVisible();
  await page.getByRole('button',{name:/Xác nhận lưu 3 bản ghi/}).click();
  if(width===1440)await page.screenshot({path:'test-results/feature-admin-majors-1440.png',fullPage:true});

  await page.goto('/#/admin-users');
  await expect(page.locator('.clean-table tbody tr').first()).toBeVisible();
  await expectFits(page);

  expect(errors).toEqual([]);
});
