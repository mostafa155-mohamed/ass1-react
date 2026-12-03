
import { useState, useMemo } from "react";
import { Search, Grid, List } from "lucide-react";
import { posts, categories } from "../data/posts";
import PostCard from "../components/PostCard";

export default function Blog() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("الكل");
  const [view, setView] = useState("grid");
  const [currentPage, setCurrentPage] = useState(1);

  const postsPerPage = 6;
  const filteredPosts = useMemo(() => { return posts.filter(post => {

      const matchesSearch =
        post.title.toLowerCase().includes(search.toLowerCase()) ||
        post.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "الكل" || post.category === category;

      return matchesSearch && matchesCategory;

    });

  }, [search, category]);

  const totalPages = Math.ceil(
    filteredPosts.length / postsPerPage
  );

  const startIndex = (currentPage - 1) * postsPerPage;

  const currentPosts = filteredPosts.slice(
    startIndex,
    startIndex + postsPerPage
  );

  function handleSearch(e) {
    setSearch(e.target.value);
    setCurrentPage(1);
  }

  function handleCategory(cat) {
    setCategory(cat);
    setCurrentPage(1);
  }

  return (
    <main className="blog-page">

      <section className="page-banner">
        <h1>استكشف مقالاتنا</h1>
        <p>اكتشف أحدث المقالات والنصائح في عالم التصوير</p>
      </section>

      <section className="section">

        <div className="blog-toolbar">
          <div className="search-box"> <Search size={20} />
            <input type="text" placeholder="ابحث عن مقال..." value={search} onChange={handleSearch}/>
          </div>

          <div className="view-buttons">
            <button className={view === "grid" ? "active" : ""} onClick={() => setView("grid")} aria-label="Grid view" > <Grid />
            </button>
            
             <button
              className={view === "list" ? "active" : ""} onClick={() => setView("list")} aria-label="List view"> <List />
            </button>
          </div>

        </div>

<div className="categories">
  {categories.map((cat) => (
    <button key={cat.name} className={category === cat.name ? "selected" : ""} onClick={() => handleCategory(cat.name)}> {cat.name}
    </button>
  ))}
</div>
        {currentPosts.length > 0 ? (
          <div className={view === "grid" ? "posts-grid" : "posts-list"}>
            {currentPosts.map(post => (
              <PostCard key={post.id} post={post} list={view === "list"}/>
            ))}
          </div>) : ( <div className="empty-state"><h2>لا توجد مقالات!</h2><p>جرب البحث بكلمة أخرى.</p>
          </div>  )}

        {totalPages > 1 && (
          <div className="pagination">
            <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)} > السابق </button>

            {Array.from(
              { length: totalPages },
              (_, index) => index + 1 ).map(page => (
 
              <button key={page} className={currentPage === page ? "active" : ""} onClick={() => setCurrentPage(page)}> {page} </button>
            ))}

            <button  disabled={currentPage === totalPages}  onClick={() => setCurrentPage(p => p + 1)} > التالي  </button>
          </div>
        )}
      </section>
    </main>
  );
}
