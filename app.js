// اضافه کردن این کد به قسمت اسکریپت در index.html

// عملکرد جستجو
function searchMenu() {
    const searchInput = document.getElementById('search-input');
    const searchTerm = searchInput.value.trim().toLowerCase();
    const menuItems = document.querySelectorAll('.menu-item');
    const resultsInfo = document.getElementById('search-results-info');
    
    let visibleCount = 0;
    
    menuItems.forEach(item => {
        const itemName = item.getAttribute('data-name').toLowerCase();
        const itemCategory = item.getAttribute('data-category').toLowerCase();
        const itemTitle = item.querySelector('.title').textContent.toLowerCase();
        
        if (searchTerm === '' || 
            itemName.includes(searchTerm) || 
            itemCategory.includes(searchTerm) || 
            itemTitle.includes(searchTerm)) {
            item.classList.remove('hidden');
            item.classList.add('visible');
            visibleCount++;
        } else {
            item.classList.add('hidden');
            item.classList.remove('visible');
        }
    });
    
    // نمایش اطلاعات نتایج
    if (searchTerm === '') {
        resultsInfo.textContent = '';
    } else if (visibleCount === 0) {
        resultsInfo.innerHTML = `<span style="color: #ff4757;">❌ هیچ محصولی با "${searchTerm}" یافت نشد</span>`;
    } else {
        resultsInfo.innerHTML = `<span style="color: var(--clr-primary);">✅ ${visibleCount} محصول یافت شد</span>`;
    }
}

// جستجوی لحظه‌ای
document.getElementById('search-input').addEventListener('input', function() {
    if (this.value.length > 2 || this.value.length === 0) {
        searchMenu();
    }
});

// جستجو با دکمه انتر
document.getElementById('search-input').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        searchMenu();
    }
});

// فیلتر دسته‌بندی‌ها
document.querySelectorAll('.category li').forEach(category => {
    category.addEventListener('click', function() {
        // حذف کلاس active از همه
        document.querySelectorAll('.category li').forEach(li => {
            li.classList.remove('active');
        });
        
        // اضافه کردن کلاس active به دسته انتخاب شده
        this.classList.add('active');
        
        const categoryName = this.textContent.trim();
        const menuItems = document.querySelectorAll('.menu-item');
        const resultsInfo = document.getElementById('search-results-info');
        
        let visibleCount = 0;
        
        menuItems.forEach(item => {
            if (categoryName === 'همه') {
                item.classList.remove('hidden');
                item.classList.add('visible');
                visibleCount++;
            } else {
                const itemCategory = item.getAttribute('data-category');
                if (itemCategory === categoryName) {
                    item.classList.remove('hidden');
                    item.classList.add('visible');
                    visibleCount++;
                } else {
                    item.classList.add('hidden');
                    item.classList.remove('visible');
                }
            }
        });
        
        // پاک کردن جستجو
        document.getElementById('search-input').value = '';
        
        if (categoryName === 'همه') {
            resultsInfo.textContent = '';
        } else {
            resultsInfo.innerHTML = `<span style="color: var(--clr-primary);">📁 نمایش دسته: ${categoryName} (${visibleCount} محصول)</span>`;
        }
    });
});

// پیشنهادات جستجو (اختیاری)
const searchSuggestions = [
    'نودل',
    'استیک',
    'سالاد',
    'مرغ',
    'برنج',
    'دریایی',
    'فست فود',
    'چینی',
    'ایتالیایی'
];

document.getElementById('search-input').addEventListener('focus', function() {
    // اینجا می‌توانید قابلیت پیشنهادات را اضافه کنید
});

// مقداردهی اولیه داده‌های دسته‌بندی
document.addEventListener('DOMContentLoaded', function() {
    // اطمینان از اینکه همه آیتم‌ها در ابتدا قابل مشاهده هستند
    document.querySelectorAll('.menu-item').forEach(item => {
        item.classList.add('visible');
    });
});