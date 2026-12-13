---
title: "AI가 틀린 음식 사진 문항에서 조언 전 절차를 둔 두 인지 욕구 집단 모두 재료를 더 잘 찾았다"
summary: "인지 욕구의 높고 낮음으로 참가자를 나눈 뒤, 재료 지목과 대체 재료 선택에서 나타난 결과를 구분한다."
kind: literature
type: evidence
status: reviewed
created: 2026-12-12
updated: 2026-12-13
order: 1
tags:
  parent: [cognitive-forcing-2021]
  subject: [interactive-ai]
  concept: [cognitive-forcing, reliance]
  purpose: [verify]
brief:
  columns: [구분, 요점]
  rows:
    - ["핵심 주장", "AI가 틀린 문항에서 재료 식별은 두 집단 모두 개선됐고, 교체까지 맞힌 성과는 인지 욕구가 높은 집단에서 개선됐다."]
    - ["예시", "AI와 다른 재료를 올바르게 지목해도 적절한 대체 재료를 고르는 일은 별도로 남는다."]
    - ["원문 근거", "표 4·5는 두 집단에서 즉시 설명과 인지적 강제 조건의 수행을 비교한다."]
    - ["적용 범위", "음식 사진 실험의 집단별 추정값이다. 두 집단 간 개선 폭을 직접 비교하는 판단에는 별도의 분석이 필요하다."]
examples:
  claim-group-results:
    kind: "실험 결과"
    title: "조언 전 절차를 두면 두 집단의 재료 식별률은 어떻게 달라졌나"
    situation: "AI가 잘못 추천한 문항에서 바꿔야 할 재료를 정확히 찾은 추정 비율이다. 두 줄은 각각 인지 욕구가 높은 집단과 낮은 집단이다."
    conditions: ["즉시 추천과 설명", "조언 전 별도 절차"]
    fields:
      - {"label": "인지 욕구가 높은 집단", "values": [8, 29], "unit": "%", "max": 100}
      - {"label": "인지 욕구가 낮은 집단", "values": [9, 26], "unit": "%", "max": 100}
    refs: ["performance-by-group"]
sources:
  - id: bucinca-2021
    locations:
      - label: "§5 · 인지 욕구 문항과 집단 구분"
        anchor: group-definition
        usedFor: "설문 네 문항과 표본 중앙값으로 만든 두 집단"
        page: 14
        pdfTop: 529
      - label: "§5 · 표 4 · 인지 욕구 집단별 수행"
        anchor: performance-by-group
        claims: [claim-group-results]
        usedFor: "모든 문항과 AI 오답 문항에서 두 측정값 분리"
        page: 14
        pdfTop: 74
      - label: "§5 · 표 5 · AI 오답에 대한 반응"
        anchor: errors-by-group
        usedFor: "정답, AI 오답 채택, 다른 오답을 구분한 추정값"
        page: 14
        pdfTop: 190
      - label: "§5 · 표 6 · 사용 경험"
        anchor: experience-by-group
        usedFor: "집단별 신뢰, 선호, 복잡성에 대한 보고"
        page: 15
        pdfTop: 73
---

Buçinca 등은 음식 사진 과제에서 AI의 틀린 추천을 덜 따라가도록, 먼저 답을 고르거나 조언을 직접 요청하는 절차를 시험했다. 이어서 이 방식이 어떤 참가자에게 도움이 됐는지도 살폈다. 참가자가 어려운 생각을 즐기는 정도에 따라 결과를 나눠, 전체 평균 아래에 어떤 차이가 있는지 확인한 것이다.

## 참가자를 나눌 때는 생각하기를 즐기는 정도를 설문으로 측정했다 {#how-groups-were-made}

연구진은 생각하는 데 노력이 드는 활동을 즐기는 정도를 **인지 욕구**라고 부른다. [집단 구분](#source-group-definition)에는 설문 네 문항을 썼다. 이 실험 참가자들의 점수를 중앙값을 기준으로 나누어 높은 집단과 낮은 집단을 만들었다. 참가자가 어떤 재료를 맞힐 능력이 있는지는 사진 과제에서 별도로 측정했다.

## AI가 틀렸을 때 두 집단은 올바른 재료를 더 자주 찾아냈다 {#both-groups-identified-ingredients}

AI가 틀린 문항에서 조언 전에 별도 절차를 둔 조건은 두 인지 욕구 집단 모두에서 올바른 재료를 고르는 성과가 높았다. [¶](#claim-group-results)

[표 4](#source-performance-by-group)의 추정 비율을 보면 인지 욕구가 높은 집단의 재료 식별은 즉시 설명 8%, 별도 절차 29%였다. 낮은 집단에서는 각각 9%와 26%였다. 여기서 재료 식별은 사진 속 탄수화물이 가장 많은 재료를 고르는 첫 판단이다. 그 재료를 제대로 골랐어도 적절한 대체 재료까지 맞혀야 전체 문항에서 정답을 얻는다.

두 선택을 모두 맞힌 결과에서는 높은 집단이 즉시 설명 2%, 별도 절차 11%로 뚜렷한 차이를 보였다. 낮은 집단은 3%, 6%였고 두 조건의 차이가 통계적으로 뚜렷하지 않았다. 각 집단 안에서 두 조건을 비교한 결과다. 두 집단의 개선 폭 자체를 판단하려면 효과 차이를 직접 비교해야 한다.

## 올바른 재료를 고른 비율과 틀린 AI 추천을 따른 비율은 따로 본다 {#correctness-and-overreliance}

예를 들어 AI가 감자를 추천했을 때 사람은 AI 추천대로 감자를 고를 수도 있고, 다른 틀린 재료나 올바른 재료를 고를 수도 있다. [표 5](#source-errors-by-group)는 이렇게 답을 세 가지로 나눴다. AI가 지목한 틀린 재료를 그대로 고른 추정 비율은 높은 집단에서 77%와 57%로 차이가 뚜렷했다. 낮은 집단에서는 50%와 37%였으며 차이가 뚜렷하지 않았다.

[표 6](#source-experience-by-group)에서는 높은 집단이 별도 절차를 둔 도구를 더 복잡하게 느끼고, 즉시 설명 조건에 더 높은 신뢰와 선호를 보고했다. 이 연구를 적용할 때는 사용 경험, AI 오류를 따라간 비율, 최종 판단 성과를 각각 확인할 이유가 여기서 드러난다.
