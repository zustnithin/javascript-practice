export const MENU=[
{id:'biryani-hyd',name:'Hyderabadi Chicken Biryani',cat:'Biryani',price:349,veg:false,rating:4.9,emoji:'🍛',desc:'Dum-cooked, saffron, mirchi ka salan'},
{id:'biryani-veg',name:'Subz Dum Biryani',cat:'Biryani',price:249,veg:true,rating:4.6,emoji:'🍚',desc:'Seasonal vegetables, mint raita'},
{id:'butter-chicken',name:'Old Delhi Butter Chicken',cat:'Mains',price:379,veg:false,rating:4.9,emoji:'🍗',desc:'Tomato-makhani, charcoal chicken'},
{id:'paneer',name:'Shahi Paneer',cat:'Mains',price:299,veg:true,rating:4.7,emoji:'🧀',desc:'Cashew-cream royal gravy'},
{id:'dal',name:'Dal-e-Darbar',cat:'Mains',price:229,veg:true,rating:4.8,emoji:'🥣',desc:'Black dal simmered overnight'},
{id:'rogan',name:'Mutton Rogan Josh',cat:'Mains',price:449,veg:false,rating:4.8,emoji:'🍖',desc:'Kashmiri chillies, slow braise'},
{id:'kebab',name:'Galouti Kebab',cat:'Starters',price:329,veg:false,rating:4.9,emoji:'🍢',desc:'Melt-in-mouth, Lucknow style'},
{id:'tikka',name:'Paneer Tikka Angara',cat:'Starters',price:279,veg:true,rating:4.6,emoji:'🔥',desc:'Smoky, charred peppers'},
{id:'samosa',name:'Raj Kachori Chaat',cat:'Starters',price:179,veg:true,rating:4.5,emoji:'🥙',desc:'Crisp, tangy, royal chaat'},
{id:'naan',name:'Butter Naan',cat:'Breads',price:69,veg:true,rating:4.7,emoji:'🫓',desc:'Tandoor-fresh, white butter'},
{id:'paratha',name:'Warqi Paratha',cat:'Breads',price:89,veg:true,rating:4.6,emoji:'🥞',desc:'16-layer flaky paratha'},
{id:'kulcha',name:'Amritsari Kulcha',cat:'Breads',price:129,veg:true,rating:4.7,emoji:'🍞',desc:'Potato-stuffed, buttered'},
{id:'gulab',name:'Gulab Jamun (4 pc)',cat:'Desserts',price:149,veg:true,rating:4.8,emoji:'🍮',desc:'Warm, rose syrup'},
{id:'kulfi',name:'Kesar Pista Kulfi',cat:'Desserts',price:169,veg:true,rating:4.9,emoji:'🍦',desc:'Dense, saffron, pistachio'},
{id:'falooda',name:'Royal Falooda',cat:'Desserts',price:199,veg:true,rating:4.7,emoji:'🥤',desc:'Rose, basil seeds, kulfi scoop'}];
export const byId=id=>MENU.find(d=>d.id===id);
