function ReelVideo({ video, headline, bullets, source }) {
  return (
    <div className="reel">
      <video
        className="reel-video"
        src={video}
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="reel-caption">
        <div className="reel-headline">{headline}</div>

        <div className="reel-bullets">
          {bullets.map((b, i) => (
            <p key={i}>• {b}</p>
          ))}
        </div>

        <div className="reel-source">{source}</div>
      </div>
    </div>
  );
}

export default ReelVideo;
