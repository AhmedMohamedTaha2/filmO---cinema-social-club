  import React, { useState } from 'react';
  import { useNavigate, useLocation } from 'react-router-dom';
  import { motion, AnimatePresence } from 'framer-motion';
  import { Mail, Lock, User, ArrowRight, Loader2 } from 'lucide-react';
  import { useDispatch, useSelector } from 'react-redux';
  import { loginUser, registerUser } from '../features/auth/authSlice';

  const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [username, setUsername] = useState('');
    const [errorLocal, setErrorLocal] = useState('');

    const navigate = useNavigate();
    const location = useLocation();
  const dispatch = useDispatch();
  const {status,error} = useSelector((state) => state.auth);



    
    const from = location.state?.from?.pathname || "/";

   const handleSubmit = async (e) => {
  e.preventDefault();
  setErrorLocal('');

  try {
    if (isLogin) {
      await dispatch(loginUser({ email, password })).unwrap();
    } else {
      await dispatch(registerUser({ email, password, username })).unwrap();
    }
    navigate(from, { replace: true }); 
    } catch (_) {
      // Error is handled by Redux state
    }
};

    return (
      <div className="min-h-screen bg-bg flex items-center justify-center px-4 py-8 md:p-4 relative overflow-hidden rtl" dir="rtl">
        {/* Background Glow */}
        <div className="absolute top-1/4 -right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] hidden md:block" />
        <div className="absolute bottom-1/4 -left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[120px] hidden md:block" />

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md z-10"
        >
          <div className="bg-surface/50 backdrop-blur-xl border border-border/50 rounded-3xl p-6 md:p-8 shadow-2xl">
            <div className="text-center mb-10">
              <h1 className="text-2xl md:text-3xl font-black text-white mb-2">
                {isLogin ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
              </h1>
              <p className="text-muted text-sm md:text-base">
                استمتع بأفضل تجربة سينمائية مع ماي موفيز
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <label className="block text-sm font-medium text-white mb-2">اسم المستخدم</label>
                    <div className="relative">
                      <User className="absolute right-4 top-1/2 -translate-y-1/2 text-muted size-5" />
                      <input
                        type="text"
                        required
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full bg-bg/50 border border-border rounded-xl py-3 pr-12 pl-4 text-white focus:outline-none focus:border-primary transition-colors"
                        placeholder="أدخل اسمك"
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label className="block text-sm font-medium text-white mb-2">البريد الإلكتروني</label>
                <div className="relative">
                  <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-muted size-5" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-bg/50 border border-border rounded-xl py-3 pr-12 pl-4 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="name@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-white mb-2">كلمة المرور</label>
                <div className="relative">
                  <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-muted size-5" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-bg/50 border border-border rounded-xl py-3 pr-12 pl-4 text-white focus:outline-none focus:border-primary transition-colors"
                    placeholder="••••••••"
                  />
                </div>
              </div>


              {(error || errorLocal) && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-500 text-sm p-4 rounded-xl">
                  {error || errorLocal}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full bg-primary text-bg font-bold py-3.5 md:py-4 rounded-xl flex items-center justify-center gap-2 hover:opacity-90 transition-all disabled:opacity-50"
              >
                {status === 'loading' ? (
                  <Loader2 className="animate-spin size-5" />
                ) : (
                  <>
                    {isLogin ? 'دخول' : 'إنشاء حساب'}
                    <ArrowRight className="size-5 rotate-180" />
                  </>
                )}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-border text-center">
              <button
                onClick={() => setIsLogin(!isLogin)}
                className="text-muted hover:text-primary transition-colors text-sm"
              >
                {isLogin ? 'ليس لديك حساب؟ انضم إلينا' : 'لديك حساب بالفعل؟ سجل دخولك'}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  };

  export default AuthPage;
