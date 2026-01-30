import ReelCard from "./ReelsCard";

const ReelsFeed = ({ reels }) => {
  return (
    <section className="reels-feed">
      {reels.map(reel => (
        <ReelCard key={reel._id} reel={reel} />
      ))}
    </section>
  );
};

export default ReelsFeed;
