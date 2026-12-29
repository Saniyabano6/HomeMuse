// Products yahan add karo, phir: python build.py
const U=id=>`https://images.unsplash.com/photo-${id}?w=800&q=80`;
const ROOMS={"living-room":"Living Room",bedroom:"Bedroom",bathroom:"Bathroom / Restroom",balcony:"Balcony",kitchen:"Kitchen","dining-room":"Dining Room","study-room":"Study Room","kids-room":"Kids Room",entrance:"Entrance / Hallway",office:"Office"};
const CATS=["Wall Art","Paintings","Wall Hangings","Tapestries","Mirrors","Vases","Artificial Flowers","Table Decor","Sculptures","Showpieces","Photo Frames","Lighting","Decorative Clocks","Handmade Decor","Gifts","Personalized Products"];
const IMG={living:"1618221195710-dd6b41faaea6",wall:"1513519245088-0e12902e5a38",paint:"1579783902614-a3fb3927b6a5",mirror:"1618220179428-22790b461013",vase:"1578500494198-246f612d3b3d",plant:"1485955900006-10f4d324d411",candle:"1603006905003-be475563bc59",chair:"1586023492125-27b2c045efd7",room:"1616486338812-3dadae4b4ace",sofa:"1555041469-a586c61ea9bc",gift:"1549465220-1a8b9238cd48"};
// id,name,category,price,mrp,colour,material,size,stock,popularity,rooms,image
const PRODUCTS=[
["sunset-wall-art","Sunset Arch Wall Art",0,1299,1699,"Terracotta","Canvas","40 x 60 cm",8,90,"living-room bedroom office","wall"],
["earth-painting","Abstract Earth Painting",1,1899,2499,"Brown","Canvas","60 x 90 cm",4,85,"living-room dining-room","paint"],
["macrame-hanging","Macrame Wall Hanging",2,899,1199,"Beige","Cotton","45 x 80 cm",10,70,"bedroom balcony","room"],
["boho-tapestry","Boho Sun Tapestry",3,999,1399,"Olive","Cotton","130 x 150 cm",6,55,"bedroom kids-room","chair"],
["arch-mirror","Arch Accent Mirror",4,2499,3199,"Gold","Glass and metal","45 x 75 cm",5,95,"bathroom entrance bedroom","mirror"],
["terracotta-vase","Terracotta Bloom Vase",5,899,1199,"Terracotta","Ceramic","24 cm",12,92,"living-room dining-room","vase"],
["faux-greens","Faux Green Planter",6,749,999,"Olive","Silk and ceramic","30 cm",15,80,"balcony bathroom office","plant"],
["serving-tray","Wooden Table Tray",7,699,899,"Brown","Wood","35 x 25 cm",9,50,"dining-room kitchen","sofa"],
["clay-sculpture","Clay Form Sculpture",8,1599,1999,"Ivory","Clay","28 cm",3,45,"living-room study-room","vase"],
["brass-showpiece","Brass Bird Showpiece",9,1199,1499,"Gold","Brass","18 cm",0,40,"entrance office","living"],
["frame-set","Gallery Frame Set",10,1299,1699,"Brown","Wood","Set of 5",7,75,"study-room entrance living-room","wall"],
["soy-lamp","Warm Glow Candle Light",11,499,649,"Ivory","Soy wax","200 g",20,88,"bedroom balcony bathroom","candle"],
["wall-clock","Minimal Wall Clock",12,1099,1399,"Ivory","Wood","30 cm",11,60,"kitchen study-room office","room"],
["handmade-bowl","Handmade Clay Bowl",13,599,799,"Terracotta","Clay","20 cm",14,65,"kitchen dining-room","vase"],
["gift-box","Home Comfort Gift Box",14,1499,1899,"Beige","Mixed","25 x 25 cm",6,78,"bedroom living-room","gift"],
["name-plate","Personalised Name Plate",15,999,1299,"Brown","Wood","30 x 15 cm",10,58,"entrance kids-room","chair"]
].map((a,i)=>({id:a[0],name:a[1],cat:CATS[a[2]],price:a[3],mrp:a[4],colour:a[5],material:a[6],size:a[7],stock:a[8],pop:a[9],added:i,rooms:a[10].split(" "),img:U(IMG[a[11]]),img2:U(IMG[a[11]=="room"?"living":"room"]),
amazon:"",flipkart:""})); // real product links yahan daalo
