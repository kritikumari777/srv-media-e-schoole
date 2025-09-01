import React, { useState, useRef } from 'react'
import Card1 from '../../utillComponents/card1'
import data from '../../content/data.json'
import "./../participatingSchools/sarticipating-schools.css"
import IconComponent from '../../utillComponents/IconComponent'
import videoImg from "./../../assets/video-img.svg"

const ParticipatingSchools = () => {
    const { cards, title, icon } = data.participatingSchools;
    const [isPlaying, setIsPlaying] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const audioRef = useRef(null);

    const handlePlayClick = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
                setIsPlaying(false);
            } else {
                audioRef.current.play();
                setIsPlaying(true);
            }
        }
    };

    const handleMuteToggle = () => {
        if (audioRef.current) {
            audioRef.current.muted = !isMuted;
            setIsMuted(!isMuted);
        }
    };

    return (
        <div className='es-participating-schools-container'>
            <div className="es-stats-banner">
                <div className="es-banner-border">
                    <div className="es-cards-container">
                        {cards.map((card) => (
                            <Card1
                                key={card.id}
                                text1={card.text1}
                                text2={card.text2}
                                text3={card.text3}
                            />
                        ))}
                    </div>
                </div>
            </div>
            <section className='es-icon-container'>
                <h1>{title}</h1>
                <div className="es-icon-row">
                    {icon.map((iconItem) => (
                        <IconComponent key={iconItem.id} id={iconItem.id} icon={iconItem.icon} />
                    ))}
                </div>
                <div className="es-icon-row">
                    {icon.map((iconItem) => (
                        <IconComponent key={iconItem.id} id={iconItem.id} icon={iconItem.icon} />
                    ))}
                </div>
            </section>
            <section>
                <div className="es-video-container">
                    <img className='es-video-width' src={videoImg} alt="video thumbnail" />
                    <div className="es-video-overlay">
                        <div className="es-play-controls">
                            <button 
                                className={`es-play-button ${isPlaying ? 'es-playing' : ''}`}
                                onClick={handlePlayClick}
                            >
                                {isPlaying ? (
                                    <span className="es-pause-icon">⏸</span>
                                ) : (
                                    <span className="es-play-icon">▶</span>
                                )}
                            </button>
                            <span className="es-play-text">Play Event Video</span>
                        </div>
                        {/* <button 
                            className={`es-mute-button ${isMuted ? 'es-muted' : ''}`}
                            onClick={handleMuteToggle}
                        >
                            {isMuted ? '🔇' : '🔊'}
                        </button> */}
                    </div>
                    <audio 
                        ref={audioRef}
                        onEnded={() => setIsPlaying(false)}
                        onPlay={() => setIsPlaying(true)}
                        onPause={() => setIsPlaying(false)}
                    >
                        <source src="/path-to-your-audio-file.mp3" type="audio/mpeg" />
                        Your browser does not support the audio element.
                    </audio>
                </div>
            </section>
        </div>
    )
}

export default ParticipatingSchools
