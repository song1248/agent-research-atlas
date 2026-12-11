---
title: "여러 에이전트 결과에서 검토할 차이와 근거를 찾는 화면"
summary: "에이전트의 출력에서 판단에 영향을 주는 차이를 먼저 찾고 원문까지 확인할 수 있는 검토 화면을 제안한다."
kind: research
type: synthesis
status: developing
created: 2026-12-11
updated: 2026-12-11
order: 1
tags:
  subject: [interactive-ai, visual-analytics]
  concept: [output-comparison, information-space]
  purpose: [compare, verify]
brief:
  columns: ["검토 단계", "화면에 드러낼 정보"]
  rows:
    - ["읽을 곳 찾기", "비교 조건별 공통 내용과 달라진 주장"]
    - ["근거 확인", "주장별 적용 조건과 연결된 문서의 해당 위치"]
    - ["다음 행동 정하기", "근거를 더 찾아야 할 차이와 확인할 질문"]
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

같은 주제로 여러 에이전트가 낸 조사 결과를 받았을 때, 검토자는 결론을 바꿀 차이가 어디에 있는지 찾고 현재 근거로 그 차이를 판단할 수 있는지 확인한다. 이 노트는 그 판단을 돕는 화면의 설계 가설을 제시한다.

## 문헌에서 가져온 단서

Gero 등은 답변 여러 개에서 일치 구절과 비슷한 문장을 표시했다. [모델 비교 과제](#source-model-comparison)에서는 더 많은 차이를 발견했고 평균 소요 시간도 길었다. [응답을 대응시킨 방법](../llm-outputs-at-scale-2024/#claim-main)

Liu 등의 Selenite는 [비교 기준을 원문 문단에 연결했다](#source-local-grounding). Brehmer와 Munzner는 여러 시각화 과업을 [입력과 출력으로 이어지는 작업](#source-task-chain)으로 묘사했다. 앞의 연구에서 얻은 단서는 읽을 근거의 위치를 화면에 표시하는 것이다. 뒤의 분류는 비교에서 발견한 차이를 후속 검증의 입력으로 삼는 설계로 연결된다. [기준과 원문의 연결](../selenite-2024/#claim-main) · [과업의 입출력](../visualization-tasks-2013/#claim-main)

## 설계 제안

검토 화면은 비슷한 문장을 대응시킨 뒤, 판단에 영향을 주는 차이에서 각 답변이 든 원문 근거로 이어지게 한다. [¶](#claim-output-evidence)

두 결과가 모두 방법 A의 효과를 보고하지만 서로 다른 평가 지표를 인용했다고 하자. 첫 화면에는 A가 유리하다는 공통 내용과 지표가 다르다는 차이가 나타난다. 차이를 열면 각 결과가 사용한 지표, 비교 대상, 근거가 있는 표나 문단을 나란히 본다. 인용 위치가 없거나 두 지표를 직접 비교할 수 있는지 판단하기 어렵다면 검증 대기에 둔다. 확인할 질문은 예를 들어 두 평가에서 같은 표본과 조건을 사용했는가가 될 수 있다.

## 검증할 가설

같은 결과 묶음을 제공하고, 일반 목록과 차이에서 원문으로 이어지는 보기를 비교한다. 중요한 차이를 올바르게 찾고 원문 위치까지 확인한 비율을 주 지표로 삼는다. 첫 유효 근거 확인까지 걸린 시간, 잘못 짝지은 주장 수, 두 결과가 같은 문서를 인용했다는 사실을 놓친 경우도 기록한다. 문헌에서 이미 관찰한 결과와 여기서 확인할 화면 효과를 이렇게 구분한다.
