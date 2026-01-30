import { useEffect } from "react";
import { useParams } from "react-router-dom";
import ReelVideo from "../Components/Reels/ReelVideo";
import { ReelsData } from "../components/Reels/ReelsData";
import "../styles/Reels.css";

export default function Reels() {
  const { category } = useParams();

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const filteredReels = ReelsData.filter(
    (reel) => reel.category.toLowerCase() === category.toLowerCase()
  );

  return (
    <div className="reels-container">
      {filteredReels.map((reel) => (
        <ReelVideo
          key={reel._id}
          video={reel.video}
          headline={reel.headline}
          bullets={reel.bullets}
          source={reel.source}
        />
      ))}
    </div>
  );
}
