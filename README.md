# Agent Research Atlas

[연구 노트](https://song1248.github.io/agent-research-atlas/)

## 작성

Node.js 24에서 `npm ci`를 실행한다. `npm run dev`로 미리 보고, `npm run check`와 `npm run build`로 검증한다. `main`에 푸시하면 GitHub Pages에 자동 배포된다.

`templates/note.md`를 `content/notes/`에 복사해 작성한다. 파일명은 URL에 쓰인다. 노트 하나에서 질문 하나를 다룬다. A4 두 페이지 안팎에서 개념, 사례, 근거를 연결하고, 적용 범위가 중요한 경우 함께 설명한다. 문헌과 태그는 각각 `content/references/library.yaml`, `content/topics/topics.yaml`에서 관리한다.

연결할 문장의 문단 끝에는 `[¶](#claim-stable-id)` 형식으로 ID를 붙인다. `content/relations/links.jsonl`에 양쪽 문장의 노트 ID, 앵커, 인용문, 검토일을 기록한다. 하위 노트에서 묶음 노트로 향하는 관계는 `part_of`다. 빌드는 링크와 인용문이 실제 게시물과 일치하는지 확인한다.

화면 서식은 `src/styles/global.css`에 있다.

홈의 문헌 순서와 학습 영역은 `content/reading-path.yaml`에서 관리한다.
