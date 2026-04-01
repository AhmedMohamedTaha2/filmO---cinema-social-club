import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { motion as Motion } from "framer-motion";
import { Film, Star } from "lucide-react";
import { fetchActivities } from "../features/social/socialSlice";
import { fetchMovieDetails } from "../features/movies/moviesSlice";
import tmdbApi from "../services/tmdbApi";

const FeedPage = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const friends = useSelector((state) => state.social.friends || []);
  const activities = useSelector((state) => state.social.activities || []);
  const status = useSelector((state) => state.social.status);

  const friendIds = useMemo(() => 
    friends.map((friendship) =>
      friendship.from_id === user?.id ? friendship.to_id : friendship.from_id,
    ), [friends, user?.id]);

  useEffect(() => {
    if (!user || friendIds.length === 0) return;

    dispatch(fetchActivities(friendIds));
  }, [friendIds, user, dispatch]);

  const getActivityText = (activity) => {
    switch (activity.type) {
      case "watched":
        return "شاف فيلم";
      case "added_watchlist":
        return "ضاف للـ Watchlist";
      case "rated":
        return "قيّم فيلم";
      default:
        return "تفاعل مع";
    }
  };

  return (
    <div className="min-h-screen bg-bg pt-20 pb-16 md:pt-24 md:pb-20 px-4 md:px-10 rtl" dir="rtl">
      <div className="max-w-full md:max-w-2xl mx-auto space-y-8">
        <div className="space-y-2">
          <h1 className="text-3xl md:text-4xl font-black text-white tracking-tighter">
            الـ <span className="text-primary">Feed</span>
          </h1>
          <p className="text-muted text-sm md:text-base">آخر نشاطات صحابك السينمائية</p>
        </div>

        {friends.length === 0 && (
          <div className="bg-surface/30 rounded-3xl p-16 text-center border-2 border-dashed border-border/50">
            <Film className="size-16 text-muted/20 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-muted mb-2">
              مافيش نشاط لسه
            </h3>
            <p className="text-muted/60 text-sm">
              ضيف أصدقاء عشان تشوف اللي بيتفرجوا عليه
            </p>
          </div>
        )}

        {status === "loading" && activities.length === 0 && (
          <div className="space-y-4">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="bg-surface rounded-2xl p-6 border border-border animate-pulse h-24"
              />
            ))}
          </div>
        )}

        <div className="space-y-4">
          {activities.map((activity, index) => (
            <Motion.div
              key={activity.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => {
                if (activity.payload?.movie_id) {
                  dispatch(fetchMovieDetails(activity.payload.movie_id));
                }
              }}
               className="bg-surface border border-border rounded-2xl p-4 md:p-5 flex gap-4 hover:border-primary/30 transition-all cursor-pointer group"
            >
              <img
                src={
                  activity.profiles?.avatar_url ||
                  `https://ui-avatars.com/api/?name=${activity.profiles?.username}&background=10B981&color=fff`
                }
                alt={activity.profiles?.username}
                className="size-10 md:size-12 rounded-full border-2 border-border shrink-0 object-cover"
                loading="lazy"
              />

              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-black text-white">
                    {activity.profiles?.username}
                  </span>
                  <span className="text-muted text-sm">
                    {getActivityText(activity)}
                  </span>
                  <span className="text-primary font-bold text-sm truncate">
                    {activity.payload?.title || "فيلم"}
                  </span>
                </div>

                {activity.payload?.rating > 0 && (
                  <div className="flex items-center gap-1">
                    {[...Array(10)].map((_, starIndex) => (
                      <Star
                        key={starIndex}
                        className={`size-3 ${
                          starIndex < activity.payload.rating
                            ? "text-yellow-400 fill-current"
                            : "text-white/10"
                        }`}
                      />
                    ))}
                    <span className="text-xs text-primary font-bold mr-1">
                      {activity.payload.rating}/10
                    </span>
                  </div>
                )}

                {activity.payload?.review && (
                  <p className="text-white/60 text-sm italic leading-relaxed line-clamp-2">
                    "{activity.payload.review}"
                  </p>
                )}

                <p className="text-[10px] text-muted/50">
                  {new Date(activity.created_at).toLocaleString("ar-EG")}
                </p>
              </div>

               {activity.payload?.poster_path && (
                <img
                  src={tmdbApi.getImgUrl(activity.payload.poster_path, "w92")}
                  alt={activity.payload?.title}
                  className="w-10 h-14 md:w-12 md:h-16 rounded-lg object-cover shrink-0 border border-border group-hover:border-primary/40 transition-all"
                />
              )}
            </Motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeedPage;
