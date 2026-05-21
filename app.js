// Intro Animation Logic
document.body.style.overflow = 'hidden';
setTimeout(() => {
    const introOverlay = document.getElementById('intro-overlay');
    if (introOverlay) {
        introOverlay.style.opacity = '0';
        setTimeout(() => {
            introOverlay.remove();
        }, 800); // Intro removed. Profile selection is now visible
    }
}, 4000); // 4 seconds animation

// Profile Selection Logic
window.selectProfile = function(name) {
    const profileLayer = document.getElementById('profile-selection');
    if(profileLayer) {
        profileLayer.classList.add('hidden');
        setTimeout(() => {
            profileLayer.remove();
            document.body.style.overflow = 'auto'; // allow scrolling main app
            
            const userGreeting = document.getElementById('user-greeting');
            if(userGreeting) userGreeting.textContent = name;
        }, 500);
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const posters = document.querySelectorAll('.poster-container');
    const categoryTitle = document.getElementById('category-title');
    const mainGrid = document.getElementById('main-grid');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Filtering logic
    filterBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const target = btn.getAttribute('data-target');
            
            // Update Title
            if (target === 'all') categoryTitle.textContent = "가장 인기 있는 여행지";
            else if (target === 'asia') categoryTitle.textContent = "아시아의 정취";
            else if (target === 'se-asia') categoryTitle.textContent = "동남아시아의 휴양지";
            else if (target === 'europe') categoryTitle.textContent = "유럽의 낭만";

            // Filter Posters
            posters.forEach(poster => {
                const categories = poster.getAttribute('data-category').split(' ');
                if (target === 'all' || categories.includes(target)) {
                    poster.classList.remove('hidden');
                } else {
                    poster.classList.add('hidden');
                }
            });
        });
    });

    // Home Logo click
    document.getElementById('home-logo').addEventListener('click', () => {
        document.querySelector('.filter-btn[data-target="all"]').click();
    });

    // 여행국가별 꿀팁 데이터
    const countryTips = {
        "방콕": {
            img: "방콕.jpeg",
            tip: "방콕의 왕궁은 반바지/슬리퍼 입장이 무조건 불가합니다! 얇은 긴 바지를 꼭 챙기세요. 그리고 마사지는 유명한 카오산 로드보다 숙소 근처의 이름 없는 로컬 샵이 가성비가 훨씬 좋고 시원한 경우가 많습니다."
        },
        "도쿄": {
            img: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
            tip: "도쿄 지하철은 한국과 달리 노선에 따라 회사가 다릅니다. 환승할 때 요금이 이중으로 부과될 수 있으니, 무제한 패스권(메트로 패스)을 구입하거나 스이카(Suica) 카드를 꼭 발급받으세요."
        },
        "싱가포르": {
            img: "싱가포르.JPG",
            tip: "길거리에서 껌을 씹거나 무단횡단 시 어마어마한 벌금을 냅니다. 하지만 이 엄격한 법 덕분에 전 세계에서 가장 깨끗하고, 밤늦게 돌아다녀도 가장 안전한 밤바다 야경을 즐길 수 있습니다."
        },
        "이탈리아": {
            img: "이탈리아.jpg",
            tip: "관광지 식당에서 자릿세(Coperto)를 따로 받는 경우가 흔합니다. 팁을 줄 필요가 없으니 당황하지 마세요. 또한 소매치기가 엄청나게 많으니 가방 무조건 앞으로 매고 지퍼에 자물쇠를 거세요!"
        },
        "일본": {
            img: "일본.jpeg",
            tip: "지방 소도시 여행의 맛은 료칸과 온천입니다. 식당이나 편의점에서 현금만 받는 곳이 아직 많아서 트래블월렛뿐만 아니라 반드시 지폐와 동전지갑을 여유 있게 챙겨가야 합니다."
        },
        "제주도": {
            img: "제주도.jpeg",
            tip: "바닷바람이 생각보다 매우 세서 예쁜 모자를 쓰면 날아가기 일쑤입니다! 꼭 끈이 달린 모자를 쓰거나 헤어스프레이로 강력하게 고정하세요. 렌터카 빌릴 때 완전자차 보험은 강력 추천합니다."
        },
        "중국": {
            img: "중국.JPG",
            tip: "외국인은 알리페이 현지 등록이 복잡할 수 있습니다. 출국 전 반드시 '알리페이 투어패스'나 카드를 미리 연동해서 활성화하고 가셔야 밥 먹고 돈 낼 때 당황하지 않습니다. 대부분 현금을 안 받아요."
        },
        "코타키나발루": {
            img: "코타키나발루.jpeg",
            tip: "세계 3대 석양으로 유명합니다. 하지만 비(건기/우기)가 언제 내릴지 모르니 '탄중아루 해변'의 일몰을 첫날부터 매일매일 시도하세요. 섬 투어 시 반입 금지 선크림(산호 파괴 성분)인지 꼭 체크하세요."
        },
        "홍콩": {
            img: "홍콩.JPG",
            tip: "심포니 오브 라이트를 가장 멋지게 보려면 구룡반도 스타의 거리로 가세요. 에어컨이 지나치게 강해서 한여름에 여행 가더라도 얇은 긴팔 가디건이나 바람막이는 '생존 필수품'입니다."
        }
    };

    const detailOverlay = document.getElementById('detail-overlay');
    const closeDetailBtn = document.getElementById('close-detail');

    // 포스터 클릭 시 디테일 모달 팝업
    document.querySelectorAll('.poster-container').forEach(poster => {
        poster.addEventListener('click', () => {
            const cityName = poster.querySelector('.poster-name').textContent;
            const data = countryTips[cityName];

            if (data) {
                document.getElementById('detail-img').src = data.img;
                document.getElementById('detail-title').textContent = cityName;
                document.getElementById('detail-tip').textContent = data.tip;
            } else {
                // Mapping failed fallback
                document.getElementById('detail-img').src = poster.querySelector('img').src;
                document.getElementById('detail-title').textContent = cityName;
                document.getElementById('detail-tip').textContent = "현재 이 여행지에 대한 팁을 업데이트 중입니다. 기대해 주세요!";
            }

            // Show Modal
            detailOverlay.classList.add('active');
        });
    });

    closeDetailBtn.addEventListener('click', () => {
        detailOverlay.classList.remove('active');
    });
    detailOverlay.addEventListener('click', (e) => {
        if(e.target === detailOverlay) detailOverlay.classList.remove('active');
    });
});

/* ==========================================================================
   Profile & Modals Logic
   ========================================================================== */
const profileBtn = document.getElementById('profile-btn');
const modalOverlay = document.getElementById('modal-overlay');
const loginModal = document.getElementById('login-modal');
const contactModal = document.getElementById('contact-modal');
const closeBtns = document.querySelectorAll('.modal-close');

const loginForm = document.getElementById('login-form');
const contactForm = document.getElementById('contact-form');
const userNameDisplay = document.getElementById('user-greeting');

let isLoggedIn = false;
let currentUserName = '';
let currentUserEmail = '';

// Open Modal
profileBtn.addEventListener('click', () => {
    modalOverlay.classList.add('active');
    if(isLoggedIn) {
        loginModal.style.display = 'none';
        contactModal.style.display = 'flex';
    } else {
        loginModal.style.display = 'flex';
        contactModal.style.display = 'none';
        
        // Reset inputs
        const nameInput = document.getElementById('login-name');
        if(nameInput) nameInput.focus();
    }
});

// Close Modal
const closeModal = () => {
    modalOverlay.classList.remove('active');
};

closeBtns.forEach(btn => btn.addEventListener('click', closeModal));
modalOverlay.addEventListener('click', (e) => {
    if(e.target === modalOverlay) closeModal();
});

// Login Handler
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    currentUserName = document.getElementById('login-name').value.trim();
    currentUserEmail = document.getElementById('login-email').value.trim();
    
    if(currentUserName && currentUserEmail) {
        isLoggedIn = true;
        // Switch view
        loginModal.style.display = 'none';
        userNameDisplay.innerText = currentUserName;
        contactModal.style.display = 'flex';
        
        const msgInput = document.getElementById('contact-msg');
        if(msgInput) msgInput.focus();
    }
});

// Contact/Email Handler
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const msg = document.getElementById('contact-msg').value.trim();
    
    if(msg) {
        const adminEmail = 'gakong@dongyang.ac.kr';
        const subject = encodeURIComponent(`[TravelFlix] ${currentUserName}님의 문의/요청`);
        const body = encodeURIComponent(
            `보낸 사람: ${currentUserName} (${currentUserEmail})\n\n` +
            `내용:\n${msg}`
        );
        
        // Trigger mail client
        window.location.href = `mailto:${adminEmail}?subject=${subject}&body=${body}`;
        
        // Clean up and close
        document.getElementById('contact-msg').value = '';
        closeModal();
    }
});

/* ==========================================================================
   Share Tip Modal Logic
   ========================================================================== */
const shareTipBtn = document.getElementById('share-tip-btn');

if (shareTipBtn) {
    shareTipBtn.addEventListener('click', () => {
        const detailTitle = document.getElementById('detail-title');
        let loc = '';
        if (detailTitle) {
            loc = encodeURIComponent(detailTitle.textContent);
        }
        window.open(`share.html?location=${loc}`, '_blank');
    });
}
