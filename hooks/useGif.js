// import React from "react";
import axios from "axios";
import { useEffect,useState } from "react";

const API_KEY = 'mAUdaGqO4mxJ8g9dOZQQ2fsRMzLICbZj';
const randomurl = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}`;
// const url = `https://api.giphy.com/v1/gifs/random?api_key=${API_KEY}&tag=${tag}`;

const useGif = (tag) => {
    const [gif, setgif] = useState('');
    const [loading, setloading] = useState('false');
    // const [tag, settag] = useState('bike');
    async function fetchData(tag) {
        setloading(true);
        const { data } = await axios.get(tag?`${randomurl}&tag=${tag}`:randomurl);
        console.log(data);
        const imgurl = data.data.images.downsized_medium.url;
        setgif(imgurl);
        setloading(false);
    }
    useEffect(() => {
        fetchData('bike');
    }, []);
    return {gif,loading,fetchData};
};

export default useGif;
