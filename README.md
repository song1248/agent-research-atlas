# Agent Research Atlas

[연구 노트](https://song1248.github.io/agent-research-atlas/)

## 작성

Node.js 24에서 `npm ci`를 실행한다. `npm run dev`로 미리 보고, `npm run check`와 `npm run build`로 검증한다. `main`에 푸시하면 GitHub Pages에 자동 배포된다.

`templates/note.md`를 `content/notes/`에 복사해 작성한다. 파일명은 URL에 쓰인다. 노트 하나에서 질문 하나를 다룬다. A4 두 페이지 안팎에서 개념, 사례, 근거를 연결하고, 적용 범위가 중요한 경우 함께 설명한다. 문헌과 태그는 각각 `content/references/library.yaml`, `content/topics/topics.yaml`에서 관리한다.

연결할 문장의 문단 끝에는 `[¶](#claim-stable-id)` 형식으로 ID를 붙인다. `content/relations/links.jsonl`에 양쪽 문장의 노트 ID, 앵커, 인용문, 검토일을 기록한다. 빌드는 링크와 인용문이 실제 게시물과 일치하는지 확인한다.

화면 서식은 `src/styles/global.css`에 있다.

홈의 문헌 순서와 학습 영역은 `content/reading-path.yaml`에서 관리한다.

## 태그와 참고 위치

노트에는 연구 주제·분야·목적 태그를 지정한다. 태그의 ID와 바로 위 상위 태그를 `content/topics/topics.yaml`에 등록하면 태그 트리와 하위 태그 통합 목록이 만들어진다. 상위 태그가 여럿이면 각 경로에서 같은 태그 페이지를 연다. [Obsidian 태그 보기](https://obsidian.md/help/plugins/tags) · [W3C SKOS Primer](https://www.w3.org/TR/skos-primer/)

`brief`에서 핵심 요약표의 두 열과 내용을 적는다. `sources`에는 문서별로 참고 지점을 모두 기록한다. 각 위치는 `label`과 글에서 어떻게 사용했는지 설명하는 `usedFor`를 갖는다. PDF 뷰어의 페이지 번호는 `page`에 적고, 그림이나 절의 독립 주소가 있을 때는 `url`을 지정한다. 표지 때문에 인쇄본 쪽수와 PDF 페이지가 다르면 `label`에는 인쇄본 쪽수를, `page`에는 실제 PDF 페이지를 적는다.

## 세부 노트 묶기

세부 노트의 `tags.parent`에 상위 노트의 제목이나 파일명을 적는다. 예를 들어 `parent: ["의미 형성에 드는 비용을 어떻게 나눠 볼까"]`는 해당 글 아래에 노트를 추가한다. 파일명을 쓰면 상위 노트의 제목을 바꿔도 연결된다. 상위가 여럿이면 제목 또는 파일명을 목록으로 넣는다. `order`는 같은 상위에 속한 글의 선택적 정렬값이다.

상위 노트와 홈에 세부 노트 목록이 자동으로 표시된다. 세부 노트도 각각 주제·분야·목적 태그, 요약표, 참고 위치를 가진다. 기존 `part_of` 문장 연결이 있으면 그 문장으로 이동하고, 새 묶음은 `links.jsonl`을 따로 수정할 필요 없이 동작한다.

## 원문 나란히 보기

출처가 브라우저 안에서 열 수 있는 PDF를 제공하면 문헌 등록부의 `preview: true`로 미리보기를 켠다. 노트에 `page`가 있으면 그 PDF 페이지부터 열린다. 직접 표시하기 어려운 문서의 짧은 원문 발췌는 참고 위치의 `excerpt`에 넣을 수 있다. 노트에서는 미리보기와 원문 새 탭 링크를 함께 제공한다.
