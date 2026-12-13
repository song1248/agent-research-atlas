---
title: "에이전트 결과를 잘 보여주는 방법은 독자가 결론을 이해하고 근거를 확인해 다음 행동을 고를 수 있는지 검증한다"
summary: "독자가 막힌 작업에서 출발해 문헌의 기준을 고르고, 블로그의 두 버전을 비교한 뒤 재사용할 교훈과 근거를 기록하는 운영 방법이다."
kind: improvement
type: method
status: developing
created: 2026-12-13
updated: 2026-12-13
order: 1
tags:
  subject: [research-practice]
  concept: [editorial-method, design-validation, source-verification, agent-memory]
  purpose: [understand, verify, steer]
brief:
  columns: [독자 과업, 확인할 것]
  rows:
    - ["이해하기", "제목과 핵심 내용을 읽고 결론, 비교 대상, 적용 조건을 설명할 수 있는가?"]
    - ["검증하기", "주장 옆에서 원문 위치를 찾아 직접 지지하는 내용과 남은 불확실성을 구분할 수 있는가?"]
    - ["방향 정하기", "채택할 결과, 더 볼 근거, 바꿀 조건 중 무엇을 선택할지 이유를 댈 수 있는가?"]
    - ["다시 읽기", "어떤 원문과 어떤 버전을 보고 그 판단을 내렸는지 뒤에 찾아갈 수 있는가?"]
comparisons:
  - id: decision-round
    title: 독자 과업을 정리한 운영 노트와 운영자가 선택할 수 있는 첫 비교 제안
    width: 1512
    height: 1040
    before:
      image: comparisons/decision-before.png
      revision: 80f0eb938405162f7c655ad349f45792782de815
      alt: 운영 노트에 전후 비교 과업과 결정 이유를 적는 방법이 글로 제시되어 있다.
      marks:
        - label: 독자 과업을 검증하는 방법
          box: [4.1, 3.6, 78, 5.9]
        - label: 결과와 결정 이유를 남기라는 지침
          box: [7.2, 68.8, 88.7, 17.2]
    after:
      image: comparisons/decision-after.png
      revision: ff9d3876a74950c9c1112c5a194132d35e541a08
      alt: 첫 회차에 그림 링크의 두 가지 문구, 각 선택의 이점과 비용, 추천안과 검증 과업이 함께 보인다.
      marks:
        - label: 두 링크 문구의 기대 이점과 비용
          box: [4.1, 9.3, 91.8, 41.8]
        - label: 운영자가 검토할 추천안
          box: [4.1, 52.7, 76, 6.2]
  - id: literature-intake
    title: 같은 자료의 검색 결과에서 운영상의 인용과 문헌 노트 작성 여부를 확인하는 방법
    width: 1512
    height: 928
    before:
      image: comparisons/literature-filter-before.png
      revision: 80f0eb938405162f7c655ad349f45792782de815
      alt: GOV.UK 사용성 검사 지침을 찾으면 연결 노트 한 편과 자료 형태, 게시 위치가 보인다.
      marks:
        - label: 인용수 다음에 정렬이 있던 필터
          box: [59.7, 20.9, 13, 15.4]
        - label: 운영 노트의 인용도 포함하는 연결 수
          box: [4.1, 76.4, 15.5, 6.2]
    after:
      image: comparisons/literature-filter-after.png
      revision: ff9d3876a74950c9c1112c5a194132d35e541a08
      alt: 문헌 노트 없음 필터를 선택하면 해당 지침에 문헌 노트는 없고 이 자료를 함께 참고한 노트가 한 편임을 볼 수 있다.
      marks:
        - label: 문헌 노트가 없는 자료만 선택하는 필터
          box: [59.7, 20.9, 15.3, 15.4]
        - label: 이 자료를 주된 대상으로 삼은 문헌 노트의 작성 여부
          box: [4.1, 80.9, 9.7, 5.3]
  - id: proposal-example
    title: 같은 안건에서 운영자가 결정을 내리기 전에 보는 화면
    width: 1488
    height: 736
    before:
      image: comparisons/case-example-before.png
      revision: 11d82b3645fb2ea07eb9c40cc0e453e5db990f7b
      alt: 비교표에서 두 문구와 예상 이점, 비용을 글로 설명한다.
      marks:
        - label: 기존 안건에서 문구를 설명하던 표
          box: [3.49, 12.61, 93.01, 59]
    after:
      image: comparisons/case-example-after.png
      revision: 9b2b7793115e2874b2c6a66aafa7f1b88c4a7742
      alt: 같은 비교표 앞에 기존 문단과 쪽수를 넣은 시안이 나란히 보인다.
      marks:
        - label: 변경 전 실제 문단
          box: [3.49, 12.61, 45.7, 40.6]
        - label: 선택하면 적용할 문구를 보여 주는 시안
          box: [50.81, 12.61, 45.7, 40.6]
  - id: decision-short
    title: 안건에서 결정을 기록하는 데 필요한 입력
    width: 1488
    height: 890
    before:
      image: comparisons/decision-short-before.png
      revision: c2489546e561b3cb2ee6f9e2b7a683ee721eecbd
      alt: 이유 또는 질문과 결정자 이름을 모두 입력하는 칸이 있다.
      marks:
        - label: 기존 이유 입력란
          box: [3.4, 25.7, 93.3, 21.9]
        - label: 결정자 이름 입력란
          box: [3.4, 48.7, 93.3, 15.5]
    after:
      image: comparisons/decision-short-after.png
      revision: ce8352f1511ef431bd5fd9893deb43e307fd4ed6
      alt: 의견이나 질문이 선택 사항이고 그 아래에서 결정 파일을 준비할 수 있다.
      marks:
        - label: 선택 사항인 의견 입력란
          box: [3.4, 25.7, 93.3, 21.9]
        - label: 결정 파일 준비
          box: [3.4, 48.7, 15.2, 8.6]
  - id: note-dates
    title: 같은 노트의 제목 아래에서 확인할 수 있는 날짜
    width: 1488
    height: 520
    before:
      image: comparisons/note-dates-before.png
      revision: c2489546e561b3cb2ee6f9e2b7a683ee721eecbd
      alt: 제목 아래에 읽기 도구와 노트 정보가 보인다.
      marks:
        - label: 제목 바로 아래의 읽기 도구
          box: [3.4, 58.3, 93.3, 11.5]
    after:
      image: comparisons/note-dates-after.png
      revision: ce8352f1511ef431bd5fd9893deb43e307fd4ed6
      alt: 제목과 읽기 도구 사이에 최초 작성일과 마지막 수정일이 함께 보인다.
      marks:
        - label: 최초 작성일과 마지막 수정일
          box: [3.4, 56.1, 93.3, 10.5]
  - id: claim-example
    title: AI 분석 결과를 다시 생성한 사례에서 직접 확인할 수 있는 근거
    width: 1488
    height: 790
    before:
      image: comparisons/claim-example-before.png
      revision: c2489546e561b3cb2ee6f9e2b7a683ee721eecbd
      alt: 수정이 덮일 수 있다는 주장 다음에 참가자 관찰을 정리한 문단이 이어진다.
      marks:
        - label: 수정이 덮일 수 있다는 주장
          box: [3.4, 3.2, 93.3, 15.4]
        - label: 다음 문단의 참가자 관찰
          box: [3.4, 20.8, 93.3, 22.6]
    after:
      image: comparisons/claim-example-after.png
      revision: ce8352f1511ef431bd5fd9893deb43e307fd4ed6
      alt: 주장 바로 아래에 참가자 P8의 수정 전후와 해당 내용을 확인할 원문의 두 절이 보인다.
      marks:
        - label: P8의 수정 전후 비교
          box: [3.4, 21.1, 93.3, 35]
        - label: 관찰과 버전 관리의 원문 위치
          box: [3.4, 56.3, 93.3, 6.9]
  - id: case-panels
    title: 같은 프린터 노트에서 기록 틀과 실제 기록을 비교하는 두 화면
    width: 1424
    height: 944
    before:
      image: comparisons/case-panels-before.png
      revision: 14f757828a2084382edbb72857cdfba33a75dd0d
      alt: 두 행에서 스키마와 엔코돈의 뜻을 문장으로 설명한다.
      marks:
        - label: 기록 틀의 정의
          box: [1.4, 24.6, 97.2, 8.5]
        - label: 개별 기록의 정의
          box: [1.4, 32.2, 97.2, 8.6]
    after:
      image: comparisons/case-panels-after.png
      revision: 6a1e8295de03f511b844eebea7e47f275b0cee40
      alt: 빈 양식 오른쪽에서 현상기 하우징의 이름, 부품 번호, 고장 유형을 같은 높이에서 읽을 수 있다.
      marks:
        - label: 값을 쓰기 전의 공통 항목
          box: [1.4, 37.4, 48.1, 47.7]
        - label: 그림 1의 값이 들어간 부품 기록
          box: [50.4, 37.4, 48.1, 47.7]
examples:
  claim-reader-action:
    kind: "설계 예시"
    title: "두 에이전트가 같은 읽기 도구를 두고 다르게 답했다"
    situation: "가상 평가표에는 읽기 시간과 오답 수가 함께 있다. 연구자는 두 답변을 보고 분석을 어떤 조건으로 다시 요청할지 정하려 한다."
    conditions: ["결론만 나열한 화면", "결론에 지표를 붙인 화면"]
    fields:
      - ["답변 1", "새 도구가 더 좋다.", "읽기 시간 · 기존 12분 → 새 도구 8분"]
      - ["답변 2", "새 도구가 더 나쁘다.", "오답 수 · 기존 1개 → 새 도구 3개"]
      - ["다음 분석 요청", "어느 점에서 의견이 갈렸는지 다시 묻는다.", "“정확도가 유지된 과제만 골라 시간을 다시 비교해 줘.”"]
    refs: ["task-model", "ava-interface"]
  claim-reader-evidence:
    kind: "설명용 예시"
    title: "“분류 시간이 절반으로 줄었다”는 한 문장의 인용을 검사한다"
    situation: "두 초안의 문장은 같다. 가상의 원문 표 2에는 정답 수만 실려 있다."
    conditions: ["초안 A · 인용 누락", "초안 B · 맞지 않는 인용"]
    fields:
      - ["초안의 문장", "분류 시간이 절반으로 줄었다.", "분류 시간이 절반으로 줄었다. [표 2]"]
      - ["확인할 수 있는 원문", null, "표 2 · 정답 수 7개 → 9개"]
      - ["편집할 곳", "시간을 측정한 원문 위치를 찾아 인용한다.", "표 2는 시간의 근거가 될 수 없다. 시간 자료를 찾거나 주장을 고친다."]
    refs: ["citation-coverage", "citation-support"]
  claim-review-decision:
    comparison: "decision-round"
    refs: ["workflow-version"]
  claim-proposal-example:
    comparison: "proposal-example"
    refs: ["proposal-example-version"]
  claim-optional-decision:
    comparison: decision-short
    refs: [decision-reading-version]
  claim-note-dates:
    comparison: note-dates
    refs: [decision-reading-version]
  claim-comparison-evidence:
    comparison: claim-example
    refs: [decision-reading-version]
  claim-case-panels:
    comparison: case-panels
    refs: [case-panel-version]
sources:
  - id: research-atlas-repository
    locations:
      - label: 주장 바로 아래 두 조건의 기록을 함께 보여 준 버전
        anchor: case-panel-version
        claims: [claim-case-panels]
        usedFor: 두 사례의 항목과 원문 위치를 같은 자리에서 비교하는 화면 확인
        url: https://github.com/song1248/agent-research-atlas/commit/6a1e8295de03f511b844eebea7e47f275b0cee40
      - label: 결정 양식, 노트 날짜, 주장별 근거 예시를 적용한 버전
        anchor: decision-reading-version
        claims: [claim-optional-decision, claim-note-dates, claim-comparison-evidence]
        usedFor: 결정 양식의 필수 입력과 노트의 날짜·예시가 어떻게 바뀌었는지 확인
        url: https://github.com/song1248/agent-research-atlas/commit/ce8352f1511ef431bd5fd9893deb43e307fd4ed6
      - label: 개선 안건에 실제 화면과 제안 시안을 추가한 버전
        anchor: proposal-example-version
        usedFor: 승인 전에 운영자가 같은 문단의 두 표시 방식을 보고 고르는 예
        claims: [claim-proposal-example]
        url: https://github.com/song1248/agent-research-atlas/commit/9b2b7793115e2874b2c6a66aafa7f1b88c4a7742
      - label: 블로그 개선 안건과 문헌 조사 경로를 추가한 버전
        anchor: workflow-version
        claims: [claim-review-decision]
        usedFor: 안건별 비교표와 사람의 결정, 문헌 정리 상태를 도입한 변경 확인
        url: https://github.com/song1248/agent-research-atlas/commit/ff9d3876a74950c9c1112c5a194132d35e541a08
  - id: brehmer-munzner-2013
    locations:
      - label: "§3 · 목적, 조작, 입출력"
        anchor: task-model
        usedFor: "독자가 화면에서 달성할 목표를 조작 방식과 나눠 정하는 기준"
        page: 3
  - id: liu-zhang-liang-2023
    locations:
      - label: "§2.3 · Measuring Citation Recall, Figure 2"
        anchor: citation-coverage
        claims: [claim-reader-evidence]
        usedFor: "근거가 필요한 주장 가운데 인용이 충분한 주장의 비율"
        page: 3
      - label: "§2.4 · Measuring Citation Precision"
        anchor: citation-support
        claims: [claim-reader-evidence]
        usedFor: "인용이 실제로 연결된 주장을 지지하는지 따로 확인하는 기준"
        page: 4
  - id: karnatak-ava-2026
    locations:
      - label: "§3.2.3 · 문장과 근거 구절을 대조하는 과정"
        anchor: ava-verification
        usedFor: "문장별 근거의 범위를 확인하고 자료가 부족한 답변을 보류하는 방법"
        url: https://arxiv.org/html/2604.17843v1#S3.SS2.SSS3
      - label: "§3.2.4 · 원어 인용, 원문 위치, 사용자 저장"
        anchor: ava-interface
        usedFor: "원문 구절 열기, 부족한 자료를 찾는 다음 질의 안내, 사용자가 고른 기록의 저장"
        url: https://arxiv.org/html/2604.17843v1#S3.SS2.SSS4
      - label: "§7.3 · 인용을 열어 검증하는 설계"
        anchor: ava-discussion
        usedFor: "정책·개발 조사 도구를 실제 환경에서 운영한 뒤 제안한 설계"
        url: https://arxiv.org/html/2604.17843v1#S7.SS3
  - id: govuk-usability-testing
    locations:
      - label: "Design the tasks"
        anchor: reader-task
        usedFor: "사용할 버튼을 알려 주지 않고 독자가 이뤄야 할 목표를 제시하는 방법"
        url: https://www.gov.uk/service-manual/user-research/using-moderated-usability-testing#design-the-tasks
  - id: govuk-usability-benchmarking
    locations:
      - label: "What to measure"
        anchor: reader-measures
        usedFor: "과업 성공과 소요 시간, 어려움을 따로 관찰하는 방법"
        url: https://www.gov.uk/service-manual/measuring-success/usability-benchmarking-a-website-or-whole-service#what-to-measure
---

## 독자가 멈춘 작업을 고른 뒤 그 작업에 맞는 화면을 연구한다 {#choose-task}

예를 들어 에이전트 답변 두 개가 같은 논문을 인용하는데 결론이 다르다면, 사람은 어느 차이가 판단을 바꾸고 원문의 어느 부분을 읽어야 하는지 알아야 한다. [시각화 과업 노트](../visualization-tasks-2013/#claim-main)의 구분을 적용하면 독자의 목적은 결론 차이를 해석하는 것이고, 화면 조작은 두 근거 구절을 여는 것이다. 둘을 따로 적어 두면 설명이 더 필요한 문제와 원문을 찾는 데 오래 걸리는 문제를 구별할 수 있다. [과업 분류 원문](#source-task-model)

화면에서는 결정에 필요한 결론·조건·불확실성을 먼저 보여 주고, 검증할 때는 해당 원문의 구절을 열며, 다음 행동을 고를 때는 바꿀 조건과 그 이유를 이어서 찾게 한다. [¶](#claim-reader-action)

다음 자료는 실제로 관찰한 문제와 연결될 때 읽는다.

| 독자가 하는 일 | 먼저 볼 문헌과 확인할 질문 |
| --- | --- |
| 답변이 많을 때 차이 찾기 | [Selenite](../selenite-2024/#claim-main)의 기준과 원문 구절 연결, [대량 LLM 결과 노트](../llm-outputs-at-scale-2024/). 여러 답변을 펼치기 전에 어떤 비교 기준과 예외를 보여 줘야 하는가? |
| 원문이 주장을 지지하는지 확인하기 | [Liu 등의 인용 평가 절](#source-citation-coverage), [AVA의 원문 보기 사례](#source-ava-interface). 수치의 조건까지 확인할 수 있고, 아직 근거가 없는 부분도 찾을 수 있는가? |
| 결정을 내리거나 분석 방향 바꾸기 | [단계 분해 연구](../interactive-task-decomposition-2024/#claim-edit-effect)와 [인지적 강제 연구](../cognitive-forcing-2021/). 판단을 바꾸는 가정은 어디에서 확인하며, 추가 점검이 드는 수고만큼 오류를 발견하는가? |
| 며칠 뒤 판단 이어가기 | [연구 메모리 제안](../agent-memory-provenance/#claim-memory-provenance), [AVA의 사용자 저장](#source-ava-interface). 읽은 구절, 결정 이유, 버전, 남은 질문만으로 연구를 이어갈 수 있는가? |

## 링크가 열리는지와 연결한 원문이 주장을 입증하는지는 따로 점검한다 {#verify-evidence}

2023년 Liu 등은 생성 검색에서 **근거가 필요한 주장에 충분한 인용이 있는지**와 **달린 인용이 해당 주장을 실제로 지지하는지**를 따로 평가했다. 2026년 AVA 연구에서는 제한된 정책·개발 문서 모음의 답변에서 원어 구절과 원문 위치를 열고, 자료가 부족한 경우 그 이유와 다음 질의 방향을 보여 줬다. 앞의 연구는 인용 평가법이고, 뒤의 연구는 전문 자료 환경에서 여러 기능을 함께 운영한 사례다. 둘의 평가 범위를 살려 블로그에서는 다음 두 가지를 구분해 기록한다. [Liu 등의 점검 기준](#source-citation-support) · [AVA의 근거 검증 과정](#source-ava-verification) · [AVA의 설계 논의](#source-ava-discussion)

원문 보기에서는 근거가 필요한 주장에 참고 위치가 있는지, 그 위치를 읽으면 주장에 적힌 수치와 조건이 실제로 확인되는지 따로 검사한다. [¶](#claim-reader-evidence)

예를 들어 Xerox 사례의 속성 수와 교육 순서 후보 수는 서로 다른 위치와 근거 수준을 가진다. 첫 과업에서는 독자에게 “Xerox가 비교한 속성 수는 무엇의 몇 배였나요?”라고 묻고, 두 번째 과업에서는 “교육 순서도 실험으로 확인한 수치인가요? 어느 문장으로 판단했나요?”라고 묻는다. 답을 찾는 데 누를 버튼은 알려 주지 않는다. [프린터 사례 근거](../headings-in-context-trial/#claim-blog-headings) · [과업 작성 지침](#source-reader-task)

## 전후 화면에서는 한 번에 한 가지를 바꾸고 독자가 과업을 끝냈는지 본다 {#run-comparison}

1. **먼저 기준을 적는다.** 예를 들어 “그림 5가 있는 PDF 쪽을 찾고 무엇을 보여 주는지 말하기”에서 성공은 올바른 쪽을 열고 그림의 역할을 설명하는 것이다. 이미 열려 있는 화면을 보는 것과 직접 원문을 찾아내는 것은 따로 적는다.
2. **같은 과업을 두 조건에서 살핀다.** 먼저 현재 화면을 기준으로 삼고, 링크 위치나 표시 방식 중 한 요소만 바꾼다. 두 버전에 서로 비슷한 난도의 사례를 쓰고 순서를 번갈아 배정해, 앞서 본 정답을 떠올리는 영향을 줄인다. 기존 [그림 5 전후 사진](../inline-source-view-trial/#comparison-inline-source)은 과거 변경의 증거로 쓰고, 효과를 검토할 때는 비교할 한 요소를 맞춘 화면을 별도로 준비한다.
3. **정답과 막힌 지점을 남긴다.** 정답 여부와 소요 시간을 따로 기록하고, 제목을 잘못 해석함, 다른 쪽을 엶, 출처는 맞지만 결론을 과장함처럼 실패 내용을 적는다. 소수의 첫 점검은 막힌 지점을 찾는 데 쓴다. 설계 간 우열을 판단할 때는 참여자 수와 비교 조건을 함께 기록한다. [과업 측정 지침](#source-reader-measures)
4. **결정이 달라진 이유를 적는다.** 예컨대 자료가 부족한 답변을 보류할 수 있다면, 어떤 자료가 부족했고 다음에 무엇을 찾아야 하는지 독자가 말할 수 있는지 확인한다. 결과는 ‘유지’, ‘수정’, ‘보류’로 남기고 근거 문장과 표시한 전후 화면을 연결한다.

## 운영자가 적용안을 고르면 그 범위에서 검증하고, 재조사를 택하면 새 회차를 연다 {#decision-rounds}

이전 운영 노트에는 무엇을 측정하고 결정 이유를 어떻게 남길지 적혀 있었다. 실제 선택을 남기기 위해 첫 안건에는 같은 독자 과업을 해결할 두 방안과 각각의 비용을 담았다. 그림 번호에 쪽수를 보탤지 검토한 [1회차 비교표](https://github.com/song1248/agent-research-atlas-ops/issues/1)는 두 선택지의 근거와 비용을 검토한 사례다. [¶](#claim-review-decision)

[전후 화면](#comparison-decision-round)

첫 비교표에는 두 링크 문구가 적혀 있었다. [당시 안건의 비교 예시](https://github.com/song1248/agent-research-atlas-ops/issues/1)에서는 같은 문단에서 현재 링크가 어떻게 보이고 쪽수를 넣으면 어느 부분이 달라지는지 비교했다. 왼쪽은 실제 화면이고 오른쪽은 선택지의 시안이다. 새 안건을 준비할 때도 현재 모습과 각 변경안을 같은 조건에서 보여 주고, 달라지는 곳에 표시를 붙인다. [¶](#claim-proposal-example)

[전후 화면](#comparison-proposal-example)

[개선 안건](https://github.com/song1248/agent-research-atlas-ops/issues/1)의 당시 양식에서는 의견 없이 보류를 선택해 결정 파일을 준비할 수 있었다. 혼자 운영하는 블로그여서 이름 입력란을 없앴다. 나중에 돌아올 때 필요한 의견이나 질문이 있으면 함께 기록한다. [¶](#claim-optional-decision)

[전후 화면](#comparison-decision-short)

재조사를 선택하면 지난 회차의 질문·근거·비교안을 보존하고, 다음 회차 첫 문단에 더 조사할 내용을 적는다. 적용을 승인하면 선택한 범위에서 확인한 결과와 한계를 개선 기록에 쓴다. 조사만으로 답을 얻었다면 그 결과를 기록하고, 판단을 미루면 해당 회차를 보류로 표시한다. [개선 절차](../../improvements/) · [구현 버전](#source-workflow-version)

## 문헌은 저자의 질문을 따라 읽고, 블로그에 적용할 때 독자 과업을 정한다 {#keep-record}

동료심사 연구, 공식 명세·지침, 독립적인 실제 사용 사례를 우선 검토한다. 연구마다 참여자와 과업, 비교 조건, 측정 결과를 기록한다. 명세는 구현 동작을 확인하는 데, 연구는 관찰된 효과와 한계를 확인하는 데 쓴다. 서로 다른 결과가 나오면 같은 과업인지, 같은 결과를 측정했는지부터 대조한 뒤 문장 관계를 연결한다. 원문을 조사해 저자의 질문과 결론을 정리하면 문헌 노트를 바로 추가할 수 있다. 블로그를 개선하는 데 그 자료를 쓸 때는 관련 근거 문장을 개선 안건에 연결한다. 조사·적용 사례를 더 깊이 읽어 문헌 노트로 확장하는 길도 있다.

자료 목록에서 GOV.UK 사용성 검사 지침을 찾으면 예전에는 ‘연결 노트 1편’이라고 표시됐다. 그 한 편은 지침을 인용한 운영 노트였다. 이제 [문헌 노트가 없는 자료](../../sources/?literature=pending)에서 이 지침을 찾아 원문을 별도로 정리할 수 있다. 자료를 주된 대상으로 삼은 문헌 노트를 발행하면 정리 상태도 바뀐다.

[전후 화면](#comparison-literature-intake)

메모리에는 다시 확인할 주장, 원문 위치, 확인한 버전, 결정을 남긴다. 이유나 다음 질문이 있으면 덧붙인다. 다음 노트는 그 기록에서 해결할 독자 과업 하나를 골라 이어 쓴다. [기존 개정 기록](../blog-editing-review/#claim-editorial-review)에서 실제 제목과 구조를 보존한 방식도 같은 흐름에 쓸 수 있다.

현재 블로그에서는 원문 패널, 비교 화면, 주석이 동작하는지 확인해 왔다. 첫 독자 검토는 위의 프린터 사례와 그림 찾기 과업으로 시작한다. 그림 링크의 문구를 어떻게 검증할지는 [첫 회차의 비교 제안](https://github.com/song1248/agent-research-atlas-ops/issues/1)에 기록했다. 현재 안건과 결정은 운영자의 비공개 이슈에서 관리한다. 발행할 개선 기록에는 확인한 과업 결과와 남은 질문을 연결한다.

## 노트를 다시 읽을 때는 제목 아래에서 작성일과 수정일을 함께 확인한다 {#note-dates}

[분석 재생성 노트](../data-analysis-edit-regeneration-2024/)는 12월 12일에 썼고 13일에 참가자 사례를 보강했다. 제목 아래에서 두 날짜를 함께 보면 글이 처음 올라온 날과 내용을 손본 날을 구별할 수 있다. 지난 버전에서 어떤 문장이 달라졌는지는 노트의 수정 이력에서 확인한다. [¶](#claim-note-dates)

[전후 화면](#comparison-note-dates)

## 각 주장을 읽은 자리에서 비교 대상과 원문의 해당 부분을 확인한다 {#claim-examples}

[분석 재생성 노트의 핵심 주장](../data-analysis-edit-regeneration-2024/#claim-regeneration)은 앞 단계를 다시 실행했을 때 뒤에서 직접 고친 코드가 덮일 수 있다는 것이다. 이제 바로 아래에 참가자 P8이 뒤쪽 단계를 고쳐 둔 상태와 재생성 뒤 그 수정이 사라진 상태를 나란한 두 항목으로 적고, 관찰이 실린 원문 §6.2.5를 연결했다. 이런 관찰에는 ‘원문 사례’, 개념을 풀어 쓴 비교에는 ‘설명용 예시’처럼 성격을 밝혀 독자가 어느 부분까지 연구에서 확인했는지 알 수 있게 한다. [¶](#claim-comparison-evidence)

[전후 화면](#comparison-claim-example)

## 기록 틀과 실제 기록의 차이는 같은 항목에 무엇이 채워지는지 보면 알 수 있다 {#compare-case-records}

이전 예시는 ‘스키마는 틀이고 엔코돈은 그 틀을 채운 기록’이라고 두 줄로 설명했다. [Xerox 논문의 그림 1](../sensemaking-representation/#cite-1-figure-1)에는 비교에 쓸 실물이 있었다. 현상기 하우징의 부품 번호는 G6531-X3이고 고장 유형에는 누출이 적혀 있다.

프린터 노트에서는 빈 양식과 현상기 하우징의 실제 기록을 나란히 놓아, 독자가 ‘부품 번호’ 칸에 어떤 값이 들어가는지 바로 대조할 수 있게 했다. [¶](#claim-case-panels)

[전후 화면](#comparison-case-panels)
