// ============================================
// AI 공모전 수상작 갤러리 - JavaScript
// ============================================

// 실제 수상작 데이터
const awardsData = [
    {
        id: 1,
        type: 'video',
        title: '환상별곡',
        creator: '조규대',
        contest: '2024 V컬러링 AI 영상 공모전',
        award: '대상',
        theme: 'V컬러링 서비스에 적합한 AI 영상 콘텐츠 제작',
        intent: '화려한 이미지나 이펙트보다는 사용자가 빠르게 몰입할 수 있는 스토리를 전달하려 노력했습니다. AI 기술을 활용하여 환상적인 분위기의 영상을 제작했습니다.',
        tools: ['생성형 AI', 'AI 영상 편집'],
        prompt: `[영상 프롬프트 - 환상별곡]

스타일: 환상적, 몽환적, 한국 전통 + 현대 퓨전
분위기: dreamy, mystical, ethereal atmosphere

씬 1: A mystical Korean landscape at twilight, traditional hanok silhouettes against a gradient sky of purple and gold, floating cherry blossom petals, cinematic lighting

씬 2: Abstract flowing patterns inspired by Korean traditional patterns (dancheong), morphing colors from deep blue to magenta, smooth transitions

씬 3: A figure in flowing hanbok dancing with light trails, ethereal glow, particle effects, slow motion movement`,
        thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&h=400&fit=crop',
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
    },
    {
        id: 2,
        type: 'video',
        title: '갓바위의 경상북도 모험기',
        creator: '대상 수상자',
        contest: '2024 경북 AI 숏폼 크리에이터 어워드',
        award: '대상 (세로형)',
        theme: '경상북도의 매력을 AI 숏폼 콘텐츠로 표현',
        intent: '경산의 상징인 갓바위가 경상북도 곳곳을 여행하는 모습을 재미있고 참신하게 표현했습니다. AI를 활용하여 갓바위 캐릭터에 생명력을 불어넣었습니다.',
        tools: ['AI 캐릭터 생성', 'AI 영상 편집', '숏폼 제작 AI'],
        prompt: `[숏폼 프롬프트 - 갓바위 모험기]

캐릭터: Gatbawi (stone statue with traditional Korean hat) as a cute animated character, friendly expression, round features

스타일: Pixar-style 3D animation, vibrant colors, Korean cultural elements

여행 장면들:
- Gatbawi character walking through Gyeongbuk tourist spots
- Visiting traditional markets, temples, and natural landscapes
- Cute reactions and expressions at each location
- Vertical video format optimized for mobile viewing

분위기: cheerful, adventurous, family-friendly, Korean tourism promotion`,
        thumbnail: 'https://images.unsplash.com/photo-1548115184-bc6544d06a58?w=600&h=400&fit=crop',
        videoUrl: null
    },
    {
        id: 3,
        type: 'video',
        title: '흑두루미에게 친구를 만들어주고 싶어',
        creator: '스튜디오 프리윌루전 AI 아티스트팀',
        contest: '2024 글로벌 콘텐츠 페스티벌 in 순천',
        award: '대상',
        theme: '순천의 생태와 자연을 AI로 표현한 창의적 영상 콘텐츠',
        intent: '순천만의 상징인 흑두루미를 주인공으로, AI 기술을 활용하여 자연과 친구, 그리고 환경 보호의 메시지를 담았습니다. 다양한 AI 도구를 조합하여 높은 완성도를 달성했습니다.',
        tools: ['Midjourney', 'Stable Diffusion', 'Gen3', 'Luma', 'Runway'],
        prompt: `[복합 AI 프롬프트 - 흑두루미]

Midjourney 이미지 생성:
hooded crane (Grus monacha) in Suncheon Bay wetlands, cinematic composition, golden hour lighting, mist rising from water, photorealistic, 8k --ar 16:9 --v 6

Stable Diffusion 배경:
Korean wetland ecosystem, reed fields swaying in wind, distant mountains, soft ethereal lighting, nature documentary style

Runway/Luma 영상 변환:
Image-to-video: gentle camera movement, crane taking flight, water ripples, seamless loop, ambient nature sounds implied

스토리 요소:
- Lonely crane searching for a friend
- Meeting other wetland creatures
- Environmental harmony message
- Hopeful, heartwarming conclusion`,
        thumbnail: 'https://images.unsplash.com/photo-1551085254-e96b210db58a?w=600&h=400&fit=crop',
        videoUrl: null
    },
    {
        id: 4,
        type: 'video',
        title: '여기는 제주, 디지털배움터!',
        creator: '대상 수상자',
        contest: '디지털배움터 2024 AI 영상 공모전',
        award: '대상',
        theme: '디지털배움터 교육 경험과 사례를 AI 영상 콘텐츠로 제작',
        intent: '제주도에서의 디지털 교육 경험을 생동감 있게 전달하고, AI 기술을 활용하여 교육의 즐거움과 변화를 시각적으로 표현했습니다.',
        tools: ['생성형 AI', 'AI 영상 편집', '텍스트-투-비디오'],
        prompt: `[교육 영상 프롬프트 - 제주 디지털배움터]

배경 설정:
Jeju Island scenery, beautiful coastal views, traditional and modern Jeju architecture, warm community atmosphere

교육 장면:
- Senior citizens learning to use smartphones, tablets
- Friendly instructor helping with digital skills
- Joyful expressions of accomplishment
- Intergenerational learning moments

시각 스타일:
Bright, optimistic color palette, documentary-style footage with AI enhancement, Korean text overlays, heartwarming mood

메시지:
Digital inclusion, lifelong learning, community connection through technology`,
        thumbnail: 'https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=600&h=400&fit=crop',
        videoUrl: null
    },
    {
        id: 5,
        type: 'video',
        title: 'AI와 함께 하는 삼성현역사문화공원 여행',
        creator: '최우수상 수상자',
        contest: '2024 경북 AI 숏폼 크리에이터 어워드',
        award: '최우수상 (가로형)',
        theme: '경상북도의 역사문화 관광지를 AI로 소개',
        intent: 'AI 기술을 활용하여 삼성현역사문화공원의 역사적 가치와 아름다움을 현대적 감각으로 재해석했습니다.',
        tools: ['AI 내레이션', 'AI 영상 생성', '이미지 투 비디오'],
        prompt: `[관광 영상 프롬프트 - 삼성현역사문화공원]

로케이션:
Samseong Hyeon Historical Culture Park, Gyeongbuk Korea, traditional Korean architecture, beautiful gardens, historical monuments

영상 스타일:
Cinematic drone shots, smooth transitions, historical reenactment elements created with AI, educational yet engaging tone

AI 활용:
- AI-generated historical figure representations
- Text-to-speech narration in Korean
- Image-to-video for still photographs
- Color grading and enhancement

분위기: educational, majestic, culturally rich, tourism promotional`,
        thumbnail: 'https://images.unsplash.com/photo-1548115184-bc6544d06a58?w=600&h=400&fit=crop',
        videoUrl: null
    },
    {
        id: 6,
        type: 'image',
        title: 'AI가 생성한 한국 이미지',
        creator: '권혜인 (국민대 산업디자인학과)',
        contest: 'CCF 2024 한국이미지커뮤니케이션연구원 공모전',
        award: '대상',
        theme: 'AI 이미지 생성기를 활용한 한국 홍보 이미지 제작',
        intent: '한국의 전통미와 현대적 감각을 AI로 융합하여, 외국인에게 한국의 매력을 전달할 수 있는 이미지를 제작했습니다.',
        tools: ['AI 이미지 생성기', 'Midjourney', 'DALL-E'],
        prompt: `[한국 홍보 이미지 프롬프트]

Midjourney 프롬프트:
Beautiful Korea promotional image, fusion of traditional and modern Korean culture, hanbok-wearing figure in futuristic Seoul cityscape, cherry blossoms and neon lights, vibrant colors, K-culture elements, tourism poster style --ar 3:4 --v 6 --style raw

추가 요소:
- Traditional Korean patterns (dancheong) integrated with modern design
- Iconic Seoul landmarks (Gyeongbokgung, Namsan Tower, Dongdaemun DDP)
- K-pop and K-drama aesthetic influence
- Warm, inviting atmosphere

스타일 키워드:
promotional, vibrant, cultural fusion, modern Korea, travel inspiration`,
        thumbnail: 'https://images.unsplash.com/photo-1517154421773-0529f29ea451?w=600&h=400&fit=crop',
        videoUrl: null
    },
    {
        id: 7,
        type: 'image',
        title: '생명의 땅 으뜸전남',
        creator: '수상자',
        contest: '전남 생성형 AI 이미지 콘텐츠 공모전',
        award: '수상작',
        theme: '전남의 매력을 생성형 AI 툴을 활용하여 이미지 콘텐츠로 표현',
        intent: '전라남도의 풍요로운 자연과 문화유산을 AI 이미지 생성 기술로 아름답게 표현하여 지역의 가치를 널리 알리고자 했습니다.',
        tools: ['생성형 AI', 'Stable Diffusion', 'Midjourney'],
        prompt: `[전남 홍보 이미지 프롬프트]

Stable Diffusion 프롬프트:
Jeollanam-do South Korea landscape, lush green tea fields of Boseong, traditional Korean countryside, golden rice paddies, coastal beauty, Dadohae islands in distance, warm sunset lighting, masterpiece quality, highly detailed

Midjourney 버전:
"Land of Life" Jeonnam Korea, abundant nature, traditional hanok villages nestled in mountains, vibrant autumn colors, fertile farmlands, fishing villages, cultural heritage sites, promotional tourism poster style --ar 16:9 --v 6

스타일: 
warm, abundant, life-giving, natural beauty, cultural richness, Korean pastoral`,
        thumbnail: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=600&h=400&fit=crop',
        videoUrl: null
    },
    {
        id: 8,
        type: 'image',
        title: '한국의 사계',
        creator: 'AI 아티스트',
        contest: '2024 AI 아트 공모전',
        award: '우수상',
        theme: '한국의 계절 변화를 AI로 표현',
        intent: '한국의 아름다운 사계절을 AI 이미지 생성 기술로 표현하여, 각 계절의 독특한 매력을 담아냈습니다.',
        tools: ['Midjourney', 'DALL-E 3', 'Stable Diffusion XL'],
        prompt: `[한국 사계절 프롬프트]

봄 (Spring):
Korean spring landscape, cherry blossoms in full bloom along Yeojwacheon stream, soft pink petals floating, traditional Korean bridge, misty morning atmosphere --ar 16:9 --v 6

여름 (Summer):
Korean summer, lush green mountains, traditional Korean pavilion by lotus pond, morning mist, cicada season atmosphere, Seoraksan national park vibes --ar 16:9 --v 6

가을 (Autumn):
Korean autumn foliage, Naejangsan temple surrounded by vibrant red and orange maple leaves, golden ginkgo trees, crisp autumn air, peak foliage season --ar 16:9 --v 6

겨울 (Winter):
Korean winter wonderland, snow-covered Gyeongbokgung palace, traditional hanok rooftops with fresh snow, peaceful winter morning, soft snowfall --ar 16:9 --v 6`,
        thumbnail: 'https://images.unsplash.com/photo-1578637387939-43c525550085?w=600&h=400&fit=crop',
        videoUrl: null
    }
];

// DOM 요소
const galleryGrid = document.getElementById('galleryGrid');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const filterBtns = document.querySelectorAll('.filter-btn');
const copyBtn = document.getElementById('copyBtn');
const copyBtnText = document.getElementById('copyBtnText');

// 통계 업데이트
function updateStats() {
    const total = awardsData.length;
    const videos = awardsData.filter(item => item.type === 'video').length;
    const images = awardsData.filter(item => item.type === 'image').length;

    animateNumber('totalWorks', total);
    animateNumber('totalVideos', videos);
    animateNumber('totalImages', images);
}

// 숫자 애니메이션
function animateNumber(elementId, target) {
    const element = document.getElementById(elementId);
    let current = 0;
    const increment = target / 30;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 30);
}

// 카드 생성
function createCard(item) {
    const card = document.createElement('div');
    card.className = 'card';
    card.dataset.type = item.type;
    card.dataset.id = item.id;

    card.innerHTML = `
    <div class="card-thumbnail">
      <img src="${item.thumbnail}" alt="${item.title}" loading="lazy">
      <span class="card-type-badge ${item.type}">${item.type === 'video' ? '🎬 숏폼' : '🖼️ 이미지'}</span>
      <span class="card-award">🏆 ${item.award}</span>
    </div>
    <div class="card-content">
      <div class="card-contest">${item.contest}</div>
      <h3 class="card-title">${item.title}</h3>
      <div class="card-creator">👤 ${item.creator}</div>
      <div class="card-tools">
        ${item.tools.slice(0, 3).map(tool => `<span class="tool-tag">${tool}</span>`).join('')}
      </div>
    </div>
  `;

    card.addEventListener('click', () => openModal(item));
    return card;
}

// 갤러리 렌더링
function renderGallery(filter = 'all') {
    galleryGrid.innerHTML = '';

    const filteredData = filter === 'all'
        ? awardsData
        : awardsData.filter(item => item.type === filter);

    filteredData.forEach((item, index) => {
        const card = createCard(item);
        card.style.animationDelay = `${index * 0.1}s`;
        galleryGrid.appendChild(card);
    });
}

// 필터 기능
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderGallery(btn.dataset.filter);
    });
});

// 모달 열기
function openModal(item) {
    document.getElementById('modalContest').textContent = item.contest;
    document.getElementById('modalTitle').textContent = item.title;
    document.getElementById('modalAwardText').textContent = item.award;
    document.getElementById('modalTheme').textContent = item.theme;
    document.getElementById('modalIntent').textContent = item.intent;
    document.getElementById('modalPrompt').textContent = item.prompt;

    // 도구 태그
    const toolsContainer = document.getElementById('modalTools');
    toolsContainer.innerHTML = item.tools.map(tool =>
        `<span class="modal-tool-tag">${tool}</span>`
    ).join('');

    // 미디어
    const mediaContainer = document.getElementById('modalMedia');
    if (item.type === 'video' && item.videoUrl) {
        mediaContainer.innerHTML = `<iframe src="${item.videoUrl}" frameborder="0" allowfullscreen></iframe>`;
    } else {
        mediaContainer.innerHTML = `<img src="${item.thumbnail}" alt="${item.title}">`;
    }

    // 복사 버튼 리셋
    copyBtn.classList.remove('copied');
    copyBtnText.textContent = '복사하기';

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// 모달 닫기
function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});

// ESC 키로 모달 닫기
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// 프롬프트 복사
copyBtn.addEventListener('click', async () => {
    const promptText = document.getElementById('modalPrompt').textContent;

    try {
        await navigator.clipboard.writeText(promptText);
        copyBtn.classList.add('copied');
        copyBtnText.textContent = '복사됨! ✓';

        setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyBtnText.textContent = '복사하기';
        }, 2000);
    } catch (err) {
        // 폴백: 구형 브라우저 지원
        const textarea = document.createElement('textarea');
        textarea.value = promptText;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);

        copyBtn.classList.add('copied');
        copyBtnText.textContent = '복사됨! ✓';

        setTimeout(() => {
            copyBtn.classList.remove('copied');
            copyBtnText.textContent = '복사하기';
        }, 2000);
    }
});

// 초기화
document.addEventListener('DOMContentLoaded', () => {
    renderGallery();
    updateStats();
});
