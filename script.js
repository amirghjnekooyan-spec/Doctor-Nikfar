document.addEventListener('DOMContentLoaded', () => {
    
    /* =========================================
       ۱. منوی موبایل
       ========================================= */
    const menuToggle = document.getElementById('menuToggle');
    const navLinks = document.getElementById('navLinks');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    /* =========================================
       ۲. تب‌ها
       ========================================= */
    const tabLinks = document.querySelectorAll('.tabs-menu a');
    const sections = document.querySelectorAll('.content-section');

    tabLinks.forEach(tab => {
        tab.addEventListener('click', (e) => {
            e.preventDefault();
            tabLinks.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            sections.forEach(sec => sec.classList.remove('active'));
            const targetId = tab.getAttribute('href').replace('#', '');
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.classList.add('active');
            }
        });
    });

    /* =========================================
       ۳. انتخاب روز و ساعت (و آپدیت باکس خلاصه)
       ========================================= */
    const dayButtons = document.querySelectorAll('.day-btn');
    const timeButtons = document.querySelectorAll('.time-btn');
    const summaryValue = document.querySelector('.summary-value');
    const selectedDateText = document.querySelector('.selected-date');

    let selectedDayName = "چهارشنبه";
    let selectedDayDate = "۲۲ مهر";
    let selectedTime = "۱۶:۳۰";

    function updateSummary() {
        const dayText = `${selectedDayName}، ${selectedDayDate}`;
        summaryValue.innerText = `${dayText} - ${selectedTime}`;
        selectedDateText.innerText = `${dayText} ۱۴۰۵`;
    }

    // انتخاب روز
    dayButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // اگر روز تکمیل بود کاری نکن
            if (btn.querySelector('.day-count').innerText === 'تکمیل') return;

            dayButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            selectedDayName = btn.querySelector('.day-name').innerText;
            selectedDayDate = btn.querySelector('.day-date').innerText;
            updateSummary();
        });
    });

    // انتخاب ساعت
    timeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            timeButtons.forEach(b => {
                b.classList.remove('active');
                b.innerHTML = b.innerText.replace('✓ ', '').trim();
            });
            
            const timeText = btn.innerText.replace('✓ ', '').trim();
            btn.classList.add('active');
            btn.innerHTML = `✓ ${timeText}`;
            
            selectedTime = timeText;
            updateSummary();
        });
    });

    updateSummary(); // تنظیم مقادیر پیش‌فرض
});