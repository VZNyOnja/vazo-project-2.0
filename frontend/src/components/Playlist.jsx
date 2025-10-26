import './Playlist.css';

export function Playlist() {
  // Liste des musiques
  const listeMusique = [
    {
      pathAudio: "/audio/IZY_Henika.mp3",
      titre: "IZY",
      artist: "Henika",
      duration: "2:57"
    },
    {
      pathAudio: "/audio/Hallelujah - Leonard Cohen (Joseph Vincent Cover).mp3",
      titre: "Hallelujah",
      artist: "Leonard Cohen (Joseph Vincent Cover)",
      duration: "2:31"
    },
    {
      pathAudio: "/audio/Hallelujah - Leonard Cohen (Joseph Vincent Cover).mp3",
      titre: "Here I am to worship",
      artist: "Hillsong",
      duration: "6:34"
    },
    {
      pathAudio: "/audio/Hallelujah - Leonard Cohen (Joseph Vincent Cover).mp3",
      titre: "Hiaraka hivavaka",
      artist: "Rija Rasolondraibe",
      duration: "3:12"
    },
    {
      pathAudio: "/audio/Hallelujah - Leonard Cohen (Joseph Vincent Cover).mp3",
      titre: "Hiderako anao",
      artist: "Rija Rasolondraibe",
      duration: "3:42"
    },
    {
      pathAudio: "/audio/Hallelujah - Leonard Cohen (Joseph Vincent Cover).mp3",
      titre: "Pursue",
      artist: "Hillsong",
      duration: "7:20"
    },
    {
      pathAudio: "/audio/Hallelujah - Leonard Cohen (Joseph Vincent Cover).mp3",
      titre: "Sinking Deep",
      artist: "Hillsong",
      duration: "5:23"
    },
    {
      pathAudio: "/audio/Hallelujah - Leonard Cohen (Joseph Vincent Cover).mp3",
      titre: "LOVE",
      artist: "Joseph d'Af",
      duration: "3:57"
    }
  ];

  return (
    <div className="playlist">
      <div className="playlist-container">
        <p className="playlist-name">Playlist</p>
        <div className="music-list">
          {listeMusique.map((liste, index) => {
            return (
              <div key={index} className="music">
                <div className="info-music">
                  <img src="/images/play-playlist.png" alt="Bouton play ou pause" className="play-button pause-button" />
                  <img src="/images/default-cover.jpg" alt="" className="cover-music" />
                  <div className="the-music">
                    <div className="title-music">{liste.titre}</div>
                    <div className="singer-music">{liste.artist}</div>
                  </div>
                </div>
                <div className="manage-music">
                  <p className="duration">{liste.duration}</p>
                  <img src="/images/menu.png" alt="Icône de menu" className="menu" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}