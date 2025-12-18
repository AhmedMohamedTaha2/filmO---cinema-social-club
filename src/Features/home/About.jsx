import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FaUsers, FaStar, FaFilm, FaHeart } from "react-icons/fa";

const AboutComponent = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <FaUsers className="text-4xl" />,
      title: "Social Cinema Experience",
      description: "Connect with friends and share your movie journey. Discover what your friends are watching and get personalized recommendations.",
      color: "from-sky-500 to-blue-600",
    },
    {
      icon: <FaStar className="text-4xl" />,
      title: "Rate & Review",
      description: "Express your thoughts on every film. Rate movies out of 10 and write detailed reviews to help others discover great cinema.",
      color: "from-emerald-500 to-teal-600",
    },
    {
      icon: <FaFilm className="text-4xl" />,
      title: "Shared Movie History",
      description: "Keep track of all the movies you've watched together. See your shared recommendations and build your cinematic memories.",
      color: "from-purple-500 to-pink-600",
    },
    {
      icon: <FaHeart className="text-4xl" />,
      title: "Connect with Friends",
      description: "Build your movie community. Send friend requests, share recommendations, and explore films together in a social environment.",
      color: "from-red-500 to-rose-600",
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <div className="min-h-screen min-w-full bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-sky-500/10 via-transparent to-purple-500/10" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-center"
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-6xl md:text-7xl lg:text-8xl font-black mb-6"
            >
              <span className="text-sky-400">film</span>
              <span className="text-white">O</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-xl md:text-2xl text-slate-300 mb-4"
            >
              Your Social Cinema Experience
            </motion.p>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-lg text-slate-400 max-w-2xl mx-auto"
            >
              Discover, rate, and share movies with friends. Build your cinematic
              community and explore the world of film together.
            </motion.p>
          </motion.div>
        </div>
      </motion.div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.02, y: -5 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl blur-xl" />
              <div
                className={`relative bg-slate-900/80 backdrop-blur-xl border border-slate-800/50 rounded-3xl p-8 h-full transition-all duration-300 group-hover:border-sky-500/50 group-hover:shadow-2xl group-hover:shadow-sky-500/10`}
              >
                <div
                  className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.color} mb-6 text-white shadow-lg`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-slate-300 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16"
      >
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-sky-500/20 via-purple-500/20 to-pink-500/20 backdrop-blur-xl border border-slate-800/50 p-12 text-center">
            <div 
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%239C92AC' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
              }}
            />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-black mb-6 relative z-10"
          >
            Ready to Start Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-purple-400">
              Cinema Journey?
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-slate-300 mb-8 relative z-10"
          >
            Join filmO today and connect with movie lovers around the world
          </motion.p>
          <motion.button
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate("/signup")}
            className="relative z-10 px-8 py-4 bg-gradient-to-r from-sky-500 to-purple-500 text-white font-bold rounded-xl shadow-lg shadow-sky-500/50 hover:shadow-xl hover:shadow-sky-500/70 transition-all duration-300 text-lg"
          >
            Get Started
          </motion.button>
        </div>
      </motion.div>

      {/* Footer Note */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center"
      >
        <p className="text-slate-400 text-sm">
          Built with ❤️ for movie enthusiasts everywhere
        </p>
      </motion.div>
    </div>
  );
};

export default AboutComponent;
