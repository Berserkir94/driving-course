// Основной JavaScript файл

// Ждем загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт загружен!');
    
    // Добавляем плавную прокрутку
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Добавляем анимацию при прокрутке
    const observerOptions = {
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);
    
    // Наблюдаем за карточками
    document.querySelectorAll('.card').forEach(card => {
        observer.observe(card);
    });
});

// Функция для подсчета статистики
function updateStats() {
    const stats = {
        views: localStorage.getItem('pageViews') || 0
    };
    
    stats.views++;
    localStorage.setItem('pageViews', stats.views);
    
    console.log('Просмотров страницы:', stats.views);
}

// Вызываем функцию
updateStats();

// Функция для валидации формы (если будет форма обратной связи)
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const inputs = form.querySelectorAll('input[required]');
        let isValid = true;
        
        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('is-invalid');
                isValid = false;
            } else {
                input.classList.remove('is-invalid');
            }
        });
        
        if (isValid) {
            alert('Форма успешно отправлена!');
            form.reset();
        }
        
        return isValid;
    });
}

// Экспорт функций (если нужно)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { validateForm };
}