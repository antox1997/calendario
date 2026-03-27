
document.addEventListener('DOMContentLoaded', () => {
    const calendarGrid = document.getElementById('calendar-grid');
    const daysDisplay = document.getElementById('days-left');
    const hoursDisplay = document.getElementById('hours-left');
    const minutesDisplay = document.getElementById('minutes-left');
    const secondsDisplay = document.getElementById('seconds-left');
    const countdownLabel = document.getElementById('countdown-label');

    // Dates for the range
    const startDate = new Date('2026-03-24T00:00:00');
    const endDate = new Date('2026-04-16T23:59:59');
    
    // Target date for countdown (always until the end date)
    let targetCountdownDate = endDate;

    // Helper to format date
    const formatDateShort = (date) => {
        const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];
        return `${date.getDate()} ${months[date.getMonth()]}`;
    };

    // Persistence Key
    const STORAGE_KEY = 'ts_calendar_marked_days';
    let markedDays = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

    // Calculate total days
    const daysDiff = Math.ceil((endDate - startDate) / (1000 * 60 * 60 * 24));

    // Generate the cells
    for (let i = 0; i <= daysDiff; i++) {
        const currentDate = new Date(startDate);
        currentDate.setDate(startDate.getDate() + i);
        const dateISO = currentDate.toISOString().split('T')[0]; // Use simple date string for easier matching

        const dayCell = document.createElement('div');
        dayCell.classList.add('day-cell');
        
        // Load marked state
        if (markedDays.includes(dateISO)) {
            dayCell.classList.add('marked');
        }
        
        // Month and day label
        const monthLabel = document.createElement('span');
        monthLabel.classList.add('month-label');
        monthLabel.textContent = currentDate.toLocaleString('es-ES', { month: 'short' });
        
        const dayNumber = document.createElement('span');
        dayNumber.classList.add('day-number');
        dayNumber.textContent = currentDate.getDate();

        dayCell.appendChild(dayNumber);
        dayCell.appendChild(monthLabel);
        
        // Store technical date
        dayCell.dataset.dateString = dateISO;
        dayCell.dataset.formatted = formatDateShort(currentDate);

        // Click event to toggle 'X' and save state
        dayCell.addEventListener('click', () => {
            dayCell.classList.toggle('marked');
            
            if (dayCell.classList.contains('marked')) {
                if (!markedDays.includes(dateISO)) {
                    markedDays.push(dateISO);
                }
            } else {
                markedDays = markedDays.filter(d => d !== dateISO);
            }
            
            localStorage.setItem(STORAGE_KEY, JSON.stringify(markedDays));
        });

        calendarGrid.appendChild(dayCell);
    }

    // Set initial label to show final date
    countdownLabel.textContent = `Tiempo faltante para el gran cierre: ${formatDateShort(endDate)} 2026`;

    // Countdown Logic
    const updateCountdown = () => {
        const now = new Date();
        const diff = targetCountdownDate - now;

        if (diff <= 0) {
            daysDisplay.textContent = '00';
            hoursDisplay.textContent = '00';
            minutesDisplay.textContent = '00';
            secondsDisplay.textContent = '00';
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);

        daysDisplay.textContent = days.toString().padStart(2, '0');
        hoursDisplay.textContent = hours.toString().padStart(2, '0');
        minutesDisplay.textContent = minutes.toString().padStart(2, '0');
        secondsDisplay.textContent = seconds.toString().padStart(2, '0');
    };

    // Update every second
    setInterval(updateCountdown, 1000);
    updateCountdown();

    // Subtle entrance animation for cells
    const cells = document.querySelectorAll('.day-cell');
    cells.forEach((cell, idx) => {
        cell.style.opacity = '0';
        cell.style.transform = 'translateY(20px)';
        setTimeout(() => {
            cell.style.transition = 'all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            cell.style.opacity = '1';
            cell.style.transform = 'translateY(0)';
        }, 50 * idx);
    });
});
