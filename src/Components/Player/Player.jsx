import React, { useEffect, useState } from 'react'
import './Player.css'
import back_arrow from '../../assets/back_arrow_icon.png'
import { useNavigate, useParams } from 'react-router-dom'

const Player = () => {
    const {id} = useParams();
    const navigate = useNavigate();
    const [apiData, setApiData] = useState({
        name : "",
        key : "",
        published_at : "",
        typeof : ""
    })
    const options = {
        method: 'GET',
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlM2FkY2UwODI0NmQzOWU0MDU0OTRmZWI1ZjRjNTRkNSIsIm5iZiI6MTc3NDE5MDM2Mi4zNDksInN1YiI6IjY5YmZmZjFhZTkyMGJhOTdjZWEyNTJiYyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.JWM65DUdr6qK2FPrRv13y3P1eTb_vWLNSY2EQ1MZakI'
        }
    };
    useEffect(()=>{
        fetch(`https://api.themoviedb.org/3/movie/${id}/videos`, options)
        .then(res => res.json())
        .then(res => setApiData(res.results[0]))
        .catch(err => console.error(err));
    },[])
    return (
        <div className='player'>
            <img src={back_arrow} alt="" onClick={()=>navigate('/')}/>
            <iframe width='90%' height='90%' src={`https://www.youtube.com/embed/${apiData.key}`} frameborder="0" title='trailer' allowFullScreen></iframe>
            <div className="player-info">
                <p>{apiData.published_at.slice(0,10)}</p>
                <p>{apiData.name}</p>
                <p>{apiData.typeof}</p>
            </div>
        </div>
    )
}

export default Player