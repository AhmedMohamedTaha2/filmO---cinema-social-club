import React from 'react';

const HistoryPage = () => {
    return (
        <div className="min-h-screen bg-bg text-white p-8 rtl" dir="rtl">
            <h1 className="text-4xl font-black mb-8">تاريخ المشاهدة</h1>
            <p className="text-muted text-lg">الأفلام اللي اتفرجت عليها قبل كدة.</p>
            {/* TODO: Add HistoryGrid component */}
        </div>
    );
};

export default HistoryPage;
