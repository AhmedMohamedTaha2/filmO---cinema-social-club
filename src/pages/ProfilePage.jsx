import React, { useState, useRef, useEffect, useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  Film,
  Clock,
  Star,
  Settings,
  Heart,
  Activity,
  Loader2,
  Camera,
  Trash2,
  Users,
} from "lucide-react";
import MovieCard from "../features/movies/MovieCard";
// biome-ignore lint/suspicious/noUnusedVariables: motion namespace used throughout JSX for animation components
// eslint-disable-next-line no-unused-vars
import { motion } from "framer-motion";
import { Link, useParams } from "react-router-dom";
import {
  fetchUserProfileData,
  removeWatchedMovie,
  removeLikedMovie,
  removeFromWatchlist,
} from "../features/profile/profileSlice";
import { fetchMovieDetails } from "../features/movies/moviesSlice";
import { fetchUserFriends, removeFriend } from "../features/social/socialSlice";
const ProfilePage = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const profileFriends = useSelector(
    (state) => state.social.profileFriends || [],
  );
  const myFriends = useSelector((state) => state.social.friends || []);
  const {
    watched = [],
    watchlist = [],
    liked = [],
    activities = [],
    stats = {
      totalWatched: 0,
      totalWatchTime: 0,
      avgRating: 0,
      favoriteGenre: "غير محدد",
    },
    status = "idle",
  } = useSelector((state) => state.profile) || {};

  const { userId } = useParams();
  const isOwnProfile = user?.id === userId;

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchUserProfileData(user.id));
    }
  }, [user?.id, dispatch]);

  useEffect(() => {
    if (userId) {
      dispatch(fetchUserFriends(userId));
    }
  }, [userId, dispatch]);

  const getFriendProfile = (friendship, profileOwnerId) => {
    if (!friendship) return null;
    if (friendship.from_id === profileOwnerId) {
      return {
        profile: friendship.to_profile,
        friendId: friendship.to_id,
        requestId: friendship.id,
      };
    }
    return {
      profile: friendship.from_profile,
      friendId: friendship.from_id,
      requestId: friendship.id,
    };
  };

  const myFriendshipWithOwner = myFriends?.find(
    (f) => f.from_id === userId || f.to_id === userId,
  );

  const fileInputRef = useRef(null);
  const [activeTab, setActiveTab] = useState("watched");

  const username = user?.user_metadata?.username || "مستخدم";
  const avatar =
    user?.user_metadata?.avatar_url ||
    `https://ui-avatars.com/api/?name=${username}&background=10B981&color=fff`;

  const handleAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    console.log("Avatar upload clicked", file);
  };

  const tabs = [
    { id: "watched", label: "شفتهم", icon: Film, count: watched.length },
    {
      id: "watchlist",
      label: "ناوي أشوفهم",
      icon: Clock,
      count: watchlist.length,
    },
    { id: "liked", label: "المفضلة", icon: Heart, count: liked.length },
    {
      id: "activity",
      label: "نشاطي",
      icon: Activity,
      count: activities.length,
    },
  ];

  const renderTabContent = () => {
    if (status === "loading") {
      return (
        <div className="h-64 flex items-center justify-center">
          <Loader2 className="size-12 animate-spin text-primary" />
        </div>
      );
    }

    if (activeTab === "activity") {
      if (!activities || activities.length === 0) {
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-muted"
          >
            لا يوجد نشاط مؤخرًا
          </motion.div>
        );
      }
      return (
        <div className="space-y-4">
          {activities.map((act, i) => (
            <motion.div
              key={act.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-surface p-4 rounded-2xl border border-border flex items-center gap-4"
            >
              <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                {act.type === "watched_add" ? (
                  <Film className="size-5" />
                ) : (
                  <Clock className="size-5" />
                )}
              </div>
              <div className="flex-1">
                <p className="text-sm">
                  {act.type === "watched_add"
                    ? "شاهدت فيلم"
                    : "أضفت لقائمة المشاهدة"}
                  <span className="font-bold text-white mr-1">
                    "{act.payload?.title}"
                  </span>
                </p>
                <p className="text-[10px] text-muted">
                  {new Date(act.created_at).toLocaleString("ar-EG")}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      );
    }

    const dataMap = {
      watched,
      watchlist,
      liked,
    };

    const currentData = dataMap[activeTab];
    // ... rest of the existing dataMap/empty checks/grid rendering ...

    if (!currentData || currentData.length === 0) {
      return (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-surface/30 rounded-3xl p-20 text-center border-2 border-dashed border-border/50"
        >
          <div className="size-20 bg-surface rounded-full flex items-center justify-center mx-auto mb-6">
            {React.createElement(tabs.find((t) => t.id === activeTab).icon, {
              className: "size-10 text-muted/40",
            })}
          </div>
          <h3 className="text-xl font-bold text-muted">القسم ده فاضي دلوقتى</h3>
          <p className="text-muted/60 mt-2 italic text-sm">
            ابدأ ضيف أفلام هنا عشان تملى ملفك الشخصي
          </p>
        </motion.div>
      );
    }

    return (
      <motion.div
        layout
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8"
      >
        {currentData.map((item) => (
          <div
            key={item.movie_id || item.id}
            className="relative group overflow-hidden rounded-4xl"
          >
            <div
              onClick={() =>
                dispatch(fetchMovieDetails(item.movie_id || item.id))
              }
              className="cursor-pointer"
            >
              <MovieCard
                movie={{
                  id: item.movie_id || item.id,
                  title: item.title,
                  poster_path: item.poster_path,
                  vote_average: item.rating || 0,
                }}
              />
            </div>

            {/* Remove Button Overlay */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                const movieId = item.movie_id || item.id;
                if (activeTab === "watched") {
                  dispatch(removeWatchedMovie({ userId: user.id, movieId }));
                } else if (activeTab === "watchlist") {
                  dispatch(removeFromWatchlist({ userId: user.id, movieId }));
                } else if (activeTab === "liked") {
                  dispatch(removeLikedMovie({ userId: user.id, movieId }));
                }
              }}
              className="absolute top-4 right-4 p-2.5 bg-red-500/20 hover:bg-red-500 text-red-500 hover:text-white rounded-xl backdrop-blur-md border border-red-500/30 opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 hover:scale-110 shadow-lg"
              title="إزالة"
            >
              <Trash2 className="size-4" />
            </button>
          </div>
        ))}
      </motion.div>
    );
  };

  return (
    <div className="space-y-12 pb-20">
      {/* Header Section - Cinematic Breadcrumb + Identity */}
      <div className="relative rounded-2xl md:rounded-[2.5rem] overflow-hidden bg-surface/50 border border-white/5 p-6 md:p-12">
        <div className="absolute inset-0 bg-primary/5 blur-[100px] -top-1/2 left-1/4" />

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 md:gap-10">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="size-24 md:size-44 rounded-2xl md:rounded-[2.5rem] overflow-hidden border-4 border-bg shadow-2xl relative group shrink-0 cursor-pointer"
            onClick={() => {
              console.log("Avatar click");
              fileInputRef.current?.click();
            }}
          >
            <img
              src={avatar}
              alt={username}
              className="size-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-all">
              <Camera className="size-6 text-white mb-1" />
              <span className="text-[10px] font-black uppercase tracking-tighter">
                تغيير الصورة
              </span>
            </div>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleAvatarUpload}
              className="hidden"
              accept="image/*"
            />
          </motion.div>

          <div className="flex-1 text-center md:text-right space-y-4">
            <div className="flex flex-wrap items-center gap-4 justify-center md:justify-start">
              <h1 className="text-3xl md:text-5xl lg:text-7xl font-black tracking-tighter text-white drop-shadow-md">
                {username}
              </h1>
              <span className="px-4 py-1.5 bg-primary/10 text-primary text-[10px] font-black rounded-full uppercase tracking-widest border border-primary/20 flex items-center gap-2">
                <Star className="size-3 fill-current" />
                عضو ذهبي
              </span>
            </div>
            <p className="text-muted/80 text-lg font-medium max-w-2xl leading-relaxed">
              {user?.user_metadata?.bio ||
                "عاشق للسينما وهاوي لجمع الأفلام النادرة. بكتب مراجعات في وقت فراغي وبحب أفلام الدراما النفسية."}
            </p>
          </div>

          <div className="flex gap-4">
            <button className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-white/10 transition-all group">
              <Settings className="size-6 transition-transform group-hover:rotate-45" />
            </button>
          </div>
        </div>
      </div>

      {/* Content Section - Grid of Stats and Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Stats Sidebar */}
        <div className="lg:col-span-3 space-y-6 lg:sticky lg:top-24">
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4">
            {useMemo(() => [
              {
                icon: Film,
                label: "الأفلام",
                val: stats.totalWatched,
                color: "text-primary",
                bg: "bg-primary/10",
              },
              {
                icon: Clock,
                label: "ساعة",
                val: (stats.totalWatchTime / 60).toFixed(1),
                color: "text-blue-500",
                bg: "bg-blue-500/10",
              },
              {
                icon: Star,
                label: "التقييم",
                val: stats.avgRating,
                color: "text-yellow-500",
                bg: "bg-yellow-500/10",
              },
              {
                icon: Heart,
                label: "النوع",
                val: stats.favoriteGenre || "...",
                color: "text-purple-500",
                bg: "bg-purple-500/10",
              },
            ], [stats]).map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-surface/50 p-5 rounded-3xl border border-white/5 flex flex-col gap-3 group hover:border-primary/30 transition-all shadow-lg"
              >
                <div
                  className={`size-10 rounded-xl ${stat.bg} ${stat.color} flex items-center justify-center transition-transform group-hover:scale-110`}
                >
                  <stat.icon className="size-5" />
                </div>
                <div>
                  <p className="text-2xl font-black">{stat.val}</p>
                  <p className="text-[10px] text-muted font-bold uppercase tracking-wider">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tabs & Content */}
        <div className="lg:col-span-9 space-y-8">
          <div className="flex items-center gap-2 p-1.5 bg-surface/50 rounded-3xl border border-white/5 w-fit">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-2xl font-black text-sm transition-all relative ${
                  activeTab === tab.id
                    ? "bg-primary text-bg shadow-green-glow"
                    : "text-muted hover:text-white"
                }`}
              >
                <span className="flex items-center gap-2">
                  <tab.icon className="size-4" />
                  {tab.label}
                </span>
              </button>
            ))}
          </div>

          <div className="min-h-100">{renderTabContent()}</div>
        </div>
      </div>

      <div className="mt-12 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-black flex items-center gap-3">
            <Users className="text-primary size-6" />
            الأصدقاء
            <span className="text-sm font-normal text-muted">
              ({profileFriends.length})
            </span>
          </h2>

          {/* Remove friend button if viewing someone else's profile and you are friends */}
          {!isOwnProfile && myFriendshipWithOwner && user?.id && (
            <button
              onClick={() =>
                dispatch(
                  removeFriend({
                    requestId: myFriendshipWithOwner.id,
                    userId: user.id,
                  }),
                )
              }
              className="px-4 py-2 rounded-xl border border-red-500/30 text-red-400 text-sm font-bold hover:bg-red-500/10 transition-all"
            >
              إزالة من الأصدقاء
            </button>
          )}
        </div>

        {profileFriends.length === 0 ? (
          <div className="bg-surface/30 rounded-2xl p-10 text-center border border-dashed border-border/50">
            <Users className="size-10 text-muted/30 mx-auto mb-3" />
            <p className="text-muted">مافيش أصدقاء لسه</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {profileFriends.map((friendship) => {
              const { profile, friendId, requestId } = getFriendProfile(
                friendship,
                userId,
              );
              if (!profile) return null;

              return (
                <motion.div
                  key={friendship.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-surface border border-border rounded-2xl p-4 text-center space-y-3 hover:border-primary/30 transition-all group"
                >
                  <Link to={`/profile/${friendId}`}>
                    <img
                      src={
                        profile.avatar_url ||
                        `https://ui-avatars.com/api/?name=${profile.username}&background=10B981&color=fff`
                      }
                      alt={profile.username}
                      className="size-16 rounded-full mx-auto border-2 border-border group-hover:border-primary/50 transition-all object-cover"
                    />
                    <p className="text-sm font-bold text-white group-hover:text-primary transition-colors truncate mt-2">
                      {profile.username}
                    </p>
                  </Link>

                  {/* Remove friend button — only on own profile */}
                  {isOwnProfile && user?.id && (
                    <button
                      onClick={() =>
                        dispatch(
                          removeFriend({
                            requestId,
                            userId: user.id,
                          }),
                        )
                      }
                      className="w-full py-1.5 rounded-lg border border-red-500/20 text-red-400/70 text-[10px] font-bold hover:bg-red-500/10 hover:text-red-400 transition-all"
                    >
                      إزالة
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;
