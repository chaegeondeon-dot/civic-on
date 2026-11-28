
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
