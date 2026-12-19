// Public configuration only. Never paste API keys or private order data here.
// To launch, publish your shipping and returns terms and verify each link in Square.
const shop = {
  live: false,
  terms: "",
  items: [
    { id:"cargo", group:"Bottoms", brand:"Galaxy by Harvic", name:"Fleece cargo pants", price:30,
      description:"Black fleece-lined sweatpants with cargo pockets and an open hem.",
      photo:"", sizes:{
        S:{available:false,url:""}, M:{available:false,url:""},
        L:{available:false,url:""}, XL:{available:false,url:""}
      }},
    { id:"denim", group:"Tops", brand:"Blue Age", name:"Distressed denim shirt", price:30,
      description:"Medium wash denim with distressed detailing.",
      photo:"", sizes:{
        S:{available:false,url:""}, M:{available:false,url:""},
        L:{available:false,url:""}, XL:{available:false,url:""}
      }},
    { id:"tee", group:"Tops", brand:"PRO 5", name:"Super heavy tee", price:18,
      description:"Black short-sleeve T-shirt. This first release is available in 3XL Tall sizing only.",
      photo:"", sizes:{"3XL Tall":{available:false,url:""}}},
    { id:"watch", group:"Accessories", brand:"Elliot Havok", name:"Racer chronograph", price:35,
      description:"A 42 mm chronograph with a sapphire-blue dial and brown strap.",
      photo:"", sizes:{"42 mm":{available:false,url:""}}}
  ]
};
