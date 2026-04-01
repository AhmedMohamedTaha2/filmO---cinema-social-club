import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const GridMotion = ({ items = [], gradientColor = "red" }) => {
  const gridRef = useRef(null);
  const rowRefs = useRef([]); // هنخزن فيه مراجع الصفوف

  useEffect(() => {
    // الأنيميشن باستخدام GSAP
    const rows = rowRefs.current;
    
    rows.forEach((row, index) => {
      const direction = index % 2 === 0 ? 1 : -1; // صف يمين وصف شمال
      const speed = 80 + index * 5;
      
      // تفعيل الـ HW Acceleration عشان الأنيميشن يكون سلس وميقطعش
      gsap.set(row, { force3D: true, willChange: "transform" });

      if (direction === 1) {
        gsap.fromTo(row, 
          { xPercent: -50 },
          { xPercent: 0, duration: 80 + index * 5, repeat: -1, ease: "linear" }
        );
      } else {
        gsap.fromTo(row, 
          { xPercent: 0 },
          { xPercent: -50, duration: 80 + index * 5, repeat: -1, ease: "linear" }
        );
      }
    });

    // تنظيف الأنيميشن عند مسح الـ Component
    return () => {
      gsap.killTweensOf(rows);
    };
  }, []);

  // لو مبعتش صور، هنعرض مربعات ألوان كـ Placeholder
  const totalItems = 28;
  const displayItems = items.length > 0 ? items : Array(totalItems).fill(null);
  // نكرر العناصر عشان الأنيميشن يكمل بدون تقطيع
  const duplicatedItems = [...displayItems, ...displayItems];

  return (
    // dir="ltr" ضروري عشان يحمي أنيميشن GSAP من تأثير RTL العام في الصفحة
    <div ref={gridRef} dir="ltr" className="relative w-full h-screen overflow-hidden bg-bg/5">
      {/* طبقة الجريد */}
      <div className="absolute inset-0 flex flex-col gap-4 scale-110 rotate-12">
        {[...Array(4)].map((_, rowIndex) => (
          <div
            key={rowIndex}
            ref={(el) => (rowRefs.current[rowIndex] = el)}
            className="flex gap-4 pe-4 whitespace-nowrap w-max"
          >
            {duplicatedItems.map((item, i) => (
              <div
                key={i}
                className="w-64 h-80 rounded-xl border border-border bg-surface overflow-hidden flex-shrink-0"
              >
                {item ? (
                  <img src={item} alt="movie" className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity grayscale-[0.5] sepia-[0.2]" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-primary/20 font-bold text-4xl">
                    🎬
                  </div>
                )}
              </div>
            ))}
          </div>
        ))}
      </div>

      {/* الـ Overlay عشان يخلي المحتوى اللي فوق الجريد مقروء */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-70"
        style={{
          backgroundColor: gradientColor
        }}
      />
    </div>
  );
};

export default GridMotion;