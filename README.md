# 모바일 프로토타입

팀이 함께 쓰는 모바일 화면 프로토타이핑 도구입니다. 좌측 사이드바에서 화면을 고르면
중앙의 393 × 852 프레임에 표시됩니다.

**배포 주소:** https://laseon-kim.github.io/example/

## 화면 추가하기

1. `screens/_template.html` 을 복사해 `screens/내화면.html` 로 저장합니다.
2. `app.js` 의 `SCREENS` 목록에 한 줄 추가합니다.

   ```js
   { id: "my-screen", title: "내 화면", file: "screens/내화면.html", group: "메인" },
   ```

3. 커밋 후 `main` 에 푸시하면 1~2분 안에 배포 주소에 반영됩니다.

`id` 는 주소의 `#` 뒤에 붙습니다. 예를 들어 `#home` 을 붙인 링크를 공유하면
팀원이 바로 그 화면을 열게 됩니다. 툴바의 "링크 복사" 버튼이 현재 화면의 링크를 복사해 줍니다.

## 화면 만들 때 알아둘 것

- 각 화면은 iframe 안에서 독립적으로 열리므로 화면끼리 CSS가 충돌하지 않습니다.
  화면 전용 스타일은 해당 HTML 파일의 `<style>` 태그에 그대로 작성하세요.
- `_screen.css` 는 모든 화면이 공유하는 기본 스타일입니다. 여기를 고치면 전체 화면에 영향이 갑니다.
- 노치와 홈 인디케이터를 피하려면 `safe-top` / `safe-bottom` 클래스를 쓰세요.
  단, 같은 요소에 `padding: 10px 0` 같은 단축 속성을 쓰면 이 클래스의 여백이 지워져
  내용이 홈 인디케이터에 겹칩니다. `padding-top` 처럼 방향을 지정해서 쓰세요.
- 화면 간 이동은 평범한 링크로 하면 됩니다. 예: `<a href="home.html">`

## 로컬에서 확인하기

`file://` 로 열면 iframe이 차단되므로 로컬 서버로 실행하세요.

```sh
python3 -m http.server 8000
```

그다음 http://localhost:8000 을 엽니다.

## GitHub Pages 설정

저장소의 Settings → Pages → Source 를 **GitHub Actions** 로 한 번만 지정하면 됩니다.
그다음부터는 `main` 에 푸시할 때마다 `.github/workflows/deploy.yml` 이 자동으로 배포합니다.
빌드 과정이 없어서 저장소 파일이 그대로 올라갑니다.

배포 상태는 Actions 탭에서 볼 수 있고, 같은 탭의 **Deploy to GitHub Pages** → *Run workflow* 로
푸시 없이 수동 배포도 가능합니다.

`.nojekyll` 파일은 지우지 마세요. 지금의 Actions 배포에서는 Jekyll 이 돌지 않아 없어도 되지만,
Source 를 *Deploy from a branch* 로 되돌리는 순간 이 파일이 없으면 `_` 로 시작하는
`_screen.css` 와 `_template.html` 이 배포에서 조용히 빠집니다.
