const categories = [
  "Technology",
  "Business",
  "World",
  "Sports",
  "Health"
];

const CategoryTabs = ({ activeCategory, setActiveCategory }) => {
    return (
        <div className="reels-categories">
        {categories.map(cat => (
            <button
            key={cat}
            className={activeCategory === cat ? "active" : ""}
            onClick={() => setActiveCategory(cat)}
            >
            {cat}
            </button>
        ))}
        </div>);
}

export default CategoryTabs;