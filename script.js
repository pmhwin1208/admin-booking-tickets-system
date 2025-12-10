function showSection(sectionId, element) {
    // Ẩn tất cả section
    document.querySelectorAll('section').forEach(sec => sec.classList.add('hidden-section'));
    document.querySelectorAll('section').forEach(sec => sec.classList.remove('block'));
    
    // Hiện section được chọn
    const selected = document.getElementById(sectionId);
    selected.classList.remove('hidden-section');
    selected.classList.add('block');

    // Cập nhật tiêu đề trang
    const titles = {
        'movies': 'Quản lý Phim',
        'cinemas': 'Quản lý Rạp & Phòng chiếu',
        'schedules': 'Quản lý Suất chiếu (Xếp lịch)',
        'reports': 'Báo cáo doanh thu'
    };
    document.getElementById('page-title').innerText = titles[sectionId];

    // Cập nhật trạng thái menu
    document.querySelectorAll('nav li').forEach(li => li.classList.remove('active-nav'));
    element.classList.add('active-nav');
}

// Modal functions
function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
}

function closeModal(id) {
    document.getElementById(id).classList.add('hidden');
}