function Category({ categories, selectedCategory, setSelectedCategory, setCurrentPage }) {
  return (
    <div className="category">
      <strong>Categories: </strong>

      {categories.map((category) => (
        <button
          key={category}
          className={selectedCategory === category ? "active" : ""}
          onClick={() => {
            setSelectedCategory(category);
            setCurrentPage(1);
          }}
        >
          {category}
        </button>
      ))}
    </div>
  );
}

export default Category;