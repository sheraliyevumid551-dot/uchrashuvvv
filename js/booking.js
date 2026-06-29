/*
   Uchrashuv Restaurant - Interactive Table Booking Engine
   Controls generation of 2D floor layout, table selections, and booking submissions.
*/

document.addEventListener('DOMContentLoaded', () => {
    initFloorPlan();
});

let selectedTableId = null;

// Table Layout Definition
const tables = [
    { id: 1, name: 'Stol #1 (2 kishi)', capacity: 2, status: 'available' },
    { id: 2, name: 'Stol #2 (2 kishi)', capacity: 2, status: 'available' },
    { id: 3, name: 'Stol #3 (4 kishi)', capacity: 4, status: 'booked' }, // Pre-booked for realism
    { id: 4, name: 'Stol #4 (4 kishi)', capacity: 4, status: 'available' },
    { id: 5, name: 'Stol #5 (6 kishi)', capacity: 6, status: 'available' },
    { id: 6, name: 'Stol #6 (8 kishi VIP)', capacity: 8, status: 'available' },
    { id: 7, name: 'Stol #7 (2 kishi)', capacity: 2, status: 'booked' }, // Pre-booked
    { id: 8, name: 'Stol #8 (4 kishi)', capacity: 4, status: 'available' },
    { id: 9, name: 'Stol #9 (4 kishi)', capacity: 4, status: 'available' },
    { id: 10, name: 'Stol #10 (6 kishi)', capacity: 6, status: 'available' },
    { id: 11, name: 'Stol #11 (2 kishi)', capacity: 2, status: 'available' },
    { id: 12, name: 'Stol #12 (4 kishi VIP)', capacity: 4, status: 'available' }
];

function initFloorPlan() {
    const floorPlanContainer = document.getElementById('floor-plan');
    const tableInfo = document.getElementById('selected-table-info');
    const bookingForm = document.getElementById('restaurant-booking-form');
    
    if (!floorPlanContainer) return;
    
    // Fetch bookings from local storage to update statuses dynamically
    const savedBookings = JSON.parse(localStorage.getItem('uchrashuv_bookings') || '[]');
    const currentDate = document.getElementById('booking-date')?.value || '';
    
    // Clear and draw tables
    floorPlanContainer.innerHTML = '';
    
    tables.forEach(table => {
        const isCurrentlyBooked = savedBookings.some(b => b.tableId === table.id && b.date === currentDate) || table.status === 'booked';
        
        const tableElement = document.createElement('div');
        tableElement.className = `table-seat ${isCurrentlyBooked ? 'booked' : 'available'}`;
        tableElement.dataset.id = table.id;
        
        // Custom visual representations based on capacity
        let emoji = '🪑';
        if (table.capacity === 2) emoji = '☕';
        if (table.capacity === 4) emoji = '🍽️';
        if (table.capacity >= 6) emoji = '🍷';
        
        tableElement.innerHTML = `
            <span style="font-size: 1.2rem;">${emoji}</span>
            <span>T-${table.id}</span>
        `;
        
        if (!isCurrentlyBooked) {
            tableElement.addEventListener('click', () => {
                // Remove previous selection
                document.querySelectorAll('.table-seat').forEach(el => el.classList.remove('selected'));
                
                if (selectedTableId === table.id) {
                    // Deselect
                    selectedTableId = null;
                    tableInfo.textContent = 'Tanlangan stol: Hali stol tanlanmadi';
                    tableInfo.style.color = 'var(--text-muted)';
                } else {
                    // Select
                    selectedTableId = table.id;
                    tableElement.classList.add('selected');
                    tableInfo.textContent = `Tanlangan stol: T-${table.id} (${table.capacity} kishilik)`;
                    tableInfo.style.color = 'var(--primary)';
                }
            });
        }
        
        floorPlanContainer.appendChild(tableElement);
    });

    // Handle date changing to recheck booked tables (simulated reactivity)
    const dateInput = document.getElementById('booking-date');
    if (dateInput) {
        // Set minimum date to today
        const today = new Date().toISOString().split('T')[0];
        dateInput.min = today;
        
        dateInput.addEventListener('change', () => {
            selectedTableId = null;
            if (tableInfo) tableInfo.textContent = 'Tanlangan stol: Hali stol tanlanmadi';
            initFloorPlan();
        });
    }

    // Submit Action
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            if (!selectedTableId) {
                showToast('Iltimos, avval sxemadan stol tanlang!');
                if (tableInfo) {
                    tableInfo.textContent = 'Iltimos, stol tanlang!';
                    tableInfo.style.color = '#ef4444';
                }
                return;
            }
            
            const name = document.getElementById('booking-name').value;
            const phone = document.getElementById('booking-phone').value;
            const date = document.getElementById('booking-date').value;
            const time = document.getElementById('booking-time').value;
            const guests = document.getElementById('booking-guests').value;
            
            const newBooking = {
                id: Date.now(),
                tableId: selectedTableId,
                name: name,
                phone: phone,
                date: date,
                time: time,
                guests: guests
            };
            
            // Save booking
            const bookings = JSON.parse(localStorage.getItem('uchrashuv_bookings') || '[]');
            bookings.push(newBooking);
            localStorage.setItem('uchrashuv_bookings', JSON.stringify(bookings));
            
            // Alert and reset
            alert(`Tabriklaymiz, ${name}! Stol T-${selectedTableId} muvaffaqiyatli band qilindi.\nSana: ${date}, Vaqt: ${time}\nTez orada administratorimiz siz bilan bog'lanadi.`);
            
            // Reset form
            bookingForm.reset();
            selectedTableId = null;
            if (tableInfo) {
                tableInfo.textContent = 'Tanlangan stol: Hali stol tanlanmadi';
                tableInfo.style.color = 'var(--text-muted)';
            }
            
            // Redraw
            initFloorPlan();
        });
    }
}
