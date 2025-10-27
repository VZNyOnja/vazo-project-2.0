import './Lecteur.css';
import { useState, useRef } from 'react';

export function Lecteur() {
  const [audioProgress, setAudioProgress] = useState(0);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [musicCurrentTime, setMusicCurrentTime] = useState('00:00');
  const [musicTotalLength, setMusicTotalLength] = useState('--:--');
  const [volume, setVolume] = useState(100);
  const [isLyricsVisible, setIsLyricsVisible] = useState(false);
  const currentAudio = useRef();

  const handleMusicProgress = (e) => {
    setAudioProgress(e.target.value);
    currentAudio.current.currentTime = e.target.value * currentAudio.current.duration / 100;
  }

  const handleAudioPlay = () => {
    if (currentAudio.current.paused) {
      currentAudio.current.play();
      setIsAudioPlaying(true);
    } else {
      currentAudio.current.pause();
      setIsAudioPlaying(false);
    }
  }

  const handleAudioUpdate = () => {
    // Input total length of the audio
    let minutes = Math.floor(currentAudio.current.duration / 60);
    let seconds = Math.floor(currentAudio.current.duration % 60);
    let musicTotalLength0 = `${minutes < 10 ? `0${minutes}` : minutes}:${seconds < 10 ? `0${seconds}` : seconds}`;

    setMusicTotalLength(musicTotalLength0);

    // Input Music Current Time
    let currentMin = Math.floor(currentAudio.current.currentTime / 60);
    let currentSec = Math.floor(currentAudio.current.currentTime % 60);
    let musicCurrentT = `${currentMin < 10 ? `0${currentMin}` : currentMin}:${currentSec < 10 ? `0${currentSec}` : currentSec}`;

    setMusicCurrentTime(musicCurrentT);

    const progress = parseInt((currentAudio.current.currentTime / currentAudio.current.duration) * 100);
    setAudioProgress(isNaN(progress) ? 0 : progress);
  };

  const handleVolumeChange = (e) => {
    const newVolume = e.target.value;
    setVolume(newVolume);
    currentAudio.current.volume = newVolume / 100;
  };

  return (
    <>
      <div className="music-player-container">
        <audio src="/audio/IZY_Henika.mp3"
          ref={currentAudio}
          onTimeUpdate={handleAudioUpdate}
        >
        </audio>
        <div className="music-player-details">
          <img src="/images/default-cover.jpg" alt="Song's image" className="music-image" />
          <div className="music-info">
            {/* <div className="music-player">Music Player</div> */}

            <div className="marquee-container">
              <div className="music-title">IZY</div>
            </div>

            <div className="marquee-container">
              <div className="singer">Henika</div>
            </div>
          </div>
        </div>

        <div className="music-player-controller">
          <div className="controls">
            <img src="/images/previous-lecteur.png" alt="previous" className="previous" />
            <img src={isAudioPlaying ? "/images/pause-lecteur.png" : "/images/play-lecteur.png"} alt="play or pause" className="play pause" onClick={handleAudioPlay} />
            <img src="/images/next-lecteur.png" alt="next" className="next" />
          </div>

          <div className="current-time">{musicCurrentTime}</div>

          <input type="range" name="music-bar" className="music-bar" value={audioProgress} onChange={handleMusicProgress} />

          <div className="end-time">{musicTotalLength}</div>

          <div className="volume-control">
            <img src="/images/volume.png" alt="volume" className="volume-icon" />
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
              className="volume-slider"
            />
          </div>

          <div className="arrow" onClick={() => setIsLyricsVisible(true)}>
            <img src="/images/arrow-above.png" alt="Icône flèche haut" className="arrow-icon" />
          </div>
        </div>
      </div>

      {/* Fenêtre des lyrics eto */}
      {
        isLyricsVisible && (
          <div className="lyrics-overlay">
            <div className="lyrics-content">
              <button className="close-button" onClick={() => setIsLyricsVisible(false)}>✖</button>
              <div className="lyrics-left">
                <img src="/images/default-cover.jpg" alt="cover" className="lyrics-cover" />
              </div>
              <div className="lyrics-right">
                <h2>IZY — Henika</h2>
                <p>
                  Izay rehetra ilaiko D ao aminao<br />
                  Ao aminao oh<br />
                  Ao aminao oh<br />
                </p>
              </div>
            </div>
          </div>
        )
      }
    </>
  );
}