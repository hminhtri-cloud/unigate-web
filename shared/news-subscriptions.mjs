export const newsPublishers={all:'Tất cả nguồn',ministry:'Bộ GD&ĐT',school:'Các trường'};
export const newsTopics={all:'Tất cả',guidance:'Quy chế & hướng dẫn',exam:'Kỳ thi',scholarship:'Học bổng',overview:'Tổng hợp tuyển sinh'};
export const defaultNewsSubscription={enabled:false,publisher:'all',category:'all',schoolId:null};

export function matchesNewsSubscription(article,subscription){
  return subscription.enabled&&
    (subscription.publisher==='all'||(subscription.publisher==='ministry'?article.sourceId==='MOET':article.sourceId!=='MOET'))&&
    (subscription.category==='all'||subscription.category===article.category)&&
    (!subscription.schoolId||subscription.schoolId===article.sourceId);
}

export function pendingSubscriptionNews(articles,subscription,baselineIds){
  const known=new Set(baselineIds);
  return articles.filter(article=>!known.has(article.id)&&matchesNewsSubscription(article,subscription))
    .sort((a,b)=>a.date.localeCompare(b.date)||a.id.localeCompare(b.id));
}
