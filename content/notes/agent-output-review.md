---
title: "에이전트 답변에서 결론을 바꿀 차이를 표시하고 원문으로 확인하는 화면 제안"
summary: "같은 주제의 답변을 나란히 보고, 중요한 차이에서 원문을 확인하러 갈 수 있는 화면을 제안한다."
kind: research
type: synthesis
status: developing
created: 2026-12-11
updated: 2026-12-12
order: 1
tags:
  subject: [interactive-ai, visual-analytics]
  concept: [output-comparison, information-space]
  purpose: [compare, verify]
brief:
  columns: ["검토할 때", "화면에 필요한 정보"]
  rows:
    - ["차이를 찾는다", "답변이 같은 결론을 내린 곳과 결론이나 조건이 다른 곳"]
    - ["근거를 확인한다", "각 답변이 인용한 표·문단과 그 연구의 대상, 조건, 지표"]
    - ["다음 질문을 정한다", "자료가 부족하거나 바로 비교하기 어려운 대목"]
sources:
  - id: gero-2024
    locations:
      - label: "§4.3.3–4.3.5 · 문장 대응과 두 가지 배열"
        claims: [claim-output-evidence]
        usedFor: "문장 대응과 격자·교차 배열"
        page: 6
        pdfTop: 258
      - label: "§5.7.1 · 모델 비교 결과"
        anchor: model-comparison
        usedFor: "찾은 차이의 수와 과제 시간의 차이"
        page: 11
        pdfTop: 484
  - id: liu-2024
    locations:
      - label: "§4.2.2 · Local Grounding과 문단 주석"
        anchor: local-grounding
        claims: [claim-output-evidence]
        usedFor: "주제별 기준과 문단 표시의 연결"
        page: 7
        pdfTop: 199
  - id: brehmer-munzner-2013
    locations:
      - label: "§4 · 서로 의존하는 과업의 사례"
        anchor: task-chain
        claims: [claim-output-evidence]
        usedFor: "한 과업의 출력이 후속 과업의 입력이 되는 구조"
        page: 5
        pdfTop: 497
---

여러 에이전트가 같은 연구 질문에 답했다고 하자. 표현만 달라진 문장도 있고, 결론에 영향을 주는 차이도 있다. 이 글은 중요한 차이를 먼저 찾고, 그 차이가 원문에서도 확인되는지 살펴볼 수 있는 화면을 제안한다.

## 모델 답변의 반복 구절을 표시한 연구와 원문 문단을 연결한 연구를 참고했다 {#문헌에서-가져온-단서}

Gero 등의 [모델 비교 과제](#source-model-comparison)에서는 겹치는 구절과 비슷한 문장을 표시한 화면을 쓴 사람들이 차이를 더 많이 기록했다. 비교에 쓴 평균 시간도 더 길었다. Liu 등의 Selenite는 [비교 기준을 원문 문단과 연결](#source-local-grounding)했다. Brehmer와 Munzner는 한 작업의 결과가 [다음 작업의 입력](#source-task-chain)이 될 수 있다고 설명했다. 여기서는 차이를 찾는 표시, 원문으로 가는 연결, 비교에서 검증으로 넘어가는 작업 순서를 참고했다. [답변 비교 노트](../llm-outputs-at-scale-2024/#claim-main) · [기준과 원문 연결 노트](../selenite-2024/#claim-main) · [과업 입출력 노트](../visualization-tasks-2013/#claim-main)

## 두 답변이 같은 방법을 추천해도 시간과 정확도처럼 사용한 기준을 나란히 보여 준다 {#설계-제안}

검토 화면은 답변 사이의 중요한 차이를 보여 주고, 그 차이에서 각 답변이 든 원문 근거로 이동하게 한다. [¶](#claim-output-evidence)

예를 들어 두 답변이 모두 방법 A가 좋다고 말하지만, 하나는 걸린 시간을, 다른 하나는 맞힌 답의 수를 인용할 수 있다. 화면에는 결론이 같고 기준이 다르다는 점이 함께 나타난다. 차이를 열면 지표, 비교 대상, 연구 조건과 인용한 위치를 나란히 본다. 두 연구가 같은 조건을 검토했는지 아직 알 수 없다면 그 대목을 확인할 질문으로 남긴다.

## 검증에서는 결론을 바꿀 차이를 원문에서 확인한 비율을 비교한다 {#검증할-가설}

같은 답변 묶음을 두고 기본 목록과 차이에서 원문으로 이어지는 보기를 비교한다. 결론을 바꿀 차이를 찾고 원문으로 확인한 비율을 우선 본다. 걸린 시간, 잘못 짝지은 주장 수, 같은 원문을 인용한 두 답변을 독립된 근거로 착각한 횟수도 기록한다. 비교 화면이 더 읽기 편하다는 평가와 중요한 차이를 실제로 검증했는지는 따로 확인한다.
