import React, { useState } from "react";
// import axios from 'axios';
import Spinner from "./Spinner";
import useGif from "../hooks/useGif";
// const API_KEY = 'mAUdaGqO4mxJ8g9dOZQQ2fsRMzLICbZj';



const Tag = () => {
  // const [gif, setgif] = useState('');
  // const [loading, setloading] = useState('false');
  const [tag, settag] = useState('bike');
  // async function fetchData() {
  //   setloading(true);
  //   const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;
  //   const { data } = await axios.get(url);
  //   console.log(data);
  //   const imgurl = data.data.images.downsized_medium.url;
  //   setgif(imgurl);
  //   setloading(false);
  // }
  // useEffect(() => {
  //   fetchData();
  // }, []);
  const {gif,loading,fetchData} = useGif();
  function clickhandler() {
    fetchData();
  }
  function changehandler(event) {
    settag(event.target.value);
  }
  return (<div className="w-1/2 bg-blue-500 rounded-lg mt-[20px] flex flex-col items-center mt-[15px]">
    <h1>Random {tag} GIF</h1>
    {
      loading ? (<Spinner />) : (<img src={gif} width="450" alt="none" />)
    }
    <input className="w-10/12 text-lg py-2 rounded-lg mb[3px] text-center"
      onChange={changehandler} value={tag} />
    <button onClick={clickhandler} className="w-1/2 bg-white mt-[10px] mb-[20px]">GENERATE</button>
  </div>);
}
export default Tag;