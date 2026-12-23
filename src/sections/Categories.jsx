
import { ArrowRight } from 'lucide-react';

import { categories } from '../data/categories';
import CategoryCard from '../components/CategoryCard';

function Categories() {
  return (
    <section className="categories-section" id="products">
      <div className="section-container">

        <div className="section-heading">
          <div>
            <span className="section-label">
              WHAT WE OFFER
            </span>

            <h2>
              Everything for <span>every project.</span>
            </h2>

            <p>
              Explore our wide range of hardware supplies
              for your home, business and construction needs.
            </p>
          </div>

          <a
            href="#contact"
            className="section-link"
          >
            Need something else?
            <ArrowRight size={17} />
          </a>
        </div>

        <div className="categories-grid">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default Categories;