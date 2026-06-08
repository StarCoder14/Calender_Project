// --- 1. 가짜(Dummy) 데이터 세팅 ---
// 나중에는 이 부분을 파이어베이스에서 가져오는 코드로 바꾸면 됩니다.
const dummyEvents = [
    { date: "2026-06-10", title: "개교기념일", type: "common" },
    { date: "2026-06-15", title: "국어 수행평가", type: "class" },
    { date: "2026-06-20", title: "자리 바꾸는 날", type: "class" },
    { date: "2026-06-25", title: "명사 초청 강연", type: "common" }
];

// 달력 상태를 저장하는 변수 (현재 보고 있는 연도와 월)
let currentYear = 2026;
let currentMonth = 5; // 자바스크립트에서 월(Month)은 0부터 시작합니다! (5 = 6월)

document.addEventListener('DOMContentLoaded', () => {
    renderCalendar();

    // 버튼 및 체크박스 이벤트 연결
    document.getElementById('btn-prev').addEventListener('click', () => changeMonth(-1));
    document.getElementById('btn-next').addEventListener('click', () => changeMonth(1));
    document.getElementById('check-common').addEventListener('change', renderCalendar);
    document.getElementById('check-class').addEventListener('change', renderCalendar);
});

// 달을 이동하는 함수
function changeMonth(step) {
    currentMonth += step;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    } else if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    renderCalendar();
}

// 달력을 그리는 핵심 함수
function renderCalendar() {
    const daysContainer = document.getElementById('calendar-days');
    const monthYearText = document.getElementById('current-month-year');
    
    // 화면 초기화
    daysContainer.innerHTML = '';
    
    // 상단 연도/월 텍스트 업데이트 (JS는 월이 0부터 시작하므로 +1)
    monthYearText.textContent = `${currentYear}년 ${currentMonth + 1}월`;

    // 1. 이번 달 1일은 무슨 요일인가? (0:일요일 ~ 6:토요일)
    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay();
    
    // 2. 이번 달은 며칠까지 있는가?
    const lastDay = new Date(currentYear, currentMonth + 1, 0).getDate();

    // 체크박스 상태 확인
    const showCommon = document.getElementById('check-common').checked;
    const showClass = document.getElementById('check-class').checked;

    // 빈 칸 그리기 (1일 전까지)
    for (let i = 0; i < firstDayIndex; i++) {
        const emptyCell = document.createElement('div');
        emptyCell.className = 'empty-cell';
        daysContainer.appendChild(emptyCell);
    }

    // 실제 날짜 칸 그리기
    for (let day = 1; day <= lastDay; day++) {
        const dayCell = document.createElement('div');
        dayCell.className = 'day-cell';

        // 날짜 숫자 넣기
        const dayNumber = document.createElement('span');
        dayNumber.className = 'day-number';
        dayNumber.textContent = day;
        dayCell.appendChild(dayNumber);

        // 현재 칸의 날짜를 문자열로 만듬 (예: "2026-06-05")
        // 달(month)과 일(day)이 한 자리 숫자면 앞에 0을 붙여줌 (String.padStart 활용)
        const dateString = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

        // 3. 데이터 매핑: 오늘 날짜에 해당하는 일정이 있는지 찾아서 넣기
        dummyEvents.forEach(event => {
            if (event.date === dateString) {
                // 필터링 적용
                if (event.type === 'common' && !showCommon) return;
                if (event.type === 'class' && !showClass) return;

                const eventElement = document.createElement('div');
                eventElement.className = `event-item event-${event.type}`;
                eventElement.textContent = event.title;
                dayCell.appendChild(eventElement);
            }
        });

        daysContainer.appendChild(dayCell);
    }
}