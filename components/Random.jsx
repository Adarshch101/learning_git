import React, { useEffect, useState } from "react";
import axios from 'axios';
import Spinner from "./Spinner";
const API_KEY = 'mAUdaGqO4mxJ8g9dOZQQ2fsRMzLICbZj';



const Random = ()=> {
  const [gif,setgif] = useState('');
const [loading,setloading] = useState('false');

  async function fetchData(){
    setloading(true);
    const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
    const {data} = await axios.get(url);
    console.log(data);
    const imgurl = data.data.images.downsized_medium.url;
    setgif(imgurl);
    setloading(false);
  }
  useEffect(()=>{
    fetchData();
  },[]);
  function clickhandler(){ 
    fetchData();
  }
  return (<div className="w-1/2 bg-green-500 rounded-lg mt-[20px] flex flex-col items-center mt-[15px]">
    <h1>A Random GIF</h1>
    {
      loading ? (<Spinner/>):(<img src={gif} width="450" alt="none"/>)
    }
    <button onClick={clickhandler} className="w-1/2 bg-white mb-[20px] mt-[10px]">GENERATE</button>
  </div>);
}
export default Random;