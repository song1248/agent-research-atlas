---
title: "AI 설계 지침을 다듬을 때 Amershi 등은 제품 적용 사례와 전문가의 문구 평가를 함께 사용했다"
summary: "흩어진 AI 설계 권고를 18개 지침으로 정리한 뒤, 실제 제품에 적용할 수 있는지와 서로 구분하기 쉬운지를 평가한 과정을 설명한다."
kind: literature
type: method
status: reviewed
created: 2026-12-12
updated: 2026-12-13
order: 1
tags:
  parent: [human-ai-guidelines-2019]
  subject: [interactive-ai]
  concept: [human-ai-interaction, design-validation]
  purpose: [verify]
brief:
  columns: [구분, 요점]
  rows:
    - ["핵심 주장", "제품에서 지침의 적용 사례를 찾아보고, 실무자가 헷갈린 문구는 고쳐 전문가에게 다시 검토받았다."]
    - ["예시", "추천 항목 하나를 수정하는 기능과 이후 추천 전반의 동작을 설정하는 기능은 다른 지침으로 구분했다."]
    - ["원문 근거", "§3~6은 168개 후보, 내부 검토, 실무자 49명의 제품 점검, 전문가 11명의 문구 검토를 보고한다."]
    - ["적용 범위", "평가는 지침을 실제 화면에서 찾아 적용할 수 있는지와 표현을 구분하기 쉬운지에 관한 것이다."]
examples:
  claim-evaluating-guidelines:
    kind: "원문 사례"
    title: "추천 하나에 대한 피드백과 서비스 전체 설정은 어디에 기록할까"
    situation: "실무자들이 두 지침을 혼동하자 연구진은 적용 범위를 분명히 하고 전문가 11명에게 수정 문구를 검토받았다. 표 1에 실린 제품 사례를 각 지침에 대입했다."
    conditions: ["지침 15 · 개별 피드백", "지침 17 · 전반적인 제어"]
    fields:
      - ["제품에서 한 조작", "메일 서비스가 놓친 중요 메일 한 통에 ‘중요’ 표시를 한다.", "사진 서비스에서 위치 기록 사용을 켠다."]
      - ["조작이 가리키는 범위", "지금 보고 있는 메일 한 통에 대한 판단", "앞으로 촬영 위치를 이용해 사진을 묶는 방식"]
    refs: ["confusing-guidelines", "expert-review", "feedback-and-control"]
sources:
  - id: amershi-2019
    locations:
      - label: "§3–4 · 후보 수집과 첫 검토"
        anchor: candidate-guidelines
        usedFor: "후보 168개를 묶고, 첫 점검으로 지침을 정리한 과정"
        page: 4
        pdfTop: 334
      - label: "§5 · 실무자의 실제 제품 점검"
        anchor: product-inspection
        claims: [claim-evaluating-guidelines]
        usedFor: "49명이 친숙한 제품에 지침을 적용해 적용 여부를 판단한 방법"
        page: 5
        pdfTop: 229
      - label: "§5 · 연구 중 드러난 지침 사이의 혼동"
        anchor: confusing-guidelines
        usedFor: "한 결과에 주는 피드백과 전반적인 동작 제어의 구분"
        page: 10
        pdfTop: 434
      - label: "§6 · 그림 3과 전문가 검토"
        anchor: expert-review
        claims: [claim-evaluating-guidelines]
        usedFor: "수정된 문구와 이전 문구의 이해도 비교"
        page: 11
        pdfTop: 194
      - label: "표 1 · 지침 15와 17의 실제 제품 사례"
        anchor: feedback-and-control
        claims: [claim-evaluating-guidelines]
        usedFor: "중요 메일 한 건 표시와 사진 서비스의 위치 기록 설정"
        page: 3
        pdfTop: 550
---

“AI를 신뢰할 수 있게 만든다”를 설계 지침으로 쓰면 평가자는 화면 어디를 확인해야 할까. Amershi 등은 그런 넓은 목표 대신, 제품 화면에서 행동이나 정보가 실제로 보이는지 판단할 수 있는 지침을 만들었다. 논문의 18개 지침이 만들어진 과정을 보면 어떤 문구가 실무에서 적용하기 쉬운지도 알 수 있다.

## AI 설계 권고를 모을 때 화면에서 확인할 수 있는 구체적인 행동을 남겼다 {#collect-observable-guidelines}

연구진은 산업계 지침, 공개 글, 학술 문헌에서 [후보 168개](#source-candidate-guidelines)를 모았다. 비슷한 내용을 묶어 35개 주제로 만든 뒤, 특정 제품에만 해당하는 권고와 화면에서 관찰할 행동을 지정하기 어려운 권고를 걸러 초기 지침 20개로 정리했다. 내부 실무자들이 제품과 기능 13개에서 적용 및 위반 사례를 찾아본 뒤 18개로 다듬었다.

## 실무자 49명이 제품에서 지침을 적용할 수 있는지 사례로 확인했다 {#inspect-real-products}

연구진은 실제 제품에서 지침을 적용하거나 어긴 사례를 수집하고, 서로 구분하기 어려운 표현은 고쳐 전문가에게 다시 검토받았다. [¶](#claim-evaluating-guidelines)

[제품 점검](#source-product-inspection)에서 HCI 실무자 49명은 자신에게 익숙한 제품의 특정 AI 기능을 살폈다. 제품은 모두 20개였다. 각 지침을 해당 기능에 적용할 수 있는지 먼저 판단하고, 해당한다면 지침을 잘 따른 화면이나 어긴 화면을 찾았다. 이 순서는 지침이 그 기능에 해당하는지와 제품이 지침을 지키는지를 따로 판단하게 한다.

## 추천 한 건에 대한 피드백과 앞으로의 동작을 바꾸는 설정을 따로 표현했다 {#clarify-where-feedback-applies}

예를 들어 추천 카드 하나에서 ‘관심 없음’을 누르는 행동과 앞으로 특정 주제를 추천받지 않도록 설정하는 행동은 영향 범위가 다르다. 연구진은 실무자들이 [이 두 지침의 표현을 혼동](#source-confusing-guidelines)하자, 하나에는 특정 상호작용에서의 피드백을, 다른 하나에는 전반적인 동작 설정을 더 분명히 썼다. 이어 전문가 11명에게 이전 문구와 수정 문구 중 어느 쪽이 더 이해하기 쉬운지, 헷갈린 지침끼리 구분되는지를 [검토](#source-expert-review)하게 했다.

이 방법이 제공하는 근거는 제품에서 지침을 찾아 적용할 수 있는지와 문구가 구분되는지다. 지침을 적용한 화면이 실제 사용 성과를 얼마나 높이는지는 사용자의 과제를 정해 따로 평가할 질문이다.
