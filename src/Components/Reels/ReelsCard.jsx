const ReelCard = ({ reel }) => {
  return (
    <article className="reel-card">
      <video
        src={reel.video}
        autoPlay
        muted
        loop
        playsInline
        className="reel-video"
      />

      <div className="reel-overlay">
        <h2>{reel.headline}</h2>

        <ul>
          {reel.bullets.map((bullet, i) => (
            <li key={i}>{bullet}</li>
          ))}
        </ul>

        <div className="reel-footer">
          <span>{reel.source}</span>
          <span>{new Date(reel.publishedAt).toDateString()}</span>
        </div>
      </div>
    </article>
  );
};

export default ReelCard;
