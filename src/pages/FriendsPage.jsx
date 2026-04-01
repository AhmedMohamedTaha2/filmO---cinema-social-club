import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Search, UserPlus, Check, X, Users } from "lucide-react";
import {
  fetchFriends,
  fetchPendingRequests,
  sendFriendRequest,
  respondToFriendRequest,
  searchUsersThunk,
  removeFriend,
} from "../features/social/socialSlice";
import { useDebounce } from "../utils/useDebounce";

const MotionDiv = motion.div;

const getFriendProfile = (friendship, myUserId) => {
  if (!friendship || !myUserId) return null;
  if (friendship.from_id === myUserId) {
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

const FriendsPage = () => {
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const friends = useSelector((state) => state.social.friends);
  const pendingRequests = useSelector((state) => state.social.pendingRequests);
  const searchResults = useSelector((state) => state.social.searchResults);
  const sentRequests = useSelector((state) => state.social.sentRequests);
  const status = useSelector((state) => state.social.status);

  const [searchQuery, setSearchQuery] = useState("");
  const debouncedQuery = useDebounce(searchQuery, 500);

  useEffect(() => {
    if (user?.id) {
      dispatch(fetchFriends(user.id));
      dispatch(fetchPendingRequests(user.id));
    }
  }, [user?.id, dispatch]);

  useEffect(() => {
    if (!user?.id) return;
    const trimmed = debouncedQuery.trim();
    if (trimmed.length >= 2) {
      dispatch(searchUsersThunk({ query: trimmed, currentUserId: user.id }));
    }
  }, [debouncedQuery, user?.id, dispatch]);

  useEffect(() => {
    console.log("social.friends:", friends);
    console.log("social.sentRequests:", sentRequests);
    console.log("social.pendingRequests:", pendingRequests);
  }, [friends, sentRequests, pendingRequests]);

  const friendProfiles = useMemo(() => {
    if (!user?.id) return [];
    return friends
      .map((friendship) => getFriendProfile(friendship, user.id))
      .filter((entry) => entry && entry.profile);
  }, [friends, user]);

  const friendIdSet = useMemo(() => {
    return new Set(
      friendProfiles
        .map(({ profile }) => profile?.id)
        .filter((id) => typeof id !== "undefined" && id !== null),
    );
  }, [friendProfiles]);

  const incomingPendingIds = useMemo(
    () => new Set(pendingRequests.map((request) => request.from_id)),
    [pendingRequests],
  );

  const isLoading = status === "loading";
  const isSearchReady = debouncedQuery.trim().length >= 2;

  const handleSendRequest = (toId) => {
    if (!user?.id || !toId) return;
    dispatch(
      sendFriendRequest({
        fromId: user.id,
        toId,
        fromUsername: user.user_metadata?.username || "شخص ما",
      }),
    );
  };

  const handleRespond = (request, nextStatus) => {
    if (!user?.id) return;
    dispatch(
      respondToFriendRequest({
        requestId: request.id,
        status: nextStatus,
        userId: user.id,
        toUserId: request.from_id,
        username: user.user_metadata?.username || "شخص ما",
      }),
    );
  };

  if (!user) {
    return (
      <div
        className="min-h-screen bg-bg text-white flex items-center justify-center px-6"
        dir="rtl"
      >
        <div className="bg-surface border border-border rounded-3xl p-12 max-w-xl text-center space-y-4">
          <h1 className="text-3xl font-black">سجل دخول الأول</h1>
          <p className="text-muted">
            لازم تدخل على حسابك عشان تبني شبكة أصحابك وتشوف طلبات الصداقة.
          </p>
        </div>
      </div>
    );
  }

  const renderSearchResults = () => {
    if (!isSearchReady) {
      return (
        <p className="text-muted text-sm">
          اكتب حرفين على الأقل عشان نقدر ندور على الأصدقاء.
        </p>
      );
    }

    if (isLoading && searchResults.length === 0) {
      return <p className="text-muted">بنبحث عن المستخدمين...</p>;
    }

    if (searchResults.length === 0) {
      return <p className="text-muted">مفيش نتيجة للبحث ده.</p>;
    }

    return (
      <div className="space-y-4">
        <AnimatePresence>
          {searchResults.map((result) => {
            const alreadyFriend = friendIdSet.has(result.id);
            const alreadySent = sentRequests.includes(result.id);
            const incomingRequest = incomingPendingIds.has(result.id);
            const avatar =
              result.avatar_url ||
              `https://ui-avatars.com/api/?name=${encodeURIComponent(
                result.username || "Friend",
              )}`;

            let buttonLabel = "إضافة صديق";
            let buttonDisabled = false;
            let buttonStyles = "bg-primary text-bg";

            if (alreadyFriend) {
              buttonLabel = "صديق بالفعل";
              buttonDisabled = true;
              buttonStyles = "bg-surface border border-border text-muted";
            } else if (alreadySent) {
              buttonLabel = "تم الإرسال ✓";
              buttonDisabled = true;
              buttonStyles = "bg-surface border border-border text-muted";
            } else if (incomingRequest) {
              buttonLabel = "بانتظار موافقتك";
              buttonDisabled = true;
              buttonStyles = "bg-surface border border-border text-muted";
            }

            return (
              <MotionDiv
                key={result.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="bg-surface border border-border rounded-2xl p-4 flex items-center gap-4"
              >
                <img
                  src={avatar}
                  alt={result.username || "مستخدم"}
                  className="size-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="font-bold">{result.username}</p>
                  <p className="text-xs text-muted">@{result.username}</p>
                </div>
                <button
                  disabled={buttonDisabled}
                  onClick={() => handleSendRequest(result.id)}
                  className={`${buttonStyles} font-bold rounded-xl px-4 py-2 flex items-center gap-2 transition-colors disabled:cursor-not-allowed`}
                >
                  <UserPlus className="size-4" />
                  {buttonLabel}
                </button>
              </MotionDiv>
            );
          })}
        </AnimatePresence>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-bg text-white pt-20 pb-16 px-4 md:px-10" dir="rtl">
      <div className="max-w-7xl mx-auto space-y-8 md:space-y-12">
        {/* Section 1 */}
        <section className="bg-surface border border-border rounded-2xl md:rounded-3xl p-6 md:p-8 space-y-4 md:space-y-6">
          <div className="flex flex-col gap-2 md:gap-3">
            <p className="text-[10px] md:text-sm uppercase tracking-[0.3em] text-muted">
              filmO social
            </p>
            <div className="flex flex-wrap items-center gap-2 md:gap-3">
              <h1 className="text-2xl md:text-3xl font-black italic uppercase">دور على أصحابك</h1>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs md:text-sm font-bold">
                شبكة سينمائية
              </span>
            </div>
            <p className="text-muted text-sm md:text-base">
              اكتشف عشاق السينما، ابعت طلب صداقة، وتابع ذوقهم السينمائي في
              لحظتها.
            </p>
          </div>

          <div className="relative">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-muted size-5" />
            <input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              type="text"
              placeholder="اكتب اسم المستخدم..."
              className="w-full bg-bg text-white border border-border rounded-2xl py-4 pr-12 pl-4 focus:outline-none focus:border-primary transition-colors"
            />
          </div>

          {renderSearchResults()}
        </section>

        {/* Section 2 */}
        {pendingRequests.length > 0 && (
          <section className="bg-surface border border-border rounded-3xl p-8 space-y-6">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold">طلبات الصداقة</h2>
              <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">
                {pendingRequests.length}
              </span>
            </div>
            <div className="space-y-4">
              <AnimatePresence>
                {pendingRequests.map((request) => {
                  const sender =
                    request["profiles!friend_requests_from_id_fkey"] || {};
                  const avatar =
                    sender.avatar_url ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      sender.username || "Friend",
                    )}`;

                  return (
                    <MotionDiv
                      key={request.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-bg/40 border border-border rounded-2xl p-4 flex items-center gap-4"
                    >
                      <img
                        src={avatar}
                        alt={sender.username || "مستخدم"}
                        className="size-12 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-bold">{sender.username}</p>
                        <p className="text-xs text-muted">عايز ينضم للفرقة</p>
                      </div>
                      <div className="flex flex-wrap gap-3">
                        <button
                          onClick={() => handleRespond(request, "accepted")}
                          className="bg-primary text-bg font-bold rounded-xl px-4 py-2 flex items-center gap-2"
                        >
                          <Check className="size-4" />
                          قبول
                        </button>
                        <button
                          onClick={() => handleRespond(request, "declined")}
                          className="bg-transparent border border-error text-error font-bold rounded-xl px-4 py-2 flex items-center gap-2"
                        >
                          <X className="size-4" />
                          رفض
                        </button>
                      </div>
                    </MotionDiv>
                  );
                })}
              </AnimatePresence>
            </div>
          </section>
        )}

        {/* Section 3 */}
        <section className="bg-surface border border-border rounded-3xl p-8 space-y-6">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Users className="text-primary" />
              أصحابي
            </h2>
            <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-bold">
              {friendProfiles.length}
            </span>
          </div>

          {friendProfiles.length === 0 ? (
            <div className="bg-bg/40 border border-dashed border-border rounded-3xl p-8 text-center space-y-3">
              <p className="text-lg font-bold">لسه ما كونتش شبكة أصحاب</p>
              <p className="text-muted">
                استخدم البحث فوق وابعت أول طلب صداقة، وخلي السينما تجمعكم.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <AnimatePresence>
                {friendProfiles.map(({ profile, requestId }) => {
                  const avatar =
                    profile.avatar_url ||
                    `https://ui-avatars.com/api/?name=${encodeURIComponent(
                      profile.username || "Friend",
                    )}`;
                  return (
                    <MotionDiv
                      key={requestId}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="bg-bg/40 border border-border rounded-2xl p-4 flex items-center gap-4"
                    >
                      <div className="relative">
                        <img
                          src={avatar}
                          alt={profile.username || "صديق"}
                          className="size-14 rounded-full object-cover"
                        />
                        <span className="absolute -top-1 -left-1 block size-3 rounded-full bg-primary border-2 border-bg" />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-lg">
                          {profile.username || "صديق"}
                        </p>
                        <p className="text-xs text-muted">ذوق سينمائي مميز</p>
                      </div>
                      {profile.id && (
                        <Link
                          to={`/profile/${profile.id}`}
                          className="bg-primary text-bg font-bold rounded-xl px-4 py-2 text-sm"
                        >
                          الملف الشخصي
                        </Link>
                      )}
                      <button
                        onClick={() =>
                          dispatch(
                            removeFriend({
                              requestId: requestId,
                              userId: user.id,
                            }),
                          )
                        }
                        className="mt-2 w-full py-1.5 rounded-lg border border-red-500/20 text-red-400/70 text-xs font-bold hover:bg-red-500/10 transition-all"
                      >
                        إزالة من الأصدقاء
                      </button>
                    </MotionDiv>
                  );
                })}
              </AnimatePresence>
            </div>
          )}
        </section>
      </div>
    </div>
  );
};

export default FriendsPage;
