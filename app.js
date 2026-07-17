// 화면을 추가하려면 screens/ 에 HTML 파일을 만들고 아래 목록에 한 줄 추가하세요.
// group 은 사이드바에서 화면들을 묶는 이름입니다.
const SCREENS = [
  { id: "login", title: "로그인", file: "screens/login.html", group: "온보딩" },
  { id: "home", title: "홈", file: "screens/home.html", group: "메인" },
];

const list = document.getElementById("screen-list");
const frame = document.getElementById("screen-frame");
const titleEl = document.getElementById("screen-title");

function renderSidebar() {
  let lastGroup = null;

  for (const screen of SCREENS) {
    if (screen.group !== lastGroup) {
      const groupEl = document.createElement("li");
      groupEl.className = "screen-list__group";
      groupEl.textContent = screen.group;
      list.append(groupEl);
      lastGroup = screen.group;
    }

    const item = document.createElement("li");
    const link = document.createElement("a");
    link.className = "screen-list__link";
    link.href = `#${screen.id}`;
    link.textContent = screen.title;
    link.dataset.id = screen.id;
    item.append(link);
    list.append(item);
  }
}

function showScreen(id) {
  const screen = SCREENS.find((s) => s.id === id) ?? SCREENS[0];
  if (!screen) return null;

  frame.src = screen.file;
  titleEl.textContent = screen.title;
  document.title = `${screen.title} · 모바일 프로토타입`;

  for (const link of list.querySelectorAll(".screen-list__link")) {
    if (link.dataset.id === screen.id) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  }

  return screen;
}

function syncFromHash() {
  const screen = showScreen(location.hash.slice(1));
  // 주소에 화면 id를 남겨야 "링크 복사"가 지금 보이는 화면을 가리킵니다.
  if (screen && location.hash !== `#${screen.id}`) {
    history.replaceState(null, "", `#${screen.id}`);
  }
}

document.getElementById("reload-btn").addEventListener("click", () => {
  // 캐시된 화면 대신 최신 파일을 다시 읽습니다.
  frame.contentWindow.location.reload();
});

document.getElementById("copy-link-btn").addEventListener("click", async (event) => {
  const button = event.currentTarget;
  try {
    await navigator.clipboard.writeText(location.href);
    button.textContent = "복사됨";
  } catch {
    button.textContent = "복사 실패";
  }
  setTimeout(() => {
    button.textContent = "링크 복사";
  }, 1500);
});

window.addEventListener("hashchange", syncFromHash);

renderSidebar();
syncFromHash();
