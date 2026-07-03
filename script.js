/**
 * ChronoAge - Interactive Age Calculator & Insights Dashboard
 * Core JavaScript Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const themeToggle = document.getElementById('theme-toggle');
    const form = document.getElementById('age-form');
    
    // Inputs and Wrappers
    const inputDay = document.getElementById('input-day');
    const inputMonth = document.getElementById('input-month');
    const inputYear = document.getElementById('input-year');
    
    const wrapperDay = document.getElementById('wrapper-day');
    const wrapperMonth = document.getElementById('wrapper-month');
    const wrapperYear = document.getElementById('wrapper-year');
    
    const errorDay = document.getElementById('error-day');
    const errorMonth = document.getElementById('error-month');
    const errorYear = document.getElementById('error-year');
    
    // Primary Output Elements
    const resYears = document.getElementById('res-years');
    const resMonths = document.getElementById('res-months');
    const resDays = document.getElementById('res-days');
    
    // Insight Display Elements
    const dashboardInsight = document.getElementById('dashboard-insight');
    const countdownMonths = document.getElementById('countdown-months');
    const countdownDays = document.getElementById('countdown-days');
    const bdayDayName = document.getElementById('bday-day-name');
    
    const zodiacEmoji = document.getElementById('zodiac-emoji');
    const zodiacName = document.getElementById('zodiac-name');
    const zodiacElement = document.getElementById('zodiac-element');
    const zodiacTraits = document.getElementById('zodiac-traits');
    
    const progressBar = document.getElementById('progress-bar');
    const progressPercentage = document.getElementById('progress-percentage');
    
    const statWeeks = document.getElementById('stat-weeks');
    const statHours = document.getElementById('stat-hours');
    const statSleep = document.getElementById('stat-sleep');
    const statHeart = document.getElementById('stat-heart');

    // ==========================================
    // 1. THEME TOGGLER (Light/Dark)
    // ==========================================
    const savedTheme = localStorage.getItem('chronoage-theme') || 'dark';
    document.documentElement.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('chronoage-theme', newTheme);
    });

    // ==========================================
    // 2. INPUT VALIDATION UTILITIES
    // ==========================================
    
    // Clear individual field errors
    const clearError = (input, wrapper, errorEl) => {
        wrapper.classList.remove('error', 'shake');
        errorEl.textContent = '';
    };

    // Trigger visual shake error
    const showError = (input, wrapper, errorEl, message) => {
        wrapper.classList.add('error');
        // Force reflow to restart CSS animation
        wrapper.classList.remove('shake');
        void wrapper.offsetWidth; 
        wrapper.classList.add('shake');
        errorEl.textContent = message;
    };

    // Remove errors when typing/focusing
    [inputDay, inputMonth, inputYear].forEach(input => {
        input.addEventListener('input', () => {
            const wrapper = input.parentElement;
            const errorEl = wrapper.querySelector('.error-text');
            clearError(input, wrapper, errorEl);
        });
        input.addEventListener('focus', () => {
            const wrapper = input.parentElement;
            const errorEl = wrapper.querySelector('.error-text');
            clearError(input, wrapper, errorEl);
        });
    });

    // Verify calendar date validity
    const isDayValidForMonth = (day, month, year) => {
        const monthDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
        
        // Leap year validation for February
        if (month === 2) {
            const isLeap = (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
            const febLimit = isLeap ? 29 : 28;
            return day <= febLimit;
        }
        
        return day <= monthDays[month - 1];
    };

    // ==========================================
    // 3. HARDWARE-ACCELERATED COUNT UP ANIMATOR
    // ==========================================
    const animateNumber = (element, targetValue, duration = 1200) => {
        if (targetValue === 0) {
            element.textContent = '0';
            return;
        }
        
        let startTimestamp = null;
        
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const elapsed = timestamp - startTimestamp;
            const progress = Math.min(elapsed / duration, 1);
            
            // Easing: easeOutQuad
            const ease = progress * (2 - progress);
            
            const currentNum = Math.floor(ease * targetValue);
            element.textContent = currentNum.toLocaleString();
            
            if (progress < 1) {
                window.requestAnimationFrame(step);
            } else {
                element.textContent = targetValue.toLocaleString();
            }
        };
        
        window.requestAnimationFrame(step);
    };

    // ==========================================
    // 4. ZODIAC ENGINE
    // ==========================================
    const getZodiacSign = (day, month) => {
        const zodiacList = [
            { name: "Capricorn", emoji: "♑", element: "Earth", start: { m: 12, d: 22 }, end: { m: 1, d: 19 }, traits: "Highly disciplined, patient, persistent, and exceptionally goal-driven." },
            { name: "Aquarius", emoji: "♒", element: "Air", start: { m: 1, d: 20 }, end: { m: 2, d: 18 }, traits: "Innovative, highly independent, eccentric, humanitarian, and visionary." },
            { name: "Pisces", emoji: "♓", element: "Water", start: { m: 2, d: 19 }, end: { m: 3, d: 20 }, traits: "Empathetic, artistic, creative, highly intuitive, and deeply compassionate." },
            { name: "Aries", emoji: "♈", element: "Fire", start: { m: 3, d: 21 }, end: { m: 4, d: 19 }, traits: "Bold, courageous, ambitious, competitive, and natural-born leaders." },
            { name: "Taurus", emoji: "♉", element: "Earth", start: { m: 4, d: 20 }, end: { m: 5, d: 20 }, traits: "Reliable, patient, practical, aesthetic, and lover of sensory pleasures." },
            { name: "Gemini", emoji: "♊", element: "Air", start: { m: 5, d: 21 }, end: { m: 6, d: 20 }, traits: "Curious, adaptable, expressive, social, and sharp-witted." },
            { name: "Cancer", emoji: "♋", element: "Water", start: { m: 6, d: 21 }, end: { m: 7, d: 22 }, traits: "Compassionate, protective, highly intuitive, and deeply emotional." },
            { name: "Leo", emoji: "♌", element: "Fire", start: { m: 7, d: 23 }, end: { m: 8, d: 22 }, traits: "Generous, dramatic, passionate, fiercely loyal, and charismatic." },
            { name: "Virgo", emoji: "♍", element: "Earth", start: { m: 8, d: 23 }, end: { m: 9, d: 22 }, traits: "Practical, systematic, analytical, detail-oriented, and service-minded." },
            { name: "Libra", emoji: "♎", element: "Air", start: { m: 9, d: 23 }, end: { m: 10, d: 22 }, traits: "Diplomatic, artistic, social, lover of peace and harmonious balance." },
            { name: "Scorpio", emoji: "♏", element: "Water", start: { m: 10, d: 23 }, end: { m: 11, d: 21 }, traits: "Resourceful, magnetic, passionate, brave, and incredibly intense." },
            { name: "Sagittarius", emoji: "♐", element: "Fire", start: { m: 11, d: 22 }, end: { m: 12, d: 21 }, traits: "Optimistic, travel-loving, free-spirited, philosophical, and energetic." }
        ];

        for (let sign of zodiacList) {
            if ((month === sign.start.m && day >= sign.start.d) || (month === sign.end.m && day <= sign.end.d)) {
                return sign;
            }
        }
        // Capricorn wraps around from end of Dec to mid Jan
        return zodiacList[0];
    };

    // ==========================================
    // 5. SUBMIT HANDLER & CALCULATION ENGINE
    // ==========================================
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // 1. Parse Input Values
        const rawDay = inputDay.value.trim();
        const rawMonth = inputMonth.value.trim();
        const rawYear = inputYear.value.trim();

        let hasError = false;
        const today = new Date();
        const currentYear = today.getFullYear();

        // 2. Clear Previous Validations
        clearError(inputDay, wrapperDay, errorDay);
        clearError(inputMonth, wrapperMonth, errorMonth);
        clearError(inputYear, wrapperYear, errorYear);

        // Reset display results to placeholder dashes
        resYears.textContent = '- -';
        resMonths.textContent = '- -';
        resDays.textContent = '- -';
        dashboardInsight.classList.add('hidden');
        dashboardInsight.classList.remove('fade-in');

        // 3. Validation Logic
        
        // Empty fields validation
        if (!rawDay) {
            showError(inputDay, wrapperDay, errorDay, "This field is required");
            hasError = true;
        }
        if (!rawMonth) {
            showError(inputMonth, wrapperMonth, errorMonth, "This field is required");
            hasError = true;
        }
        if (!rawYear) {
            showError(inputYear, wrapperYear, errorYear, "This field is required");
            hasError = true;
        }

        if (hasError) return;

        // Numeric range validation
        const day = parseInt(rawDay, 10);
        const month = parseInt(rawMonth, 10);
        const year = parseInt(rawYear, 10);

        if (isNaN(day) || day < 1 || day > 31) {
            showError(inputDay, wrapperDay, errorDay, "Must be a valid day");
            hasError = true;
        }
        if (isNaN(month) || month < 1 || month > 12) {
            showError(inputMonth, wrapperMonth, errorMonth, "Must be a valid month");
            hasError = true;
        }
        if (isNaN(year) || year < 1000 || year > currentYear) {
            showError(inputYear, wrapperYear, errorYear, `Must be between 1000 and ${currentYear}`);
            hasError = true;
        }

        if (hasError) return;

        // Logical date check (e.g. Feb 30, April 31)
        if (!isDayValidForMonth(day, month, year)) {
            showError(inputDay, wrapperDay, errorDay, "Must be a valid date");
            showError(inputMonth, wrapperMonth, errorMonth, "");
            showError(inputYear, wrapperYear, errorYear, "");
            return;
        }

        // Future date check
        const birthDate = new Date(year, month - 1, day);
        // Normalize today to ignore hours/minutes/seconds for fair day comparison
        const todayNormalized = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        
        if (birthDate > todayNormalized) {
            showError(inputYear, wrapperYear, errorYear, "Must be in the past");
            showError(inputMonth, wrapperMonth, errorMonth, "");
            showError(inputDay, wrapperDay, errorDay, "");
            return;
        }

        // ==========================================
        // 6. DETAILED AGE CALCULATIONS
        // ==========================================
        let yearsDiff = today.getFullYear() - birthDate.getFullYear();
        let monthsDiff = today.getMonth() - birthDate.getMonth();
        let daysDiff = today.getDate() - birthDate.getDate();

        // Adjust negative days (borrow days from the previous month)
        if (daysDiff < 0) {
            // Get last day of previous month
            const prevMonthDate = new Date(today.getFullYear(), today.getMonth(), 0);
            const daysInPrevMonth = prevMonthDate.getDate();
            
            daysDiff += daysInPrevMonth;
            monthsDiff--;
        }

        // Adjust negative months (borrow months from years)
        if (monthsDiff < 0) {
            monthsDiff += 12;
            yearsDiff--;
        }

        // ==========================================
        // 7. COUNTER & STATS RENDER
        // ==========================================
        
        // Main counter animation
        animateNumber(resYears, yearsDiff);
        animateNumber(resMonths, monthsDiff);
        animateNumber(resDays, daysDiff);

        // Next Birthday Countdown
        const nextBday = new Date(today.getFullYear(), month - 1, day);
        if (nextBday < todayNormalized) {
            nextBday.setFullYear(today.getFullYear() + 1);
        }

        let bdayMonths = nextBday.getMonth() - today.getMonth();
        let bdayDays = nextBday.getDate() - today.getDate();

        if (bdayDays < 0) {
            const prevMonthBday = new Date(nextBday.getFullYear(), nextBday.getMonth(), 0);
            bdayDays += prevMonthBday.getDate();
            bdayMonths--;
        }
        if (bdayMonths < 0) {
            bdayMonths += 12;
        }

        countdownMonths.textContent = bdayMonths;
        countdownDays.textContent = bdayDays;

        // Weekday of next birthday & age they'll turn
        const nextAge = nextBday.getFullYear() - year;
        const weekdayName = nextBday.toLocaleDateString('en-US', { weekday: 'long' });
        bdayDayName.innerHTML = `Turning <strong style="color: var(--text-accent);">${nextAge}</strong> on a <strong>${weekdayName}</strong>.`;

        // Zodiac Sign Details
        const zodiac = getZodiacSign(day, month);
        zodiacEmoji.textContent = zodiac.emoji;
        zodiacName.textContent = zodiac.name;
        zodiacElement.textContent = `Element: ${zodiac.element}`;
        zodiacTraits.textContent = zodiac.traits;

        // Life Journey Progress (Capped at 80 years expectation)
        const totalMs = todayNormalized - birthDate;
        const totalDaysLived = Math.floor(totalMs / (1000 * 60 * 60 * 24));
        const lifeSpanDays = 80 * 365.2425; // 80 years including leap adjustments
        
        let journeyProgress = (totalDaysLived / lifeSpanDays) * 100;
        journeyProgress = Math.min(Math.max(journeyProgress, 0), 100);
        
        // Animate percentage and progress track width
        progressPercentage.textContent = `${journeyProgress.toFixed(1)}%`;
        progressBar.style.width = `${journeyProgress}%`;

        // Fun life counter stats
        const totalWeeks = Math.floor(totalDaysLived / 7);
        const totalHours = totalDaysLived * 24;
        const estSleep = totalDaysLived * 8; // assuming 8 hours average per night
        const estHeartbeats = totalDaysLived * 24 * 60 * 70; // 70 average bpm

        animateNumber(statWeeks, totalWeeks);
        animateNumber(statHours, totalHours);
        animateNumber(statSleep, estSleep);
        animateNumber(statHeart, estHeartbeats);

        // Reveal the insights dashboard
        dashboardInsight.classList.remove('hidden');
        void dashboardInsight.offsetWidth; // Trigger layout reflow for animation
        dashboardInsight.classList.add('fade-in');
    });
});
