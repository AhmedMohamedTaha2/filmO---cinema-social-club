import React, { useEffect, useRef } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useSearchParams } from 'react-router-dom';
// import { finalizeTmdbLoginThunk } from './authSlice'; // تأكnد من المسار

const AuthRedirect = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // بنجيب الحالة من الـ Redux عشان نعرف إحنا فين
  const { isAuthenticated, error, isLoading } = useSelector((state) => state.auth);
  
  // useRef عشان نضمن إن الـ Dispatch ميتكررش مرتين لو الـ Component عمل re-render (Strict Mode)
  const processedRef = useRef(false);

  useEffect(() => {
    // 1. استخراج الـ token من الـ URL
    const token = searchParams.get('request_token');
    const approved = searchParams.get('approved');

    // 2. التأكد إن المستخدم وافق فعلاً والـ token موجود
    if (approved === 'true' && token && !processedRef.current) {
      processedRef.current = true;
      
      // 3. نبعت الـ token للـ Thunk عشان يجيب الـ Session ID
      dispatch(finalizeTmdbLoginThunk(token));
    } else if (approved === 'false') {
      // لو المستخدم غير رأيه وداس Deny
      navigate('/login');
    }
  }, [searchParams, dispatch, navigate]);

  // 4. مراقبة النجاح: أول ما تبقى Authenticated، مبروك.. روح على الـ Home
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-slate-100">
      <div className="space-y-6 text-center">
        {isLoading && (
          <>
            {/* هنا ممكن تحط Spinner لطيف أو Loader */}
            <div className="w-16 h-16 border-4 border-sky-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <h2 className="text-2xl font-bold text-sky-400">Finalizing Login...</h2>
            <p className="text-slate-400">Syncing your TMDB profile with our universe.</p>
          </>
        )}

        {error && (
          <div className="p-4 bg-red-900/20 border border-red-500/50 rounded-xl text-red-200">
            <h2 className="font-bold">Login Failed</h2>
            <p>{error}</p>
            <button 
              onClick={() => navigate('/login')}
              className="mt-4 px-4 py-2 bg-red-600 rounded-lg text-white"
            >
              Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthRedirect;