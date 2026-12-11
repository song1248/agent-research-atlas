---
title: "시각화 설계의 네 층위 — 도메인에서 알고리즘까지"
summary: "Munzner는 문제와 데이터·과업·표현·알고리즘을 중첩된 네 층위로 구분해 층위별 검증 방법을 제시한다."
kind: literature
type: method
status: reviewed
created: 2026-12-11
updated: 2026-12-11
tags:
  subject: [visual-analytics]
  concept: [design-validation]
  purpose: [verify]
brief:
  columns: ["설계 층위", "검증할 질문"]
  rows:
    - ["도메인과 추상화", "실제 사용자의 문제를 올바르게 파악해 데이터와 과업으로 옮겼는가"]
    - ["시각 표현과 상호작용", "선택한 표현과 조작이 그 데이터를 사용한 과업을 돕는가"]
    - ["알고리즘", "선택한 표현과 조작을 필요한 속도와 규모에서 구현하는가"]
sources:
  - id: munzner-2014
    locations:
      - label: "4장 · 그림 4.1"
        anchor: figure-4-1
        usedFor: "설계 층위에 따라 검증을 달리하는 방법"
        url: "https://www.cs.ubc.ca/~tmm/vadbook/eamonn-figs/fig4.1.pdf"
        image:
          url: "https://www.cs.ubc.ca/~tmm/vadbook/eamonn-figs/fig4.1.small.png"
          alt: "시각화의 설계 단계에 따른 검증 방법"
          credit: "Visualization Analysis and Design. Tamara Munzner, illustrations by Eamonn Maguire. A K Peters Visualization Series, CRC Press, 2014. CC BY 4.0."
      - label: "4장 · 그림 4.2"
        anchor: figure-4-2
        claims: [claim-main]
        usedFor: "도메인, 추상화, 표현, 알고리즘의 네 설계 층위"
        url: "https://www.cs.ubc.ca/~tmm/vadbook/eamonn-figs/fig4.2.pdf"
        image:
          url: "https://www.cs.ubc.ca/~tmm/vadbook/eamonn-figs/fig4.2.small.png"
          alt: "바깥의 도메인부터 데이터와 과업 추상화, 시각 표현과 상호작용, 안쪽의 알고리즘으로 이어지는 네 층위"
          credit: "Visualization Analysis and Design. Tamara Munzner, illustrations by Eamonn Maguire. A K Peters Visualization Series, CRC Press, 2014. CC BY 4.0."
  - id: munzner-2009
    locations:
      - label: "§2 · 그림 1"
        claims: [claim-main]
        usedFor: "중첩 모형의 네 층위 정의"
        page: 2
        pdfTop: 44
      - label: "§3.2–3.6"
        usedFor: "층위별 검증과 시제품을 통한 반복"
        page: 3
---

Munzner의 책은 시각화 시스템을 분석할 때 그림의 모양부터 따지기보다, 그 그림이 풀어야 하는 문제와 선택의 계층을 봐야 한다고 설명한다. 4장의 **중첩 모형**은 도메인, 데이터와 과업의 추상화, 시각 표현과 상호작용, 알고리즘이라는 네 층위를 구분한다. 앞 층위에서 무엇을 결정했느냐가 안쪽 층위의 설계 목표를 정하므로, 층위에 맞는 근거로 각각을 검증해야 한다.

## 문제에서 데이터와 과업으로

**도메인** 층위에서는 사용자가 실제 업무에서 어려워하는 문제와 자료를 이해한다. **추상화** 층위에서는 그 문제를 비교, 순위 확인, 변화 탐지 같은 시각화 과업과 항목, 속성, 관계 같은 데이터 구조로 옮긴다. 같은 업무에도 무엇을 한 항목으로 세고 어떤 항목을 서로 비교할지 여러 선택지가 있다.

앞 층위의 결정이 잘못되면 그 결정을 전제로 한 시각 표현이나 알고리즘이 잘 작동하더라도 실제 문제 해결에는 실패할 수 있다. [¶](#claim-main)

예컨대 사용자가 업무에서 개별 사건의 발생 횟수를 알고 싶다면 여러 메시지를 사건별로 묶어야 할 수 있다. 메시지 수를 사건 수로 오인한 상태에서는 그래프의 막대가 아무리 정확하게 그려져도 다른 질문에 답하게 된다. 이는 중첩 관계를 설명하기 위한 예다.

## 시각 표현과 알고리즘

**시각 표현과 상호작용** 층위에서는 값을 길이, 위치, 색 등 무엇으로 나타낼지와 사용자가 어떻게 선택하거나 필터링할지를 정한다. **알고리즘** 층위에서는 그 화면이나 조작을 구현할 방법을 고른다. 같은 점 분포를 표현하더라도 표시하는 점의 수와 응답 시간 요구에 따라 구현이 달라질 수 있다. 구현 속도 향상과 표현의 적합성은 각각 검증할 질문을 가진다.

## 층위마다 다른 근거를 모은다

저자는 도메인에서는 현장 관찰이나 관련 실무자와의 협업을, 추상화에서는 과업과 데이터가 실무를 적절히 옮겼는지 살피는 검토를 논한다. 시각 표현은 비교 실험이나 사용 관찰로 조사할 수 있고, 알고리즘은 실행 시간이나 처리 가능한 규모를 측정할 수 있다. [그림 4.1](#source-figure-4-1)과 [그림 4.2](#source-figure-4-2)는 앞의 층위가 뒤의 층위에 제약을 주는 관계와 검증의 위치를 보여 준다. 이 책의 4장은 이런 관계를 분석하는 설계 모형을 제시한다. 앞선 2009년 논문은 같은 틀의 검증 방법을 더 상세히 설명한다.
