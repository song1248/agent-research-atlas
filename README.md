# Agent Research Atlas

[연구 노트](https://song1248.github.io/agent-research-atlas/)

## 작성

Node.js 24에서 `npm ci`를 실행한다. `npm run dev`로 미리 보고, `npm run check`와 `npm run build`로 검증한다. `main`에 푸시하면 GitHub Pages에 자동 배포된다.

`templates/note.md`를 `content/notes/`에 복사해 작성한다. 파일명은 URL에 쓰인다. 노트 하나에서 질문 하나를 다룬다. A4 두 페이지 안팎에서 개념, 사례, 근거를 연결하고, 적용 범위가 중요한 경우 함께 설명한다. 문헌과 태그는 각각 `content/references/library.yaml`, `content/topics/topics.yaml`에서 관리한다.

제목과 소제목은 해당 글이나 절만 보아도 비교 대상과 핵심 결과를 알 수 있게 쓴다. 관찰값, 연구진의 추정, 모형의 예측, 작성자의 제안은 제목에서도 구분한다. 소제목을 수정할 때는 줄 끝의 `{#기존-id}`를 유지하면 배포된 목차 링크가 같은 절로 연결된다.

연결할 문장의 문단 끝에는 `[¶](#claim-stable-id)` 형식으로 ID를 붙인다. `content/relations/links.jsonl`에 양쪽 문장의 노트 ID, 앵커, 인용문, 검토일을 기록한다. 빌드는 링크와 인용문이 실제 게시물과 일치하는지 확인한다.

## 자료 추가

1. `templates/source.yaml`의 항목을 `content/references/library.yaml`에 복사하고 고유 ID, 제목, 원문 주소와 형태를 적는다. 노트를 작성하기 전에도 [자료 목록](https://song1248.github.io/agent-research-atlas/sources/)에서 찾을 수 있다.
2. 학회·학술지의 검색용 이름은 `forum`에, 회차·권호 등 서지 표기는 `venue`에 적는다. `platform`에 공식 게시처를 적고, 확인할 수 없으면 원문 주소의 호스트가 사용된다. 저자 사이트나 공개 PDF를 읽기용 주소로 사용할 수 있다.
3. `extent`에는 해당 판본의 쪽수(`pages`), 본문의 단어 수(`words`), 영상 길이(`minutes`)를 입력한다. 인쇄 쪽 범위, 공개 PDF 또는 출판사 판형처럼 분량의 기준도 적을 수 있다.
4. DOI가 있으면 `npm run citations:refresh`로 Crossref 인용수·조회일을 갱신한다. 조회에 실패하면 직전 값을 보존하고, 조회 기록이 없는 자료는 ‘인용수 미확인’으로 표시한다. 공개 사이트는 저장된 스냅샷을 보여 준다. [Crossref Cited-by](https://www.crossref.org/documentation/cited-by/retrieve-citations/)
5. 노트에서 자료를 사용하면 `sources`에 자료 ID와 참고한 위치를 적는다. 자료 목록의 연결 노트와 각 노트의 자료 태그가 자동으로 갱신된다.

| 형태 | `format` |
| --- | --- |
| 논문 | `conference-paper`, `journal-article`, `preprint` |
| 웹 문서 | `blog`, `news`, `web` |
| 코드 | `github`, `code` |
| 기타 | `book`, `video`, `report`, `dataset`, `other` |

## 변경 기록

[변경 기록](https://song1248.github.io/agent-research-atlas/archive/)은 배포에 포함된 Git 커밋을 기준으로 노트의 추가·수정·삭제를 보여 준다. 노트 상단의 **변경 기록**에서 해당 글만 볼 수 있고, 각 버전의 파일과 변경 비교는 GitHub에서 열린다. 자료 등록부와 인용수 스냅샷에도 같은 기록이 있다.

파일명은 노트의 고유 ID로 사용한다. 노트 제목을 바꾸더라도 동일한 파일명을 사용하면 하나의 이력에서 찾을 수 있다. 빌드가 얕은 복제본에서 실행되면 Git 원격 저장소에서 남은 커밋을 받아 기록을 만든다.

## 문헌과 관점별 연구

`kind: literature`는 문헌 노트다. 제목에 원문의 개념이나 결과를 쓰고, 저자의 문제 설정, 주장과 방법, 사례나 실험 결과, 결론의 범위를 설명한다. 한 문헌을 여러 주제로 나눌 때도 각 세부 글이 해당 문헌의 한 주제를 독립적으로 설명하게 한다.

`kind: research`는 관점별 연구 노트다. 검토할 문제를 제시하고, 참고한 문헌에서 나온 근거, 그 근거에서 도출한 제안이나 해석, 검증할 가설을 구분해 쓴다. 한 글에 여러 문헌의 위치를 기록할 수 있다. 기존 문헌 노트를 사용했다면 그 글의 근거 문장에 링크하고, `links.jsonl`에 관계와 참고한 이유를 기록한다. 그러면 연구 글의 근거 목록과 문헌 글의 역방향 연결이 함께 표시된다.

화면 서식은 `src/styles/global.css`에 있다.

홈의 문헌 순서와 학습 영역은 `content/reading-path.yaml`에서 관리한다.

## AI로 쉽게 쓰고 원문 대조하기

조사 기준일은 2026년 12월 11일이다. 전문 용어를 모르는 독자도 글의 핵심을 파악하고, 연구가 어디까지 보여 줬는지 답할 수 있는지를 기준으로 삼았다.

| 조사한 방법 | 노트에 적용한 방식 |
| --- | --- |
| **근거를 찾아 문장별로 확인** | PlainQAFact는 쉬운 말로 바꾼 문장과 이해를 돕기 위해 덧붙인 설명을 구분해 평가한다. 노트에서도 원문에서 옮긴 주장에는 자료 위치를 붙이고, 설명용 예시와 연구 제안은 글에서 드러낸다. [You와 Guo, 2026](https://arxiv.org/html/2503.08890v2) |
| **초고와 검증을 따로 진행** | Chain-of-Verification은 초고를 쓴 뒤 검증 질문에 독립적으로 답하는 방식을 실험했다. 노트에는 이를 응용해 초고의 표본, 비교 조건, 수치를 질문으로 바꾸고 논문의 표와 결과절에서 답을 확인한다. [Dhuliawala 등, 2024](https://aclanthology.org/2024.findings-acl.212/) |
| **결론의 범위 보존** | Peters와 Chin-Yee는 과학 요약에서 AI가 결과를 더 넓게 일반화하는 경향을 관찰했다. 숫자 가까이에 누구를 대상으로 무엇을 측정했는지 적는다. 이론 모형의 예측, 사례에서 관찰한 값, 실험에서 확인한 결과도 표현을 달리한다. [Peters와 Chin-Yee, 2025](https://doi.org/10.1098/rsos.241776) |
| **낯선 용어를 찾아 풀이한 뒤 원문 표현 검토** | Im과 Färber의 2026년 사전 공개 논문에서는 다른 분야 독자가 읽기 힘든 표현을 표시하고, 해당 분야 전문가가 용어와 주장의 강도를 검토했다. 노트에는 익숙한 사례로 먼저 설명한 뒤, 원문의 용어를 첫 등장 때 짧게 정의하는 방식을 사용한다. [Im과 Färber, 2026](https://arxiv.org/abs/2607.25630) |
| **매끄럽다는 평가와 실제 이해를 따로 보기** | Guidroz 등의 사전 공개 연구에서는 AI가 쉽게 바꾼 글을 읽은 집단이 원래 글을 읽은 집단보다 이해 문제를 더 잘 풀었다. Guo 등의 보건 문헌 연구에서는 사람이 쓴 쉬운 요약을 읽은 집단의 이해 문제 성적이 더 높았다. 비교 대상이 다른 두 결과를 참고해, 노트는 문장 난도와 함께 독자가 핵심·비교 조건·한계를 말할 수 있는지 확인한다. [Guidroz 등, 2025](https://arxiv.org/abs/2505.01980) · [Guo 등, 2026](https://doi.org/10.1016/j.jbi.2026.105038) |

새 글을 쓸 때는 독자가 가져갈 답을 처음에 적고, 문단마다 개념·사례·결과 중 중심을 하나 잡는다. 수치가 있는 문단을 점검할 때는 세 가지를 묻는다.

1. 연구진은 무엇을 비교했는가?
2. 수치의 분모와 측정 대상은 무엇인가?
3. 이 결과를 어느 과제와 조건까지 적용할 수 있는가?

예를 들어 인지적 강제 노트의 64%와 48%는 AI가 틀린 재료를 추천한 문항에서 그 재료를 그대로 고른 추정 비율이다. 전체 과제에서는 교체 대상과 대체 재료를 함께 고르므로, 두 결과를 각각 설명한다. 공개한 노트에는 원문 위치 대조와 편집 점검을 수행했다. 별도 독자 실험은 이후 평가에 사용할 수 있다. [인지적 강제 노트](https://song1248.github.io/agent-research-atlas/notes/cognitive-forcing-2021/#cite-1-table-2)

## 태그와 참고 위치

노트에는 연구 주제·분야·목적 태그를 지정한다. 태그의 ID와 바로 위 상위 태그를 `content/topics/topics.yaml`에 등록하면 태그 트리와 하위 태그 통합 목록이 만들어진다. 상위 태그가 여럿이면 각 경로에서 같은 태그 페이지를 연다. [Obsidian 태그 보기](https://obsidian.md/help/plugins/tags) · [W3C SKOS Primer](https://www.w3.org/TR/skos-primer/)

`brief`에서 핵심 요약표의 두 열과 내용을 적는다. `sources`에는 문서별로 참고 지점을 모두 기록한다. 각 위치는 `label`과 글에서 어떻게 사용했는지 설명하는 `usedFor`를 갖는다. PDF 뷰어의 페이지 번호는 `page`에 적고, 그림이나 절의 독립 주소가 있을 때는 `url`을 지정한다. 표지 때문에 인쇄본 쪽수와 PDF 페이지가 다르면 `label`에는 인쇄본 쪽수를, `page`에는 실제 PDF 페이지를 적는다.

## 세부 노트 묶기

세부 노트의 `tags.parent`에 상위 노트의 제목이나 파일명을 적는다. 예를 들어 `parent: [sensemaking-cost-1993]`은 해당 글 아래에 노트를 추가한다. 파일명을 쓰면 상위 노트의 제목을 바꿔도 연결된다. 상위가 여럿이면 제목 또는 파일명을 목록으로 넣는다. `order`는 같은 상위에 속한 글의 선택적 정렬값이다.

상위 노트와 홈에 세부 노트 목록이 자동으로 표시된다. 세부 노트도 각각 주제·분야·목적 태그, 요약표, 참고 위치를 가진다. 기존 `part_of` 문장 연결이 있으면 그 문장으로 이동하고, 새 묶음은 `links.jsonl`을 따로 수정할 필요 없이 동작한다. 홈의 관점별 글도 `order`로 순서를 정할 수 있다.

## 본문에 근거 달기

참고 위치에 `claims: [claim-definition]`을 넣으면 해당 문단을 눌러 근거를 열 수 있다. 문단에 마우스를 올리거나 키보드로 포커스하면 왼쪽에 문단 링크가 표시된다. 여러 위치가 같은 문단을 뒷받침하면 패널에서 위치를 고를 수 있다. 같은 문단을 다시 누르면 선택한 참고 위치로 돌아간다.

문헌 등록부에 `preview: true`를 넣은 PDF는 `page`에 지정한 쪽에서 열린다. `pdfTop`에는 그 페이지 위에서부터 해당 문단, 표, 그림이 시작하기 직전까지의 거리를 PDF 포인트로 적는다. 뷰어가 위치 이동을 지원하면 해당 영역부터 보인다. 짧은 원문 발췌는 `excerpt`에 적는다. 노트 끝에는 문헌별 참고 위치가 표시된다.

그림, 표, 식, 본문 구절에서 원문 하나를 바로 열려면 참고 위치에 `anchor: figure-4`처럼 노트 안에서 고유한 이름을 넣고 `[그림 4](#source-figure-4)`로 연결한다. 페이지 대부분을 차지하는 그림에는 `page`와 `fitPage: true`를 써서 한 페이지로 표시할 수 있다. 본문과 참고 목록의 위치 링크는 같은 원문 패널을 연다.

사용이 허용된 그림은 참고 위치의 `image`에 `url`, `alt`, `credit`을 넣어 표시한다. 예시는 [시각화 설계의 네 층위](https://song1248.github.io/agent-research-atlas/notes/visualization-design-2014/#claim-main)의 Munzner 그림 4.2다.

## 읽기 도구

본문에서 텍스트를 선택하면 **중요 표시**와 **내 댓글** 메뉴가 열린다. **읽기 도구**에는 목차와 해당 글에 저장한 주석이 표시된다. 개인 주석은 현재 브라우저에 저장된다. **공개 댓글**은 새 탭의 같은 글에서 Hypothesis를 열며 게시에는 Hypothesis 계정이 필요하다.

문장을 다시 찾는 방식은 W3C의 Text Quote Selector와 저장 위치를 참고했다. 선택 메뉴와 사이드 주석의 흐름은 Hypothesis와 Recogito의 텍스트 주석 방식을 참고했다. [W3C Web Annotation Data Model](https://www.w3.org/TR/annotation-model/) · [Hypothesis 주석 안내](https://web.hypothes.is/help/annotation-basics-in-the-hypothesis-web-app/) · [Recogito Text Annotator](https://github.com/recogito/text-annotator-js)
