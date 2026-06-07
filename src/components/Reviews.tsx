import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Users, TrendingUp, ThumbsUp, BadgeCheck } from "lucide-react";
import { reviews } from "../data/products";

function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
}: {
  end: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end]);

  return (
    <span ref={ref}>
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export default function ReviewsSection() {
  return (
    <section className="py-24 bg-light-gray" id="reviews">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-sky-blue">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-black mt-3">
            Customer Reviews
          </h2>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mb-16">
          {[
            {
              icon: Users,
              value: 1500,
              suffix: "+",
              label: "Happy Customers",
            },
            {
              icon: TrendingUp,
              value: 4.9,
              suffix: "/5",
              label: "Average Rating",
              isDecimal: true,
            },
            {
              icon: ThumbsUp,
              value: 98,
              suffix: "%",
              label: "Recommend This",
            },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl bg-white"
            >
              <stat.icon className="w-6 h-6 text-sky-blue mx-auto mb-3" />
              <p className="text-2xl sm:text-3xl font-bold text-brand-black">
                {stat.isDecimal ? (
                  <span>4.9/5</span>
                ) : (
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                )}
              </p>
              <p className="text-xs text-gray-500 mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Review Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.slice(0, 6).map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-2xl bg-white hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-200"
                    }`}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-600 leading-relaxed mb-4">
                "{review.text}"
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-sky-blue/20 flex items-center justify-center text-xs font-bold text-brand-black">
                    {review.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-brand-black">
                      {review.name}
                    </p>
                    <p className="text-xs text-gray-400">{review.date}</p>
                  </div>
                </div>
                {review.verified && (
                  <div className="flex items-center gap-1 text-xs text-green-600">
                    <BadgeCheck className="w-3 h-3" />
                    Verified
                  </div>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
