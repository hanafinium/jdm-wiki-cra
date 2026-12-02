import { useState, useEffect } from "react";
import Entry from "../components/Entry/Entry.jsx";
import NewsSection from "../components/NewsSection/NewsSection.jsx";
import { ArrowRight } from "lucide-react";

// Import Logos
import hondaLogo from "../logos/honda.png";
import toyotaLogo from "../logos/toyota.png";
import nissanLogo from "../logos/nissan.png";
import mitsubishiLogo from "../logos/mitsubishi.png";
import subaruLogo from "../logos/subaru.png";
import mazdaLogo from "../logos/mazda.png";
import suzukiLogo from "../logos/suzuki.png";
import daihatsuLogo from "../logos/daihatsu.png";

function Home() {
  const [latest, setLatest] = useState([]);
  useEffect(() => {
    const getLatest = async () => {
      try {
        const resp = await fetch("/api/posts/", {
          method: "GET",
          headers: { "Content-Type": "application/json" },
        });
        if (!resp.ok) {
          throw new Error("Network response was not ok");
        }
        const latestEntries = await resp.json();
        setLatest(latestEntries);
        console.log(latestEntries);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    getLatest();
  }, []);

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState(null);

  const brands = [
    { name: "Honda", logo: hondaLogo },
    { name: "Toyota", logo: toyotaLogo },
    { name: "Nissan", logo: nissanLogo },
    { name: "Mitsubishi", logo: mitsubishiLogo },
    { name: "Subaru", logo: subaruLogo },
    { name: "Mazda", logo: mazdaLogo },
    { name: "Suzuki", logo: suzukiLogo },
    { name: "Daihatsu", logo: daihatsuLogo },
  ];

  const performSearch = async (query) => {
    if (!query.trim()) {
      setSearchResults(null);
      return;
    }
    try {
      const resp = await fetch(
        `/api/posts/search?query=${encodeURIComponent(query)}`,
      );
      if (resp.ok) {
        const data = await resp.json();
        setSearchResults(data);
      }
    } catch (error) {
      console.error("Error searching:", error);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    performSearch(searchQuery);
  };

  const handleBrandClick = (brandName) => {
    performSearch(brandName);
  };

  return (
    <div className="home-page">
      <div
        className="hero-section"
        style={{
          backgroundColor: "var(--color-surface)",
          padding: "4rem 1rem",
          textAlign: "center",
          borderBottom: "1px solid var(--color-border)",
          marginBottom: "2rem",
        }}
      >
        <div className="container">
          <h1 style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>JDM Wiki</h1>
          <p
            style={{
              fontSize: "1.2rem",
              color: "var(--color-text-secondary)",
              marginBottom: "2rem",
            }}
          >
            The Ultimate Japanese Domestic Market Database
          </p>

          <form
            onSubmit={handleSearch}
            style={{
              maxWidth: "600px",
              margin: "0 auto",
              display: "flex",
              gap: "0.5rem",
            }}
          >
            <input
              type="text"
              style={{
                flex: 1,
                padding: "1rem",
                fontSize: "1.1rem",
                border: "1px solid var(--color-border)",
                borderRadius: "4px",
                outline: "none",
              }}
              placeholder="Search by model or maker (e.g., Civic, Toyota)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button
              type="submit"
              className="btn"
              style={{ fontSize: "1.1rem", padding: "0 2rem", backgroundColor: "var(--color-sufrace)" }}
            >
              Search
            </button>
          </form>
        </div>
      </div>

      <div className="container">
        {/* Brand Filter Section */}
        <section style={{ marginBottom: "3rem" }}>
          <h3
            style={{
              borderBottom: "2px solid var(--color-accent)",
              paddingBottom: "0.5rem",
              display: "inline-block",
              marginBottom: "1.5rem",
            }}
          >
            Browse by Brand
          </h3>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(120px, 1fr))",
              gap: "1rem",
            }}
          >
            {brands.map((brand) => (
              <div
                key={brand.name}
                onClick={() => performSearch(brand.name)}
                style={{
                  border: "1px solid var(--color-border)",
                  borderRadius: "8px",
                  padding: "1rem",
                  textAlign: "center",
                  cursor: "pointer",
                  backgroundColor: "white",
                  transition: "transform 0.2s, box-shadow 0.2s",
                  boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
                }}
                className="brand-card"
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 2px 4px rgba(0,0,0,0.05)";
                }}
              >
                <div
                  style={{
                    height: "60px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: "0.5rem",
                  }}
                >
                  <img
                    src={brand.logo}
                    alt={brand.name}
                    style={{
                      maxHeight: "100%",
                      maxWidth: "100%",
                      objectFit: "contain",
                    }}
                  />
                </div>
                <span
                  style={{
                    fontWeight: "600",
                    color: "var(--color-text-primary)",
                    fontSize: "0.9rem",
                  }}
                >
                  {brand.name}
                </span>
              </div>
            ))}
          </div>
        </section>

        <h3
          style={{
            borderBottom: "2px solid var(--color-accent)",
            paddingBottom: "0.5rem",
            display: "inline-block",
            marginBottom: "1.5rem",
          }}
        >
          {searchResults ? "Search Results" : "Latest Entries"}
        </h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {(searchResults || latest)?.map((item, index) => (
            <Entry key={index} item={item} />
          ))}

          <div
            className="entry-card"
            style={{
              border: "1px solid var(--color-border)",
              borderRadius: "8px",
              overflow: "hidden",
              transition: "transform 0.2s, box-shadow 0.2s",
              backgroundColor: "var(--color-surface)",
              boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
            }}
          >
            <a
              href="/posts/add"
              style={{
                display: "block",
                textDecoration: "none",
                color: "inherit",
                textAlign: "center",
              }}
            >
              <div style={{ padding: "1.5rem" }}>
                <h4
                  style={{
                    margin: "0 0 0.5rem 0",
                    fontSize: "1.25rem",
                    color: "var(--color-text-primary)",
                  }}
                >
                  Submit Entry
                  <ArrowRight size={20} />
                </h4>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.9rem",
                    color: "var(--color-text-secondary)",
                  }}
                >
                  Add a new entry to the database
                </p>
              </div>
            </a>
          </div>
        </div>

        {searchResults && searchResults.length === 0 && (
          <p
            style={{
              textAlign: "center",
              color: "var(--color-text-secondary)",
              marginTop: "2rem",
            }}
          >
            No results found matching your query.
          </p>
        )}
      </div>

      {!searchResults && (
        <div className="container" style={{ marginTop: "3rem" }}>
          <NewsSection />
        </div>
      )}
    </div>
  );
}

export default Home;
