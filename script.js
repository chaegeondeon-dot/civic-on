
// CIVIC ON - Main JavaScript

const menuButton = document.getElementById("menuButton");
const navigation = document.getElementById("navigation");

// 모바일 메뉴 열기 및 닫기
menuButton.addEventListener("click", function () {
  navigation.classList.toggle("active");
});

// 메뉴 선택 시 자동으로 닫기
const navigationLinks = navigation.querySelectorAll("a");

navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    navigation.classList.remove("active");
  });
});

// 홈페이지 초기화
document.addEventListener("DOMContentLoaded", function () {
  console.log("CIVIC ON 플랫폼이 정상적으로 실행되었습니다.");
});
// CIVIC ON - Integrated Search System

const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");
const searchResults = document.getElementById("searchResults");

// 초기 검색 자료
const civicData = [
  {
    category: "행정정보",
    title: "공공 행정정보 안내",
    description: "정부와 공공기관의 행정정보를 확인할 수 있는 자료입니다.",
    keywords: "행정 정부 공공기관 기관"
  },
  {
    category: "사회분석",
    title: "저출생 및 인구 변화",
    description: "인구구조 변화와 저출생 관련 사회 현상을 살펴봅니다.",
    keywords: "저출생 인구 고령화 사회"
  },
  {
    category: "사회분석",
    title: "교육 현황 분석",
    description: "교육 환경과 교육 관련 사회 현황을 알아봅니다.",
    keywords: "교육 학교 학생 학습"
  },
  {
    category: "정책연구",
    title: "사회복지 정책 자료",
    description: "사회복지와 공공 지원 정책에 관한 자료입니다.",
    keywords: "복지 지원 사회 정책"
  },
  {
    category: "연구자료",
    title: "지역사회 발전 연구",
    description: "지역사회 발전과 지역 간 격차에 관한 연구 자료입니다.",
    keywords: "지역 지방 발전 연구"
  },
  {
    category: "정책연구",
    title: "환경 정책과 지속가능성",
    description: "환경 보호와 지속가능한 사회를 위한 정책 자료입니다.",
    keywords: "환경 기후 지속가능성 정책"
  }
];

function performSearch() {
  const keyword = searchInput.value.trim().toLowerCase();

  searchResults.innerHTML = "";

  if (!keyword) {
    searchResults.textContent = "검색어를 입력해 주세요.";
    return;
  }

  const results = civicData.filter(function(item) {
    const content = (
      item.category + " " +
      item.title + " " +
      item.description + " " +
      item.keywords
    ).toLowerCase();

    return content.includes(keyword);
  });

  if (results.length === 0) {
    searchResults.textContent = "검색 결과가 없습니다.";
    return;
  }

  results.forEach(function(item) {
    const article = document.createElement("article");
    article.className = "search-result";

    const category = document.createElement("small");
    category.textContent = item.category;

    const heading = document.createElement("h3");
    heading.textContent = item.title;

    const description = document.createElement("p");
    description.textContent = item.description;

    article.append(category, heading, description);
    searchResults.appendChild(article);
  });
}

searchButton.addEventListener("click", performSearch);

searchInput.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    performSearch();
  }
});
// CIVIC ON 통계 그래프
const chartCanvas = document.getElementById("socialChart");

if (chartCanvas && typeof Chart !== "undefined") {
  new Chart(chartCanvas, {
    type: "bar",
    data: {
      labels: ["인구", "교육", "경제", "환경"],
      datasets: [{
        label: "예시 지표 (임의 점수)",
        data: [75, 60, 85, 70],
        backgroundColor: [
          "#14243A",
          "#B8954B",
          "#54718F",
          "#9AAABD"
        ],
        borderRadius: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  });
}
// CIVIC ON 시민 정책 제안 기능
const policyTitle = document.getElementById("policyTitle");
const policyCategory = document.getElementById("policyCategory");
const policyContent = document.getElementById("policyContent");
const policySubmit = document.getElementById("policySubmit");
const policyList = document.getElementById("policyList");

let policyIdeas = JSON.parse(
  localStorage.getItem("civic_policy_ideas") || "[]"
);

function showPolicyIdeas() {
  if (!policyList) return;

  policyList.innerHTML = "";

  policyIdeas.forEach((idea) => {
    const card = document.createElement("div");
    card.className = "policy-card";

    const title = document.createElement("h3");
    title.textContent = idea.title;

    const category = document.createElement("p");
    category.textContent = "분야: " + idea.category;

    const content = document.createElement("p");
    content.textContent = idea.content;

    const date = document.createElement("small");
date.textContent = "등록일: " + (idea.date || "날짜 정보 없음");

const deleteButton = document.createElement("button");
deleteButton.textContent = "제안 삭제";
deleteButton.className = "policy-delete";

deleteButton.addEventListener("click", () => {
  if (!confirm("이 제안을 삭제할까요?")) return;

  policyIdeas = policyIdeas.filter(
    (item) => item !== idea
  );

  localStorage.setItem(
    "civic_policy_ideas",
    JSON.stringify(policyIdeas)
  );

  showPolicyIdeas();
});

card.append(title, category, content, date, deleteButton);
    policyList.appendChild(card);
  });
}

if (policySubmit) {
  policySubmit.addEventListener("click", () => {
    const title = policyTitle.value.trim();
    const category = policyCategory.value;
    const content = policyContent.value.trim();

    if (!title || !category || !content) {
      alert("모든 항목을 입력해 주세요.");
      return;
    }

    policyIdeas.unshift({
  title,
  category,
  content,
  date: new Date().toLocaleDateString("ko-KR")
});

    localStorage.setItem(
      "civic_policy_ideas",
      JSON.stringify(policyIdeas)
    );

    policyTitle.value = "";
    policyCategory.value = "";
    policyContent.value = "";

    showPolicyIdeas();
    alert("정책 제안이 등록되었습니다!");
  });
}

showPolicyIdeas();

// CIVIC ON 지역 정보 기능
document.addEventListener("DOMContentLoaded", function () {
  const regionSelect = document.getElementById("regionSelect");
  const regionSearchButton = document.getElementById("regionSearchButton");
  const regionResult = document.getElementById("regionResult");

  const regionData = {
    "서울": "대한민국의 수도이며 행정·경제·문화의 중심지입니다.",
    "부산": "대한민국의 대표적인 항구도시이자 해양도시입니다.",
    "대구": "영남권의 주요 도시이며 산업과 문화가 발달한 지역입니다.",
    "인천": "국제공항과 항만을 갖춘 국제 교류의 중심지입니다.",
    "광주": "민주주의 역사와 문화예술이 중요한 도시입니다.",
    "대전": "과학기술 연구기관이 모여 있는 연구 중심 도시입니다.",
    "울산": "자동차·조선·석유화학 산업이 발달한 도시입니다.",
    "세종": "대한민국의 행정중심복합도시입니다.",
    "경기": "대한민국에서 인구가 가장 많은 광역자치단체입니다.",
    "강원": "산과 바다, 관광자원이 풍부한 지역입니다.",
    "충북": "대한민국 중부 내륙에 위치한 지역입니다.",
    "충남": "산업과 농업이 함께 발달한 중부 지역입니다.",
    "전북": "전통문화와 농생명 산업이 발달한 지역입니다.",
    "전남": "해양과 섬, 농수산 자원이 풍부한 지역입니다.",
    "경북": "역사문화 유산과 첨단 산업이 함께 있는 지역입니다.",
    "경남": "기계·조선 산업과 해양도시가 발달한 지역입니다.",
    "제주": "아름다운 자연환경과 관광자원을 가진 특별자치도입니다."
  };

  if (!regionSelect || !regionSearchButton || !regionResult) {
    console.error("지역 정보 HTML 요소를 찾을 수 없습니다.");
    return;
  }

  regionSearchButton.addEventListener("click", function () {
    const selectedRegion = regionSelect.value;

    if (!selectedRegion) {
      alert("지역을 먼저 선택해 주세요.");
      return;
    }

    const card = document.createElement("div");
    card.className = "region-card";

    const heading = document.createElement("h3");
    heading.textContent = selectedRegion + " 지역 정보";

    const description = document.createElement("p");
    description.textContent =
      regionData[selectedRegion] || "등록된 지역 정보가 없습니다.";

    const notice = document.createElement("small");
    notice.textContent = "지역 소개용 기본 정보입니다.";

    card.append(heading, description, notice);
    regionResult.replaceChildren(card);
  });
});

  });
}
