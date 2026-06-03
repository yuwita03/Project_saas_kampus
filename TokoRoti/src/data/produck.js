import breadImg from "./Img/Bread/Danish-Coklat-Belepotan.jpg"
import rotiImg from "./Img/Bread/Korean-Garlic-Cream-Cheese.jpeg"
import cakeImg from "./Img/cake/Lemon-Tart-15-X-15-Cm.jpeg"
import donatImg from "./Img/donut/black-jack.jpg"
import pudding from "./Img/pudding/Panna-Cotta-Cendol-Cup.jpeg"

const product = [
    {id:1, name:"Roti Kacang", category:"Roti", price:7000, img:breadImg, desc:"", process:false} ,
    {id:2, name:"Korean Garlic Cream Cheese", category:"Roti", price:12000, img:rotiImg, desc:"", process:false} ,
    {id:3, name:"Kue Keju", category:"Kue", price:20000, img:cakeImg, process:false},
    {id:4, name:"Donat 8 Rasa", category:"Donat", price:40000, img:donatImg, process:true},
    {id:5, name:"Es Teh Manis Anget Ga Pake Gula", category:"SideMenu", price:5000, img:pudding, process:true}
]

export default product