const cloudinary = require('cloudinary').v2;
// import {v2 as cloudinary from 'cloudinary'}
const dotenv= require('dotenv');
dotenv.config();
cloudinary.config({
    cloud_name:"dntjfnitz",
    api_key:process.env.API_KEY,
    api_secret:process.env.API_SECRET
});

(async function(){
    const result = await cloudinary.uploader.upload('./three.jpg');
    console.log(result);
   const url = cloudinary.url(result.public_id,{
        fetch_format:'auto',
        quality:'auto',
        gravity:'auto',
        crop:'fill',
        width:200,
        height:100
    })
    console.log(url);
})();

const url = cloudinary.url('https://res.cloudinary.com/dntjfnitz/image/upload/v1768682269/pexels-irfan-rahat-164426592-15529573_p4hm4f.jpg',{
        fetch_format:'auto',
        quality:'auto'
})
console.log(url)