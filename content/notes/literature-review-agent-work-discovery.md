---
title: "문헌 노트에서 발견한 차이를 검증하려면 비교를 읽은 자리에서 다음 연구로 이동할 수 있어야 한다"
summary: "문헌 노트 22편을 화면과 대조해 다음 개선안을 고르고, 도입한 블로그 결정 저장과 후속 에이전트 감독 연구의 출발점을 기록했다."
kind: improvement
type: synthesis
status: developing
created: 2026-12-13
updated: 2026-12-13
tags:
  subject: [research-practice]
  concept: [design-validation, source-verification]
  purpose: [verify, explore, steer]
brief:
  columns: [검토한 일, 결과]
  rows:
    - ["문헌 검토", "현행 19편과 통합 전 3편을 확인했다."]
    - ["제안한 변경", "AI 답변의 차이를 읽은 자리에서 각 답변의 근거를 확인하는 방법으로 연결한다."]
    - ["적용한 변경", "비교안을 읽고 같은 페이지에서 선택을 저장할 수 있다."]
    - ["후속 연구", "행동 발견, 근거 검증, 중간 결과 수정에 필요한 화면을 차례로 검토한다."]
comparisons:
  - id: decision-on-site
    title: 같은 재조사 선택을 운영자가 저장하는 두 화면
    width: 1460
    height: 1030
    before:
      image: comparisons/decision-on-site-before.png
      revision: a1a052d8fcb0878cc183d1bc7e3fedc88385211e
      alt: 재조사를 고르면 GitHub에서 편집할 결정 파일을 준비하는 화면이 열린다.
      marks:
        - label: GitHub 파일을 준비하는 버튼
          box: [2.6, 41.67, 15.26, 7.08]
        - label: 저장하려면 열어야 하는 GitHub 화면
          box: [2.6, 59.83, 24.41, 3.88]
    after:
      image: comparisons/decision-on-site-after.png
      revision: 3a39836cf1340e233a7de3bbd012395aa5a472bd
      alt: 같은 안건 화면에서 운영자 토큰을 입력하고 결정 저장을 누를 수 있다.
      marks:
        - label: 저장소 운영자 인증
          box: [2.6, 58.14, 94.79, 7.08]
        - label: 같은 안건 화면의 저장 버튼
          box: [2.6, 73.78, 10.9, 7.08]
examples:
  claim-discovery-review:
    kind: 설계 예시
    title: 같은 보증 답변을 본 독자가 다음에 살필 내용을 찾는다
    situation: 같은 제품의 보증이 1년인지 2년인지 AI의 두 답변에서 달라졌다. 다음에 무엇을 확인할지 찾는 단계다.
    conditions: [연결된 글이 하단에 있는 현재 화면, 관련 연구 링크를 보증 비교 바로 아래에 둔 시안]
    fields:
      - [비교에서 보이는 값, 답변 A 1년 · 답변 B 2년, 답변 A 1년 · 답변 B 2년]
      - [독자가 이동할 곳, 글 하단에서 답변의 차이와 원문을 연결한 연구를 고른다., 사례 바로 아래의 ‘답변의 차이를 각 원문 근거와 대조하는 방법’을 연다.]
    refs: [gero-compare, foraging-model]
  claim-site-decision:
    comparison: decision-on-site
    refs: [decision-version, workflow-dispatch]
sources:
  - id: research-atlas-repository
    locations:
      - label: 블로그에서 안건 결정을 저장할 수 있게 한 변경
        anchor: decision-version
        claims: [claim-site-decision]
        usedFor: 공개 화면과 결정 기록을 저장하는 워크플로 확인
        url: https://github.com/song1248/agent-research-atlas/commit/3a39836cf1340e233a7de3bbd012395aa5a472bd
  - id: github-workflow-dispatch
    locations:
      - label: Create a workflow dispatch event
        anchor: workflow-dispatch
        claims: [claim-site-decision]
        usedFor: 토큰 권한과 작업 접수 후 실행 ID를 표시하는 방법
        url: https://docs.github.com/en/rest/actions/workflows?apiVersion=2026-03-10#create-a-workflow-dispatch-event
  - id: pirolli-card-1995
    locations:
      - label: Example 1 · Patch Analysis
        anchor: foraging-model
        claims: [claim-discovery-review]
        usedFor: 다른 자료를 열고 이동하는 수고를 살피는 이유
        url: https://chi1995.acm.org/proceedings/papers/ppp_bdy.htm#:~:text=EXAMPLE%201%3A%20PATCH%20ANALYSIS
  - id: pirolli-card-2005
    locations:
      - label: 그림 2 · 증거와 가설을 오가는 분석
        anchor: analyst-loop
        usedFor: 어떤 단서가 다음 검색 질문을 만드는지 살피는 기초
        page: 3
        pdfTop: 51
  - id: gero-2024
    locations:
      - label: §4.3.2–4.3.3 · 응답별 특징 단어와 문장 정렬
        anchor: gero-compare
        claims: [claim-discovery-review]
        usedFor: 답변을 비교하는 방법과 근거를 확인하는 후속 과업
        page: 6
        pdfTop: 101
  - id: epperson-agdebugger-2025
    locations:
      - label: 참가자 연구 · 로그 읽기와 메시지를 고쳐 재실행하기
        anchor: debugger-study
        usedFor: 다중 에이전트 작업을 읽고 수정하는 실험 과제
        page: 9
  - id: dhanorkar-oversight-2026
    locations:
      - label: §4.1 · 개발자가 에이전트의 작업을 감독한 네 가지 시점
        anchor: oversight-practices
        usedFor: 사전 통제, 공동 계획, 실시간 점검, 사후 검토의 상황 구분
        url: https://arxiv.org/html/2606.05391v1#S4.SS1
---

## 먼저 비교 과제와 근거를 읽는 비용을 기준으로 22편을 검토했다 {#review-order}

홈에 게시된 학습 순서를 따랐다. 같은 문헌의 세부 노트는 종합 노트 바로 뒤에서 살피고, 통합 전 세 편은 현재 노트에 핵심 주장과 원문 위치가 이어지는지도 확인했다.

| 검토한 노트 | 사이트에서 확인한 점과 적용 판단 |
| --- | --- |
| [의미 형성 종합](../sensemaking-cost-1993/#claim-representation-loop) | 기록을 비교하는 목적에 따라 항목이 달라진다. 근거 그림의 쪽수를 미리 보여 줄지는 기존 안건에서 비교한다. |
| [프린터 기록 양식](../sensemaking-representation/#claim-schema-and-encodon) | 빈 양식과 실제 부품 데이터가 나란히 있다. 논문 그림을 여는 위치도 해당 사례 아래에 있다. |
| [프린터 교육 사례](../sensemaking-printer-case/#claim-extraction-cost) | 준비 비용과 그 밖의 작업이 같은 기간을 기준으로 보인다. 부품 속성 수와 교육 순서의 추정은 각 소제목에서 찾는다. |
| [마감과 반복 과제](../sensemaking-deadline/#claim-deadline) | 두 비용 모형을 과업별로 찾을 수 있다. 두 모형을 같은 지표로 표시하면 비교 조건이 흐려진다. |
| 통합 전 [검색](../sensemaking-retrieval/), [학습 루프](../sensemaking-learning-loop/), [반복 과제](../sensemaking-recurring-tasks/) | 통합 노트의 해당 주장으로 이동하는 링크가 있다. 편집 시에는 새 설명을 연결된 현행 노트에 모은다. |
| [정보 탐색](../information-foraging-1995/#claim-main) | 다른 자료로 가는 데 비용이 든다. 연구 링크를 필요한 문장 근처에서 찾는 과제를 먼저 비교할 근거로 삼았다. |
| [외부 인지](../external-cognition-1996/#claim-main) | 같은 문제를 문장과 도식으로 보면 독자가 해야 할 일이 달라진다. 기하 문제에서 두 표현을 나란히 볼 수 있다. |
| [혼합 주도권](../mixed-initiative-1999/#claim-main) | 결과가 달라지는 행동은 사람이 선택해야 한다. 블로그에서 제안과 실제 결정을 기록할 위치를 분명히 했다. |
| [분석가의 의미 형성](../analyst-sensemaking-2005/#claim-main) | 증거를 읽다가 다음 질문이 바뀔 수 있다. 관련 연구를 바로 찾을 수 있는지 후속 검증 과업에 넣었다. |
| [시각화 과업](../visualization-tasks-2013/#claim-main) | 목표와 화면 조작은 따로 본다. 링크 클릭 수와 올바른 연구 문장에 도달한 수를 구별한다. |
| [시각화 설계](../visualization-design-2014/#claim-main) | 링크를 열 수 있는지와 독자가 검증 방법을 찾는지는 별개의 평가다. 안건에서 두 가지를 각각 본다. |
| [인간–AI 지침](../human-ai-guidelines-2019/#claim-main), [지침 평가](../human-ai-guideline-evaluation-2019/#claim-evaluating-guidelines) | 결정의 영향 범위와 처리 결과가 보여야 한다. 양식에 접수와 배포의 상태를 따로 표시했다. |
| [AI 의존 실험](../cognitive-forcing-2021/#claim-main), [집단별 결과](../cognitive-forcing-by-group-2021/#claim-group-results) | 점검 절차의 수고와 잘못된 제안을 고른 비율은 따로 본다. 블로그에서 일괄 확인 단계를 추가할 근거로 사용하지 않았다. |
| [Selenite](../selenite-2024/#claim-main), [Selenite 평가](../selenite-evaluation-2024/#claim-two-evaluations) | 찾아야 할 단서에서 관련 문단으로 갈 수 있다. 후속 연구 링크도 문단에서 바로 도달하는 방식으로 시험한다. |
| [대량 LLM 결과 비교](../llm-outputs-at-scale-2024/#claim-main) | 보증 기간 두 값은 즉시 대조할 수 있다. 다음 검증 방법은 하단 목록에서 찾게 되어 있어 우선 비교 대상으로 삼았다. |
| [분석 단계 분해](../interactive-task-decomposition-2024/#claim-main), [분석 재생성](../data-analysis-edit-regeneration-2024/#claim-regeneration) | 계획과 최신 결과의 변경이 어긋날 수 있다. 안건 결정은 회차와 비교안의 식별값에 묶고, 승인 후 현재 안에 반영된 결과를 기록한다. |

## 보증 기간의 불일치를 발견한 자리에서 후속 검증 방법을 찾는지 비교한다 {#discovery-review}

두 AI 답변이 같은 제품에 대해 1년과 2년을 제시한 사례가 있다. 비교 바로 아래에서 논문의 방법을 설명하는 절은 열 수 있다. 이 차이를 각 답변이 인용한 근거와 대조하는 방법은 현재 글 하단의 연결 목록에 있는 관점별 연구에서 읽을 수 있다. [답변 비교의 원문 위치](#source-gero-compare) · [정보 탐색 모형](#source-foraging-model)

보증 기간 비교 바로 아래에 관점별 연구 한 문장을 연결하고, 독자가 검증 방법과 원문을 각각 정확히 찾는지 확인하는 안을 제안했다. [¶](#claim-discovery-review)

비교 시안과 검증 과업은 안건에 있다. 새 링크를 타고 근거 확인 방법을 찾았는지와, 논문의 기존 절을 찾는 데 방해가 생겼는지를 따로 기록할 수 있다. [안건의 현재 화면과 시안](../../improvements/research-link-at-claim/#example-1)

## 비교를 읽은 페이지에서 선택을 제출하고 저장·배포 진행을 확인한다 {#review-decision}

‘그림 5’ 쪽수 안건을 열었을 때 기존 방식에서는 선택을 한 뒤 결정 파일을 준비하고 GitHub 편집 화면을 열어야 했다. 사용자가 요청한 방식에서는 같은 안건 화면에서 선택과 의견을 제출한다. GitHub Actions가 결정 회차와 비교안 식별값을 검증해 저장하고, 사이트에서 처리 상태를 표시한다. [¶](#claim-site-decision)

[전후 화면](#comparison-decision-on-site)

한 번 발급한 세분화 토큰을 제출할 때 입력한다. 권한 범위는 이 블로그 저장소의 Actions 쓰기다. 안건을 여는 주소나 커밋에 토큰이 들어가지 않는다. 접수 상태는 작업이 요청되었다는 뜻이고, 완료 상태는 배포까지 성공했다는 뜻이다. [GitHub API 문서](#source-workflow-dispatch)

## 사이트 안건을 검증한 뒤에는 사람이 에이전트의 잘못된 작업을 발견하고 바로잡는 과제로 이어 간다 {#next-research}

다음 연구는 어떤 에이전트가 무엇을 바꿨는지 찾는 과제에서 시작한다. 찾기, 검증, 변경 후 재개에 관한 각각의 질문을 먼저 정한 뒤 자료를 검토한다.

| 우선순위 | 자료와 다음 질문 |
| --- | --- |
| 1. 탐색과 판단의 기초 | [정보 채집 모형](#source-foraging-model), [분석가의 의미 형성 과정](#source-analyst-loop). 쌓인 작업에서 담당자가 먼저 봐야 할 변화는 무엇이고, 어디에서 근거와 다음 질문을 찾는가? |
| 2. 실제 화면에서 수행하는 과제 | [대량 LLM 결과 검토](#source-gero-compare)와 [관점별 연구](../agent-output-review/#claim-output-evidence). 긴 결과에서 차이를 발견하는 과제와 그 차이를 검증하는 과제를 어떻게 나눠 재는가? |
| 3. 다중 에이전트를 직접 조작한 연구 | [Epperson 등, CHI 2025](#source-debugger-study). 연구진은 14명이 참여한 연구에서 메시지를 읽고 이전 지점으로 돌아가 수정하는 도구를 살폈다. 처음 문제가 생긴 작업을 찾는 일과 한 번의 개입으로 결과를 바꾸는 일을 서로 다른 과제로 다룬다. |
| 4. 최근 현장 문제를 찾는 자료 | [Dhanorkar 등, 2026 프리프린트 §4](#source-oversight-practices). 숙련 개발자 17명의 인터뷰에서 사전 통제, 계획 협업, 실시간 점검, 사후 검토가 보고됐다. 무엇을 놓치는지 찾는 질문에 먼저 쓰고, 화면에 따른 성과는 별도 비교로 잰다. |

연구 메모리에는 사람의 결정을 당시 결과물과 확인한 원문에 연결하고, 다시 실행한 작업은 어떤 이전 실행에서 이어졌는지 표시하는 방식을 검토한다. 첫 평가에서는 ‘누가 바꿨나’, ‘어디서 근거를 확인하나’, ‘지시를 바꿔 이어가려면 어디에서 다시 시작하나’를 각각 질문한다. [판단과 근거를 잇는 기존 연구 노트](../agent-memory-provenance/#claim-memory-provenance)
