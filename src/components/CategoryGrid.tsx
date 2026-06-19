import { Link } from "react-router-dom";
import { categories } from "../data/categories";
import { motion } from "motion/react";

export default function CategoryGrid() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } },
  };

  return (
    <section id="categories-section" className="py-16 px-4 md:px-6 max-w-7xl mx-auto">
      <div className="text-center mb-10">
        <span className="text-accent text-[11px] font-bold tracking-[0.2em] uppercase block mb-2">
          CURATED STYLES
        </span>
        <h2 className="font-serif text-3xl md:text-4xl text-textDark font-semibold">
          Shop By Category
        </h2>
        <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
      >
        {categories.map((cat, idx) => (
          <motion.div key={cat.slug} variants={itemVariants}>
            <Link
              to={`/category/${cat.slug}`}
              className="group block relative aspect-square rounded-2xl overflow-hidden hover:shadow-xl border-2 border-transparent hover:border-accent transition-all duration-300"
              id={`category-card-${cat.slug}`}
            >
              {/* Background Cover Image */}
              <img
                src={cat.image}
                alt={cat.label}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
                referrerPolicy="no-referrer"
              />

              {/* Dark subtle gradient bottom mask */}
              <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent z-10 transition-opacity group-hover:from-navy" />

              {/* Category Label Overlay */}
              <div className="absolute bottom-4 left-4 right-4 z-20 flex flex-col text-left">
                <h3 className="font-serif font-bold text-white text-base md:text-xl leading-snug group-hover:text-accent transition-colors">
                  {cat.label}
                </h3>
                <span className="text-[10px] md:text-xs text-white/70 uppercase font-semibold tracking-wider transition-opacity group-hover:text-white mt-1 md:mt-2">
                  View Collection &rarr;
                </span>
              </div>
            </Link>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
