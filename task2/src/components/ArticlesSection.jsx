import { articles } from "../assets/dummy/Data";
import { ArticleCard } from "./ArticleCard";

export const ArticlesSection = () => (
    <section id="blog" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-12">Latest Articles & News</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {articles.map((article) => (
                    <ArticleCard key={article.id} {...article} />
                ))}
            </div>
        </div>
    </section>
);