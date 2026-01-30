import { useNavigate } from "react-router-dom";

function CategoryCard({ icon, title, description }) {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/reels/${title}`);
  };

  return (
    <div
      onClick={handleClick}
      className="group relative max-w-fit cursor-pointer rounded-3xl border border-yellow-400/40 bg-black/70 p-10 text-yellow-100 shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-yellow-400/70 hover:shadow-yellow-400/10"
    >
      <div className="absolute inset-0 rounded-3xl bg-white/5 opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>

      <div className="relative z-10 flex flex-col gap-6">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-yellow-400/40 text-yellow-300 text-xl">
          <img src={icon} alt="" />
        </div>

        <h1 className="font-semibold font-serif tracking-wide text-yellow-200 max-w-fit">
          {title}
        </h1>

        <div className="h-px w-12 bg-yellow-400/40"></div>

        <p className="text-sm leading-relaxed text-yellow-200/70">
          {description}
        </p>
      </div>
    </div>
  );
}

export default CategoryCard;
