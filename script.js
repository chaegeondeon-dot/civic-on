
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
