const days=n=>new Date(Date.now()-n*864e5).toISOString();
const places=[
  {
    "business_id": "cafe_01",
    "business_name": "Cafe One",
    "business_type": "cafe"
  },
  {
    "business_id": "restaurant_01",
    "business_name": "Urban Grill",
    "business_type": "restaurant"
  },
  {
    "business_id": "store_01",
    "business_name": "Style Hub",
    "business_type": "store"
  },
  {
    "business_id": "store_02",
    "business_name": "Tech Zone",
    "business_type": "store"
  },
  {
    "business_id": "entertainment_01",
    "business_name": "Fun Zone",
    "business_type": "entertainment"
  }
];
const comments=['Great coffee and friendly team.','The service was slow.','Nice atmosphere, good value.','Tables needed cleaning.','Good drinks, average service.','Loved the cappuccino!','Staff were very helpful.','Waited too long for the order.','Excellent experience.','Music was a little loud.'];
const ratings=[5,2,5,1,3,5,4,2,5,3];
const categories=['Food','Service','Price','Cleanliness','Service','Food','Service','Service','Food','Other'];
const feedbacks=comments.map((comment,i)=>({feedback_id:'demo-fb-'+(i+1),business_id:'cafe_01',customer_name:['Alex','Sam','Taylor','Jordan'][i%4],customer_email:'demo'+i+'@example.invalid',rating:ratings[i],comment,sentiment:ratings[i]>3?'Positive':ratings[i]<3?'Negative':'Neutral',severity:ratings[i]<3?'High':'Low',category:categories[i],created_at:days(i)}));
const complaints=[{ticket_id:'DEMO-101',feedback_id:'demo-fb-2',business_id:'cafe_01',priority:'normal',status:'open',created_at:days(1),due_at:days(-0.3),escalation_level:0},{ticket_id:'DEMO-102',feedback_id:'demo-fb-4',business_id:'cafe_01',priority:'critical',status:'in_progress',created_at:days(3),due_at:days(1),escalation_level:1},{ticket_id:'DEMO-103',feedback_id:'demo-fb-8',business_id:'cafe_01',priority:'normal',status:'resolved',created_at:days(7),resolved_at:days(6),due_at:days(6),escalation_level:0}];
const customers=[{customer_id:'demo-c1',business_id:'cafe_01',customer_name:'Alex',customer_email:'alex@example.invalid',total_visits:6,average_rating:4.8,vip_status:'true'},{customer_id:'demo-c2',business_id:'cafe_01',customer_name:'Sam',customer_email:'sam@example.invalid',total_visits:2,average_rating:3.5,vip_status:'false'}];
module.exports={places,feedbacks,complaints,customers,reports:[]};
