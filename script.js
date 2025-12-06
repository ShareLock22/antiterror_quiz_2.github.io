document.addEventListener('DOMContentLoaded', function() {
    // ========== БАЗА ВОПРОСОВ (30 вопросов для случайного выбора) ==========
    const questionPool = [
        {
            question: "Согласно ФЗ-35, что является главной целью террористической деятельности?",
            options: [
                "Устрашение населения и оказание воздействия на принятие решений органами власти",
                "Личное обогащение за счет выкупа заложников",
                "Получение политического убежища в другой стране",
                "Популяризация своих религиозных взглядов"
            ],
            correct: 0,
            explanation: "Ст. 3 ФЗ-35 четко определяет, что террористическая деятельность направлена на устрашение населения и воздействие на власть. Это отличает терроризм от других преступлений.",
            category: "Законодательство"
        },
        {
            question: "Какой максимальный срок лишения свободы предусмотрен за организацию террористического сообщества?",
            options: [
                "до 10 лет",
                "до 15 лет",
                "до 20 лет",
                "пожизненное лишение свободы"
            ],
            correct: 3,
            explanation: "Ст. 205.4 УК РФ устанавливает наказание за организацию террористического сообщества вплоть до пожизненного лишения свободы.",
            category: "Уголовное право"
        },
        {
            question: "Что должен сделать гражданин при обнаружении подозрительного предмета в метро?",
            options: [
                "Осмотреть предмет, чтобы понять, что это такое",
                "Сообщить машинисту поезда или сотруднику полиции",
                "Взять предмет и отнести к мусорному баку",
                "Проигнорировать, чтобы не создавать панику"
            ],
            correct: 1,
            explanation: "Правильный алгоритм: не трогать предмет, немедленно сообщить сотрудникам транспорта или полиции, отойти на безопасное расстояние.",
            category: "Безопасность"
        },
        {
            question: "Что означает аббревиатура 'НАК' в контексте противодействия терроризму?",
            options: [
                "Национальный Антитеррористический Комитет",
                "Надзорная Антитеррористическая Комиссия",
                "Научный Аналитический Комплекс",
                "Народный Антикризисный Комитет"
            ],
            correct: 0,
            explanation: "НАК — Национальный антитеррористический комитет, координирующий деятельность всех органов власти в этой сфере.",
            category: "Организации"
        },
        {
            question: "Какое из этих действий признается экстремистским согласно ФЗ-114?",
            options: [
                "Публичное отрицание Холокоста",
                "Критика действий правительства в личном блоге",
                "Участие в несанкционированном митинге",
                "Отказ от службы в армии по убеждениям"
            ],
            correct: 0,
            explanation: "Публичное отрицание исторических фактов, связанных с преступлениями против человечности, может быть признано экстремизмом.",
            category: "Экстремизм"
        },
        {
            question: "Какова ответственность за финансирование терроризма по УК РФ?",
            options: [
                "Только административный штраф",
                "Лишение свободы до 10 лет",
                "Лишение свободы от 8 до 20 лет с крупным штрафом",
                "Обязательные работы"
            ],
            correct: 2,
            correct: 2,
            explanation: "Ст. 205.1 УК РФ предусматривает строгое наказание за финансирование терроризма — до 20 лет лишения свободы с крупным штрафом.",
            category: "Финансы"
        },
        {
            question: "Что такое 'вербовка' в контексте террористической деятельности?",
            options: [
                "Процесс привлечения новых членов в террористическую организацию",
                "Составление списков неблагонадежных граждан",
                "Сбор средств на благотворительность",
                "Обучение иностранным языкам"
            ],
            correct: 0,
            explanation: "Вербовка — это целенаправленная деятельность по вовлечению людей в террористические структуры, часто с использованием психологического воздействия.",
            category: "Психология"
        },
        {
            question: "Какой номер телефона является единым номером экстренных служб в РФ?",
            options: [
                "01, 02, 03",
                "911",
                "112",
                "102"
            ],
            correct: 2,
            explanation: "112 — единый номер вызова экстренных оперативных служб, работает по всей России бесплатно с любого телефона.",
            category: "Безопасность"
        },
        {
            question: "Что из перечисленного является признаком радикализации личности?",
            options: [
                "Резкая смена круга общения и изоляция от старых друзей",
                "Активное участие в общественной жизни",
                "Увлечение спортом и здоровым образом жизни",
                "Повышение успеваемости в учебе"
            ],
            correct: 0,
            explanation: "Изоляция, разрыв с прежним окружением, появление новых радикальных взглядов — типичные признаки радикализации.",
            category: "Психология"
        },
        {
            question: "Какой орган ведет Федеральный список экстремистских материалов?",
            options: [
                "Министерство юстиции РФ",
                "Федеральная служба безопасности",
                "Генеральная прокуратура",
                "Министерство внутренних дел"
            ],
            correct: 0,
            explanation: "Минюст РФ ведет и публикует Федеральный список экстремистских материалов, который регулярно обновляется.",
            category: "Законодательство"
        },
        {
            question: "Что запрещено делать при захвате заложников, если вы оказались в их числе?",
            options: [
                "Паниковать и кричать",
                "Выполнять требования террористов, если они не связаны с насилием",
                "Пытаться незаметно связаться с родными",
                "Наблюдать за террористами, запоминая их приметы"
            ],
            correct: 0,
            explanation: "Паника и крики могут спровоцировать террористов на насилие. Нужно сохранять спокойствие, не смотреть в глаза, выполнять спокойные указания.",
            category: "Чрезвычайные ситуации"
        },
        {
            question: "С какого возраста наступает уголовная ответственность за террористические преступления?",
            options: [
                "С 14 лет",
                "С 16 лет",
                "С 18 лет",
                "С 21 года"
            ],
            correct: 1,
            explanation: "По ст. 20 УК РФ, за террористические преступления ответственность наступает с 16 лет, а за особо тяжкие — с 14 лет.",
            category: "Уголовное право"
        },
        {
            question: "Что такое 'кибертерроризм'?",
            options: [
                "Использование интернета для пропаганды терроризма",
                "Компьютерные атаки на критическую инфраструктуру",
                "Создание террористических сайтов",
                "Все перечисленное"
            ],
            correct: 3,
            explanation: "Кибертерроризм включает все перечисленные формы: пропаганду, хакерские атаки на инфраструктуру и создание онлайн-ресурсов.",
            category: "Кибербезопасность"
        },
        {
            question: "Как правильно действовать при эвакуации из здания по сигналу 'Тревога'?",
            options: [
                "Взять все ценные вещи и документы",
                "Быстро, но без паники направиться к ближайшему выходу",
                "Дождаться указаний по телевизору",
                "Начать тушить возможный пожар"
            ],
            correct: 1,
            explanation: "При эвакуации главное — быстро и организованно покинуть здание, не создавая давки. Вещи брать только если они под рукой.",
            category: "Безопасность"
        },
        {
            question: "Что означает понятие 'контртеррористическая операция'?",
            options: [
                "Военные действия за рубежом",
                "Специальные мероприятия по пресечению теракта",
                "Профилактические беседы с населением",
                "Мониторинг интернет-трафика"
            ],
            correct: 1,
            explanation: "КТО — комплекс специальных, боевых и иных мероприятий для пресечения теракта, обезвреживания террористов.",
            category: "Оперативная деятельность"
        },
        {
            question: "Какая социальная группа является наиболее уязвимой для вербовки террористами?",
            options: [
                "Молодежь 14-25 лет",
                "Пенсионеры",
                "Средний класс 30-45 лет",
                "Дети до 10 лет"
            ],
            correct: 0,
            explanation: "Молодежь наиболее уязвима из-за поиска идентичности, максимализма и восприимчивости к радикальным идеям.",
            category: "Социология"
        },
        {
            question: "Какой международный террористический организаций запрещен в РФ?",
            options: [
                "ИГИЛ (запрещенная в РФ организация)",
                "Красный Крест",
                "Гринпис",
                "Амнисти Интернешнл"
            ],
            correct: 0,
            explanation: "ИГИЛ признана террористической организацией и запрещена на территории РФ решением Верховного Суда.",
            category: "Международное право"
        },
        {
            question: "Что такое 'профилактика терроризма'?",
            options: [
                "Арест подозрительных лиц",
                "Комплекс мер по предупреждению терроризма",
                "Создание специальных войск",
                "Установка камер наблюдения"
            ],
            correct: 1,
            explanation: "Профилактика включает выявление и устранение причин терроризма, а не только силовые меры.",
            category: "Профилактика"
        },
        {
            question: "Как вести себя при обнаружении бесхозного автомобиля у здания?",
            options: [
                "Подойти и осмотреть автомобиль",
                "Сообщить в полицию, не приближаясь",
                "Оставить записку на лобовом стекле",
                "Проигнорировать"
            ],
            correct: 1,
            explanation: "Бесхозный автомобиль у здания может быть заминирован. Не приближаться, сообщить в полицию с указанием номера и места.",
            category: "Безопасность"
        },
        {
            question: "Что означает понятие 'экстремистская символика'?",
            options: [
                "Любые неофициальные символы",
                "Символика организаций, признанных экстремистскими судом",
                "Старинные религиозные символы",
                "Спортивная символика"
            ],
            correct: 1,
            explanation: "Только символика организаций, официально признанных экстремистскими, запрещена к использованию.",
            category: "Законодательство"
        },
        {
            question: "Какой срок дается на удаление экстремистского контента по требованию Роскомнадзора?",
            options: [
                "1 час",
                "24 часа",
                "3 дня",
                "Неделя"
            ],
            correct: 1,
            explanation: "Владельцы сайтов обязаны удалить экстремистский контент в течение 24 часов после получения уведомления.",
            category: "Интернет"
        },
        {
            question: "Что такое 'информационный терроризм'?",
            options: [
                "Распространение панических слухов",
                "Взлом государственных сайтов",
                "Пропаганда терроризма в СМИ",
                "Все варианты верны"
            ],
            correct: 3,
            explanation: "Информационный терроризм включает все формы воздействия на общественное сознание для создания паники и нестабильности.",
            category: "Информационная безопасность"
        },
        {
            question: "Какой процент террористических угроз оказывается ложными?",
            options: [
                "10-20%",
                "30-40%",
                "60-80%",
                "95-99%"
            ],
            correct: 3,
            explanation: "По статистике НАК, 95-99% сообщений о террористических угрозах — ложные, но каждое проверяется.",
            category: "Статистика"
        },
        {
            question: "Что должен содержать 'паспорт безопасности' объекта?",
            options: [
                "План эвакуации и контакты ответственных",
                "Меню столовой",
                "График уборки помещений",
                "Список сотрудников"
            ],
            correct: 0,
            explanation: "Паспорт безопасности содержит планы действий при ЧС, схемы эвакуации, контакты экстренных служб.",
            category: "Охрана объектов"
        },
        {
            question: "Как правильно сообщить о подозрительной посылке?",
            options: [
                "Вскрыть для проверки содержимого",
                "Выбросить в мусорный контейнер",
                "Сообщить в ФСБ или МВД, не вскрывая",
                "Отправить обратно отправителю"
            ],
            correct: 2,
            explanation: "Подозрительную посылку нельзя вскрывать, трясти, нагревать. Нужно положить в пластиковый пакет и вызвать специалистов.",
            category: "Безопасность"
        },
        {
            question: "Что такое 'компьютерный терроризм'?",
            options: [
                "Создание вирусов для кражи данных",
                "Атаки на системы управления критической инфраструктурой",
                "Рассылка спама",
                "Незаконный доступ к Wi-Fi"
            ],
            correct: 1,
            explanation: "Компьютерный терроризм — это атаки на системы, от которых зависит безопасность государства (энергетика, транспорт, финансы).",
            category: "Кибербезопасность"
        },
        {
            question: "Какой закон регулирует противодействие финансированию терроризма?",
            options: [
                "ФЗ-115 'О противодействии легализации преступных доходов'",
                "ФЗ-35 'О противодействии терроризму'",
                "Оба закона",
                "Уголовный кодекс РФ"
            ],
            correct: 2,
            explanation: "Оба закона содержат нормы о противодействии финансированию терроризма и тесно связаны между собой.",
            category: "Финансы"
        },
        {
            question: "Что делать при получении SMS с угрозой теракта?",
            options: [
                "Удалить сообщение",
                "Переслать друзьям",
                "Сохранить сообщение и номер, сообщить в полицию",
                "Ничего не делать"
            ],
            correct: 2,
            explanation: "Сообщение нужно сохранить как доказательство, запомнить или сделать скриншот номера, сообщить в правоохранительные органы.",
            category: "Чрезвычайные ситуации"
        },
        {
            question: "Что такое 'социальная профилактика терроризма'?",
            options: [
                "Арест потенциальных террористов",
                "Создание условий для молодежи (образование, работа, досуг)",
                "Усиление контроля за мигрантами",
                "Проверка социальных сетей"
            ],
            correct: 1,
            explanation: "Социальная профилактика направлена на устранение причин терроризма через создание возможностей для самореализации.",
            category: "Социология"
        },
        {
            question: "Какой орган координирует антитеррористическую защиту объектов образования?",
            options: [
                "Министерство просвещения",
                "Антитеррористические комиссии субъектов РФ",
                "ФСБ",
                "Росгвардия"
            ],
            correct: 1,
            explanation: "Региональные антитеррористические комиссии координируют защиту всех социально значимых объектов, включая образовательные.",
            category: "Образование"
        }
    ];

    // ========== ПЕРЕМЕННЫЕ И ЭЛЕМЕНТЫ ДОМА ==========
    const welcomeScreen = document.getElementById('welcome-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-btn');
    const restartBtn = document.getElementById('restart-btn');
    const reviewBtn = document.getElementById('review-btn');
    
    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const feedbackEl = document.getElementById('feedback');
    const feedbackText = document.getElementById('feedback-text');
    
    const currentQuestionEl = document.getElementById('current-question');
    const totalQuestionsEl = document.getElementById('total-questions');
    const questionNumberEl = document.getElementById('question-number');
    const questionCategoryEl = document.getElementById('question-category');
    const progressFill = document.getElementById('progress-fill');
    
    const timerEl = document.getElementById('timer');
    const questionCountSelect = document.getElementById('question-count');
    const timerToggle = document.getElementById('timer-toggle');
    
    const scoreValueEl = document.getElementById('score-value');
    const maxScoreEl = document.getElementById('max-score');
    const correctCountEl = document.getElementById('correct-count');
    const incorrectCountEl = document.getElementById('incorrect-count');
    const averageTimeEl = document.getElementById('average-time');
    
    const resultTitle = document.getElementById('result-title');
    const resultText = document.getElementById('result-text');
    const tipsList = document.getElementById('tips-list');
    
    const shareButtons = document.querySelectorAll('.share-btn');

    let currentQuestionIndex = 0;
    let score = 0;
    let selectedQuestions = [];
    let userAnswers = [];
    let timerInterval;
    let timeLeft = 30;
    let startTime;
    let questionTimes = [];
    let totalQuestions;

    // ========== ИНИЦИАЛИЗАЦИЯ ==========
    function init() {
        // Настройка кнопок
        startBtn.addEventListener('click', startQuiz);
        nextBtn.addEventListener('click', nextQuestion);
        restartBtn.addEventListener('click', restartQuiz);
        reviewBtn.addEventListener('click', reviewAnswers);
        
        // Настройка кнопок "Поделиться"
        shareButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                shareResult(this.dataset.platform);
            });
        });
        
        // Установка общего количества вопросов
        totalQuestions = parseInt(questionCountSelect.value);
        totalQuestionsEl.textContent = totalQuestions;
        maxScoreEl.textContent = totalQuestions;
        
        // Обновление при изменении настроек
        questionCountSelect.addEventListener('change', function() {
            totalQuestions = parseInt(this.value);
            totalQuestionsEl.textContent = totalQuestions;
            maxScoreEl.textContent = totalQuestions;
        });
    }

    // ========== ЗАПУСК КВИЗА ==========
    function startQuiz() {
        // Сброс переменных
        currentQuestionIndex = 0;
        score = 0;
        userAnswers = [];
        questionTimes = [];
        
        // Выбор случайных вопросов
        selectRandomQuestions();
        
        // Переключение экранов
        welcomeScreen.classList.remove('active');
        quizScreen.classList.add('active');
        resultsScreen.classList.remove('active');
        
        // Запуск первого вопроса
        showQuestion();
    }

    function selectRandomQuestions() {
        // Копируем и перемешиваем вопросы
        const shuffled = [...questionPool].sort(() => Math.random() - 0.5);
        // Берем нужное количество
        selectedQuestions = shuffled.slice(0, totalQuestions);
    }

    function showQuestion() {
        resetState();
        
        const question = selectedQuestions[currentQuestionIndex];
        
        // Обновление информации
        questionText.textContent = question.question;
        questionNumberEl.textContent = (currentQuestionIndex + 1).toString().padStart(2, '0');
        questionCategoryEl.textContent = question.category;
        currentQuestionEl.textContent = currentQuestionIndex + 1;
        
        // Прогресс бар
        const progressPercent = (currentQuestionIndex / totalQuestions) * 100;
        progressFill.style.width = `${progressPercent}%`;
        
        // Отображение вариантов ответов
        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.innerHTML = `
                <span class="option-letter">${String.fromCharCode(65 + index)}.</span>
                <span class="option-text">${option}</span>
            `;
            optionElement.dataset.index = index;
            optionElement.addEventListener('click', () => selectOption(optionElement, index));
            optionsContainer.appendChild(optionElement);
        });
        
        // Запуск таймера, если включен
        if (timerToggle.checked) {
            startTimer();
        }
        
        // Запоминаем время начала вопроса
        startTime = Date.now();
    }

    function resetState() {
        // Сброс UI
        nextBtn.disabled = true;
        feedbackEl.classList.remove('active');
        optionsContainer.innerHTML = '';
        
        // Сброс таймера
        if (timerInterval) {
            clearInterval(timerInterval);
        }
        timeLeft = 30;
        timerEl.textContent = timeLeft;
    }

    function startTimer() {
        timerInterval = setInterval(() => {
            timeLeft--;
            timerEl.textContent = timeLeft;
            
            if (timeLeft <= 10) {
                timerEl.style.color = 'var(--danger)';
                timerEl.style.animation = 'pulse 1s infinite';
            }
            
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                autoSelectAnswer();
            }
        }, 1000);
    }

    function autoSelectAnswer() {
        // Автоматически выбираем первый вариант при истечении времени
        const options = document.querySelectorAll('.option');
        if (options.length > 0 && !nextBtn.disabled) {
            const randomIndex = Math.floor(Math.random() * options.length);
            selectOption(options[randomIndex], randomIndex);
        }
    }

    function selectOption(optionElement, index) {
        // Если уже выбрали ответ, больше не реагируем
        if (nextBtn.disabled === false && nextBtn.style.display !== 'none') return;
        
        // Снимаем выделение со всех вариантов
        document.querySelectorAll('.option').forEach(opt => {
            opt.classList.remove('selected');
        });
        
        // Выделяем выбранный вариант
        optionElement.classList.add('selected');
        
        const question = selectedQuestions[currentQuestionIndex];
        const isCorrect = index === question.correct;
        
        // Записываем ответ
        userAnswers.push({
            question: question.question,
            selected: index,
            correct: question.correct,
            isCorrect: isCorrect,
            timeSpent: Math.floor((Date.now() - startTime) / 1000)
        });
        
        // Добавляем время ответа в массив
        questionTimes.push(userAnswers[userAnswers.length - 1].timeSpent);
        
        // Подсвечиваем правильный/неправильный ответ
        document.querySelectorAll('.option').forEach((opt, i) => {
            if (i === question.correct) {
                opt.classList.add('correct');
            } else if (i === index && !isCorrect) {
                opt.classList.add('incorrect');
            }
        });
        
        // Увеличиваем счет при правильном ответе
        if (isCorrect) {
            score++;
        }
        
        // Показываем объяснение
        feedbackText.textContent = question.explanation;
        feedbackEl.classList.add('active');
        
        // Активируем кнопку "Далее"
        nextBtn.disabled = false;
        
        // Останавливаем таймер
        if (timerInterval) {
            clearInterval(timerInterval);
        }
    }

    function nextQuestion() {
        currentQuestionIndex++;
        
        if (currentQuestionIndex < totalQuestions) {
            showQuestion();
        } else {
            showResults();
        }
    }

    // ========== РЕЗУЛЬТАТЫ ==========
    function showResults() {
        // Переключаем экраны
        quizScreen.classList.remove('active');
        resultsScreen.classList.add('active');
        
        // Рассчитываем статистику
        const correctCount = score;
        const incorrectCount = totalQuestions - score;
        const averageTime = questionTimes.length > 0 
            ? Math.round(questionTimes.reduce((a, b) => a + b) / questionTimes.length)
            : 0;
        
        // Обновляем статистику
        scoreValueEl.textContent = score;
        correctCountEl.textContent = correctCount;
        incorrectCountEl.textContent = incorrectCount;
        averageTimeEl.textContent = `${averageTime}с`;
        
        // Обновляем прогресс-круг
        const scorePercent = (score / totalQuestions) * 100;
        const scoreCircle = document.querySelector('.score-circle');
        scoreCircle.style.setProperty('--score-percent', `${scorePercent}%`);
        
        // Определяем результат
        let title, text, tips;
        
        if (scorePercent >= 90) {
            title = "Отличный результат! 🎉";
            text = "Вы продемонстрировали глубокие знания в области противодействия терроризму и экстремизму. Вы — ответственный гражданин, понимающий важность безопасности.";
            tips = [
                "Продолжайте следить за изменениями в законодательстве",
                "Делитесь знаниями с коллегами и друзьями",
                "Участвуйте в волонтерских программах по профилактике экстремизма"
            ];
        } else if (scorePercent >= 70) {
            title = "Хороший результат! 👍";
            text = "Вы хорошо ориентируетесь в теме, но есть некоторые пробелы в знаниях. Обратите внимание на вопросы, где были допущены ошибки.";
            tips = [
                "Изучите Федеральные законы №35-ФЗ и №114-ФЗ",
                "Посетите сайт Национального антитеррористического комитета",
                "Пройдите курсы по безопасности в интернете"
            ];
        } else if (scorePercent >= 50) {
            title = "Удовлетворительно 📚";
            text = "Ваши знания требуют серьезного пополнения. Тема безопасности слишком важна, чтобы ограничиваться поверхностным пониманием.";
            tips = [
                "Пройти обучение на платформе 'Антитеррор'",
                "Изучить памятки МЧС и МВД",
                "Участвовать в тренировках по эвакуации"
            ];
        } else {
            title = "Требуется обучение ⚠️";
            text = "К сожалению, вы плохо представляете угрозы терроризма и экстремизма. Настоятельно рекомендуем пройти специальное обучение.";
            tips = [
                "Обратиться в центр профилактики экстремизма",
                "Пройти курс 'Основы антитеррористической защищенности'",
                "Изучить материалы на сайте МВД России"
            ];
        }
        
        // Обновляем текст результата
        resultTitle.textContent = title;
        resultText.textContent = text;
        
        // Добавляем рекомендации
        tipsList.innerHTML = '';
        tips.forEach(tip => {
            const li = document.createElement('li');
            li.textContent = tip;
            tipsList.appendChild(li);
        });
    }

    function reviewAnswers() {
        // Простой просмотр ошибок (можно расширить)
        alert(`Вы ответили правильно на ${score} из ${totalQuestions} вопросов.\n\nХотите пройти квиз еще раз для улучшения результата?`);
    }

    function restartQuiz() {
        // Возврат к начальному экрану
        resultsScreen.classList.remove('active');
        welcomeScreen.classList.add('active');
    }

    function shareResult(platform) {
        const text = `Я прошел квиз "Безопасность.РФ" и набрал ${score} из ${totalQuestions} баллов! Проверь и ты свои знания о противодействии терроризму и экстремизму.`;
        const url = window.location.href;
        
        let shareUrl;
        
        switch(platform) {
            case 'vk':
                shareUrl = `https://vk.com/share.php?url=${encodeURIComponent(url)}&title=${encodeURIComponent(text)}`;
                break;
            case 'telegram':
                shareUrl = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text + ' ' + url)}`;
                break;
            default:
                return;
        }
        
        window.open(shareUrl, '_blank', 'width=600,height=400');
    }

    // Запуск инициализации
    init();
});