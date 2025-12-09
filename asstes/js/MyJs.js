var typed = new Typed("#typed-text", {
    strings: ["Larry Daniels", "Developer", "Designer"],
    typeSpeed: 40,    // سرعة الكتابة أبطأ لجعلها ناعمة
    backSpeed: 30,    // سرعة الحذف أبطأ للحصول على تأثير سلس
    backDelay: 1000,  // وقت الانتظار قبل الحذف
    startDelay: 500,  // تأخير بسيط قبل بدء الكتابة
    loop: true,       // التكرار المستمر
    showCursor: true, // عرض المؤشر اللامع
    cursorChar: "|",  // شكل المؤشر
});