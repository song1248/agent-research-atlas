# Agent Research Atlas

에이전트가 만든 결과를 사람이 이해하고 검증하며 다음 작업을 정할 수 있도록 돕는 정보 표현과 메모리를 연구한다. 짧은 한국어 노트를 태그 트리와 문장 단위 링크로 연결한다.

[블로그](https://song1248.github.io/agent-research-atlas/)

## 구축과 운영 계획

| 단계 | 산출물 |
| --- | --- |
| 1. 구축 | Astro 정적 사이트, 글과 별도로 편집하는 태그·관계·문헌, GitHub Pages 배포 |
| 2. 첫 시리즈 | 작업 기억에서 정보의 가치까지 10개 주제, 에이전트 결과 연구를 연결하는 통합 노트 |
| 3. 반복 운영 | 매주 새 노트와 연결을 추가하고, 문장이 바뀌었을 때 원저와 링크 근거를 함께 검토 |
| 4. 연구 실험 | 결과 개요, 비교, 근거 탐색, 작업 방향 설정을 같은 자료로 비교하고 관찰·해석을 노트에 기록 |

전체 학습 경로는 12개 모듈과 84개 주제다. 발행된 노트와 예정 주제가 학습 경로에서 구별된다. 초기 연구는 결과의 이해, 표현과 검증, 다음 방향 설정을 중심으로 시작한다. 메모리의 출처·결정·미해결 질문이 사용자의 작업 재개를 돕는지도 별도 주제로 탐구한다.

## 로컬 미리 보기

Node.js 24와 npm을 사용한다.

```sh
npm ci
npm run dev
```

`npm run check`는 타입을 검사한다. `npm run build`는 정적 페이지를 만들고 내부 링크와 문장 인용을 검사한 뒤 Pagefind 색인을 만든다. 본문 검색은 `npm run build` 후 `npm run preview`에서 확인할 수 있다. 개발 서버에서는 제목·요약·키워드 검색을 사용할 수 있다.

## 노트 발행

1. `templates/note.md`를 `content/notes/`로 복사한다. 영문 소문자와 하이픈으로 된 파일명이 노트의 영구 ID다. 제목과 태그를 바꿀 때에도 파일명은 유지한다.
2. 한 가지 주장에 집중해 핵심 문장, 원리 또는 사례, 검증할 질문을 작성한다. 원저에서 확인한 내용, 설계 해석, 검증 전 가설을 문장 안에서 구분한다.
3. 필요한 태그를 `content/topics/topics.yaml`에 추가한다. 각 태그는 분야, 개념, 목적 중 하나에 속하며 같은 관점의 상위 태그를 여러 개 가질 수 있다. 순환 관계와 존재하지 않는 태그는 빌드가 잡아낸다.
4. `content/references/library.yaml`에 원저의 식별자와 URL을 등록하고, 글의 `sources`에서 참조한다. `content/paths/curriculum.yaml`의 주제에 `note: 노트-id`를 추가하면 읽기 링크가 생긴다.
5. `npm run check`와 `npm run build`를 실행하고 커밋한다. `main`에 푸시하면 GitHub Actions가 검증 후 사이트를 다시 배포한다.

공개 저장소를 사용하는 GitHub Free와 기본 `github.io` 주소로 운영한다. 비공개 초안은 Git에서 제외하는 `drafts/`에서 작업한다.

## 문장과 근거 연결

Markdown과 MDX에서 연결할 한 문장만 독립된 문단에 두고, 마지막에 고정 ID를 붙인다.

```md
현재 과제에서 사용 중인 정보를 잠시 유지한다. [¶](#claim-definition)
```

`content/relations/links.jsonl`의 한 줄은 한 연결이다. `source`는 읽던 문장, `target`은 그곳에서 열어 볼 문장이다. 양쪽 모두 `post`, `anchor`, 원문 `quote`, 해당 문장을 검토한 날짜 `revision`을 가진다. `reason`은 독자가 연결을 따라가야 할 이유다.

| 값 | 읽던 문장에서 연결 대상으로 이동하는 이유 |
| --- | --- |
| `explains` | 이 문장의 상세 설명을 본다 |
| `requires` | 필요한 선행 지식을 본다 |
| `extends` | 확장된 질문이나 이론을 본다 |
| `applies` | 적용 사례를 본다 |
| `supports` | 이 문장을 뒷받침하는 근거를 본다 |
| `contradicts` | 이 문장과 상충하는 근거를 본다 |
| `compares` | 대안을 비교한다 |
| `part_of` | 이 문장이 속한 상위 글을 본다 |

연결의 반대편에는 역참조가 자동으로 표시된다. 문장 하나에 여러 연결을 붙일 수 있다. 기존 문장의 표현이 바뀌면 빌드가 인용 불일치를 알려준다. 연결의 의미를 검토한 다음 인용과 날짜를 갱신한다. 다른 주장으로 교체할 때에는 새 ID를 부여하고 연결을 검토한다.

## 그림, 수식, 인터랙션

Markdown에 설명과 대체 텍스트를 붙인 그림이나 표를 넣을 수 있다. 수식은 KaTeX를 사용한다. 조작할 수 있는 그림은 MDX로 작성한다. `external-cognition.mdx`에서 React Island로 만든 비교표·문장 전환 예제를 확인할 수 있다. 실제 데이터가 들어간 경우 자료와 측정 조건을 명시하고, 가상 예시는 사례로 표시한다.

레이아웃, 문장 연결 데이터, 탐색 화면은 프로젝트에서 직접 관리한다. UI 탭은 shadcn/ui의 Radix 구현 방식을 가져와 프로젝트에 맞춰 작성했다. React는 본문 인터랙션에 사용하고, Pagefind는 정적 파일을 색인한다. Pagefind의 한국어 어간 처리 미지원 범위를 보완하기 위해 노트 제목, 요약, 키워드를 대상으로 띄어쓰기를 무시하는 검색을 함께 제공한다.

[Astro의 GitHub Pages 설정](https://docs.astro.build/en/guides/deploy/github/) · [Pagefind의 언어 지원](https://pagefind.app/docs/multilingual/) · [shadcn/ui Tabs](https://ui.shadcn.com/docs/components/radix/tabs)
