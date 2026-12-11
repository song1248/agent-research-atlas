# Agent Research Atlas

[연구 노트](https://song1248.github.io/agent-research-atlas/)

## 작성

Node.js 24에서 `npm ci`를 실행한다. `npm run dev`로 미리 보고, `npm run check`와 `npm run build`로 검증한다. `main`에 푸시하면 GitHub Pages에 자동 배포된다.

`templates/note.md`를 `content/notes/`에 복사해 작성한다. 파일명은 URL에 쓰인다. 노트 하나에서 질문 하나를 다룬다. A4 두 페이지 안팎에서 개념, 사례, 근거를 연결하고, 적용 범위가 중요한 경우 함께 설명한다. 문헌과 태그는 각각 `content/references/library.yaml`, `content/topics/topics.yaml`에서 관리한다.

연결할 문장의 문단 끝에는 `[¶](#claim-stable-id)` 형식으로 ID를 붙인다. `content/relations/links.jsonl`에 양쪽 문장의 노트 ID, 앵커, 인용문, 검토일을 기록한다. 빌드는 링크와 인용문이 실제 게시물과 일치하는지 확인한다.

## 문헌과 관점별 연구

`kind: literature`는 문헌 노트다. 제목에 원문의 개념이나 결과를 쓰고, 저자의 문제 설정, 주장과 방법, 사례나 실험 결과, 결론의 범위를 설명한다. 한 문헌을 여러 주제로 나눌 때도 각 세부 글이 해당 문헌의 한 주제를 독립적으로 설명하게 한다.

`kind: research`는 관점별 연구 노트다. 검토할 문제를 제시하고, 참고한 문헌에서 나온 근거, 그 근거에서 도출한 제안이나 해석, 검증할 가설을 구분해 쓴다. 한 글에 여러 문헌의 위치를 기록할 수 있다. 기존 문헌 노트를 사용했다면 그 글의 근거 문장에 링크하고, `links.jsonl`에 관계와 참고한 이유를 기록한다. 그러면 연구 글의 근거 목록과 문헌 글의 역방향 연결이 함께 표시된다.

화면 서식은 `src/styles/global.css`에 있다.

홈의 문헌 순서와 학습 영역은 `content/reading-path.yaml`에서 관리한다.

## 태그와 참고 위치

노트에는 연구 주제·분야·목적 태그를 지정한다. 태그의 ID와 바로 위 상위 태그를 `content/topics/topics.yaml`에 등록하면 태그 트리와 하위 태그 통합 목록이 만들어진다. 상위 태그가 여럿이면 각 경로에서 같은 태그 페이지를 연다. [Obsidian 태그 보기](https://obsidian.md/help/plugins/tags) · [W3C SKOS Primer](https://www.w3.org/TR/skos-primer/)

`brief`에서 핵심 요약표의 두 열과 내용을 적는다. `sources`에는 문서별로 참고 지점을 모두 기록한다. 각 위치는 `label`과 글에서 어떻게 사용했는지 설명하는 `usedFor`를 갖는다. PDF 뷰어의 페이지 번호는 `page`에 적고, 그림이나 절의 독립 주소가 있을 때는 `url`을 지정한다. 표지 때문에 인쇄본 쪽수와 PDF 페이지가 다르면 `label`에는 인쇄본 쪽수를, `page`에는 실제 PDF 페이지를 적는다.

## 세부 노트 묶기

세부 노트의 `tags.parent`에 상위 노트의 제목이나 파일명을 적는다. 예를 들어 `parent: ["의미 형성의 비용 구조 — 표상 선택, 자료 부호화, 목표 과제"]`는 해당 글 아래에 노트를 추가한다. 파일명을 쓰면 상위 노트의 제목을 바꿔도 연결된다. 상위가 여럿이면 제목 또는 파일명을 목록으로 넣는다. `order`는 같은 상위에 속한 글의 선택적 정렬값이다.

상위 노트와 홈에 세부 노트 목록이 자동으로 표시된다. 세부 노트도 각각 주제·분야·목적 태그, 요약표, 참고 위치를 가진다. 기존 `part_of` 문장 연결이 있으면 그 문장으로 이동하고, 새 묶음은 `links.jsonl`을 따로 수정할 필요 없이 동작한다. 홈의 관점별 글도 `order`로 순서를 정할 수 있다.

## 본문에 근거 달기

참고 위치에 `claims: [claim-definition]`을 넣으면 해당 문단을 눌러 근거를 열 수 있다. 문단에 마우스를 올리거나 키보드로 포커스하면 왼쪽에 문단 링크가 표시된다. 여러 위치가 같은 문단을 뒷받침하면 패널에서 위치를 고를 수 있다. 같은 문단을 다시 누르면 선택한 참고 위치로 돌아간다.

문헌 등록부에 `preview: true`를 넣은 PDF는 `page`에 지정한 쪽에서 열린다. `pdfTop`에는 그 페이지 위에서부터 해당 문단, 표, 그림이 시작하기 직전까지의 거리를 PDF 포인트로 적는다. 뷰어가 위치 이동을 지원하면 해당 영역부터 보인다. 짧은 원문 발췌는 `excerpt`에 적는다. 노트 끝에는 문헌별 참고 위치가 표시된다.

그림, 표, 식, 본문 구절에서 원문 하나를 바로 열려면 참고 위치에 `anchor: figure-4`처럼 노트 안에서 고유한 이름을 넣고 `[그림 4](#source-figure-4)`로 연결한다. 페이지 대부분을 차지하는 그림에는 `page`와 `fitPage: true`를 써서 한 페이지로 표시할 수 있다. 본문과 참고 목록의 위치 링크는 같은 원문 패널을 연다.

사용이 허용된 그림은 참고 위치의 `image`에 `url`, `alt`, `credit`을 넣어 표시한다. 예시는 [시각화 설계의 네 층위](https://song1248.github.io/agent-research-atlas/notes/visualization-design-2014/#claim-main)의 Munzner 그림 4.2다.

## 읽기 도구

본문에서 텍스트를 선택하면 **중요 표시**와 **내 댓글** 메뉴가 열린다. **읽기 도구**에는 목차와 해당 글에 저장한 주석이 표시된다. 개인 주석은 현재 브라우저에 저장된다. **공개 댓글**은 새 탭의 같은 글에서 Hypothesis를 열며 게시에는 Hypothesis 계정이 필요하다.

문장을 다시 찾는 방식은 W3C의 Text Quote Selector와 저장 위치를 참고했다. 선택 메뉴와 사이드 주석의 흐름은 Hypothesis와 Recogito의 텍스트 주석 방식을 참고했다. [W3C Web Annotation Data Model](https://www.w3.org/TR/annotation-model/) · [Hypothesis 주석 안내](https://web.hypothes.is/help/annotation-basics-in-the-hypothesis-web-app/) · [Recogito Text Annotator](https://github.com/recogito/text-annotator-js)
