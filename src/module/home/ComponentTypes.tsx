import Link from "next/link";

import Badge from "@/components/ui/badge/Badge";
import {
  componentCategories,
  getComponentsBySlugs,
} from "@/module/home/home-data";

export default function ComponentTypes() {
  return (
    <section className="home-section home-view-reveal">
      <div className="home-section-heading">
        <div>
          <Badge variant="info" severity="outline" size="sm">
            Browse by type
          </Badge>

          <h2>
            Every layer of
            <span>your interface.</span>
          </h2>
        </div>

        <p>
          Explore Cyan UI by purpose. Every item links to the documentation and
          previews maintained by its component owner.
        </p>
      </div>

      <div className="home-category-list">
        {componentCategories.map((category) => {
          const items = getComponentsBySlugs(category.slugs);

          return (
            <article className="home-category" key={category.title}>
              <span className="home-category-number">/ {category.number}</span>

              <div className="home-category-copy">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
              </div>

              <div className="home-category-links">
                {items.map((item) => (
                  <Link key={item.slug} href={`/docs/component/${item.slug}`}>
                    <span>{item.symbol}</span>
                    {item.name}
                  </Link>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
