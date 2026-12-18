import { useState } from "react";
import { ArrowRight, BookOpen, Cpu, Briefcase, X, Calendar } from "lucide-react";
import SectionTitle from "../../../components/Common/SectionTitle";
import { useInView } from "../../../hooks/useInView";

const posts = [
  {
    id: "future-skills",
    featured: true,
    title: "Future-Ready Computer Skills Every Student Must Learn",
    excerpt:
      "Discover how combining office automation, cloud tools, coding fundamentals, and practical project experience builds a strong career foundation.",
    content:
      "In today's digital workplace, employers look beyond theoretical degrees. Students who practice real spreadsheets, presentation systems, accounting software, design tools, and web fundamentals step into interviews with demonstrable confidence. At EduSphere Institute of Technology, every module is paired with hands-on lab assignments.",
    date: "Dec 2026",
    category: "Career Skills",
    icon: Cpu,
    image: "/images/hero/image_693ac56c387f3.png",
  },
  {
    id: "in-demand",
    featured: false,
    title: "Most In-Demand Computer Courses in 2026",
    excerpt:
      "From Full Stack Web Development and E-Accounting with GST to Graphic Design—explore tracks with strong hiring demand.",
    content:
      "Practical diplomas like ADCA, MERN Web Development, Tally Prime with GST, and Digital Marketing continue to top local and remote hiring charts because businesses need job-ready execution from day one.",
    date: "Nov 2026",
    category: "Course Guide",
    icon: BookOpen,
    image: "/images/hero/image_693c16e8edc0f.png",
  },
  {
    id: "upgrade-skills",
    featured: false,
    title: "Upgrade Your Skills with Professional Computer Training",
    excerpt:
      "How structured mentorship and live practical labs accelerate career growth for students and working professionals.",
    content:
      "Structured lab practice, personal trainer feedback, and portfolio projects help learners turn basic computer familiarity into verified professional competence.",
    date: "Oct 2026",
    category: "Professional Growth",
    icon: Briefcase,
    image: "/images/hero/image_69461fecb4485.png",
  },
];

const PostsSection = () => {
  const [sectionRef, inView] = useInView();
  const [activePost, setActivePost] = useState(null);

  const featuredPost = posts[0];
  const secondaryPosts = posts.slice(1);

  return (
    <section id="posts" ref={sectionRef} className="py-16 md:py-24 bg-[#f9f9ff]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Row */}
        <div
          className={`reveal-up ${
            inView ? "is-visible" : ""
          } flex flex-col sm:flex-row sm:items-end justify-between gap-6`}
        >
          <SectionTitle
            badge="POSTS"
            title="Popular Post."
            tone="pink"
            align="left"
          />

          <button
            type="button"
            onClick={() => setActivePost(featuredPost)}
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#006ea6] hover:bg-[#005885] text-white font-semibold text-sm shadow-[0_10px_25px_rgba(0,110,166,0.2)] transition-all cursor-pointer shrink-0 self-start sm:self-auto"
          >
            See All Posts
            <ArrowRight size={17} />
          </button>
        </div>

        {/* Asymmetric 1 + 2 Magazine Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Featured Large Card */}
          <article
            className={`reveal-up ${
              inView ? "is-visible" : ""
            } lg:col-span-6 bg-white rounded-2xl overflow-hidden border border-[#eceef5] shadow-[0_10px_35px_rgba(16,24,40,0.06)] hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(0,110,166,0.12)] transition-all duration-300 flex flex-col group`}
          >
            <div className="h-64 overflow-hidden bg-slate-100 relative">
              <img
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 text-[#006ea6] text-xs font-bold shadow-sm">
                {featuredPost.category}
              </span>
            </div>

            <div className="p-7 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-[#101828] group-hover:text-[#006ea6] transition-colors leading-snug">
                  {featuredPost.title}
                </h3>
                <p className="mt-3 text-sm text-[#475467] leading-relaxed">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => setActivePost(featuredPost)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#192335] hover:text-[#2f57ef] transition-colors cursor-pointer"
                >
                  Learn More
                  <ArrowRight
                    size={16}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </button>
              </div>
            </div>
          </article>

          {/* Right Stacked Small Horizontal Cards */}
          <div className="lg:col-span-6 flex flex-col gap-7">
            {secondaryPosts.map((post, idx) => (
              <article
                key={post.id}
                style={{ transitionDelay: `${(idx + 1) * 90}ms` }}
                className={`reveal-up ${
                  inView ? "is-visible" : ""
                } flex-1 bg-white rounded-2xl overflow-hidden border border-[#eceef5] shadow-[0_10px_35px_rgba(16,24,40,0.06)] hover:-translate-y-1.5 hover:shadow-[0_18px_45px_rgba(0,110,166,0.12)] transition-all duration-300 grid grid-cols-1 sm:grid-cols-12 group`}
              >
                <div className="sm:col-span-5 h-48 sm:h-auto overflow-hidden bg-slate-100">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="sm:col-span-7 p-6 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#2f57ef]">
                      {post.category}
                    </span>
                    <h3 className="mt-2 text-lg font-bold text-[#101828] group-hover:text-[#006ea6] transition-colors leading-snug">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#475467] line-clamp-2">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => setActivePost(post)}
                      className="inline-flex items-center gap-2 text-sm font-bold text-[#192335] hover:text-[#2f57ef] transition-colors cursor-pointer"
                    >
                      Read Article
                      <ArrowRight
                        size={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-[120] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          style={{ animation: "popupFadeIn 0.25s ease" }}
          onClick={() => setActivePost(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl"
            style={{ animation: "popupZoomIn 0.25s ease" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-52 bg-slate-100">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setActivePost(null)}
                aria-label="Close article"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white text-gray-800 hover:bg-[#f44336] hover:text-white flex items-center justify-center shadow-lg transition-all hover:rotate-90 cursor-pointer"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <div className="flex items-center gap-3 text-xs font-semibold text-[#006ea6]">
                <span className="px-2.5 py-1 rounded-full bg-[#e6f4fa]">
                  {activePost.category}
                </span>
                <span className="inline-flex items-center gap-1 text-[#667085]">
                  <Calendar size={13} />
                  {activePost.date}
                </span>
              </div>
              <h3 className="mt-3 text-xl sm:text-2xl font-bold text-[#101828]">
                {activePost.title}
              </h3>
              <p className="mt-4 text-sm sm:text-base text-[#475467] leading-relaxed">
                {activePost.content}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PostsSection;
