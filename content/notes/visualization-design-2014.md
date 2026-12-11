---
title: "시각화는 실제 문제, 데이터와 과업, 화면, 실행 성능을 따로 검증한다"
summary: "Munzner는 실제 업무, 데이터와 과업, 화면 표현과 조작, 구현을 나누고 각 층위에 맞는 검증을 제안했다."
kind: literature
type: method
status: reviewed
created: 2026-12-11
updated: 2026-12-12
tags:
  subject: [visual-analytics]
  concept: [design-validation]
  purpose: [verify]
brief:
  columns: ["층위", "어떤 질문에 답해야 하나"]
  rows:
    - ["업무와 추상화", "현장의 질문을 파악했고 비교할 대상과 작업을 올바르게 정했는가."]
    - ["표현과 조작", "사용자가 필요한 값을 읽고 비교할 수 있는가."]
    - ["구현", "필요한 자료 규모에서도 화면과 조작이 빠르게 동작하는가."]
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
      - label: "4장 · 저자의 검증 모형 강의"
        usedFor: "네 층위의 판단과 검증 방법에 관한 저자의 공개 강의 자료"
        url: "https://www.cs.ubc.ca/~tmm/courses/547-15/slides/validation-d3-4x4.pdf"
        page: 1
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

고객 문의를 시간별로 그린 그래프가 정확해도, 담당자가 세려던 것이 문의 메시지 수인지 실제 문제 건수인지에 따라 쓸모가 달라진다. 이 노트의 예처럼 앞에서 정한 질문과 단위는 뒤의 화면 설계에 영향을 준다. Munzner는 책 4장에서 이 의존 관계를 네 층위로 설명한다.

## 실제 질문을 데이터로 옮길 때 장애 한 건의 기준부터 정한다 {#실제-질문을-데이터와-과업으로-옮긴다}

앞 층위에서 질문이나 비교 단위를 잘못 정하면, 뒤에서 그래프를 정확하게 그리고 빠르게 표시해도 실제 문제 해결에 실패할 수 있다. [¶](#claim-main)

첫 층위인 **도메인**은 사용자가 일하는 분야와 실제 문제다. 두 번째 층위인 **추상화**는 그 문제를 다룰 데이터와 행동으로 옮기는 일이다. 예를 들어 문의가 열 건 도착해도 하나의 장애에 관한 연락이라면, 장애 건수를 세는 화면에서는 메시지를 사건별로 묶어야 한다. 여기서 무엇을 한 건으로 세는지가 두 번째 층위의 결정이다.

## 그래프를 읽기 쉬운지와 데이터를 빠르게 처리하는지는 별개의 문제다 {#화면과-구현도-각자-확인할-질문이-있다}

세 번째 층위는 값을 길이·위치·색으로 표시하고 사용자가 어떻게 골라 볼지 정하는 **표현과 조작**이다. 네 번째 층위는 이를 구현하는 **알고리즘**, 즉 컴퓨터가 실행할 절차다. 사람이 막대 높이의 차이를 잘 읽는다는 근거와, 많은 데이터를 빠르게 표시한다는 근거는 각기 다른 설계 판단을 뒷받침한다.

## 현장 관찰로 문제를 확인하고, 비교 과제와 처리 시간으로 화면과 구현을 검증한다 {#네-층위에-맞는-검증}

현장의 문제가 맞는지 보려면 사람들이 실제로 무엇을 하는지 관찰하거나 담당자와 이야기할 수 있다. 데이터와 작업으로 잘 옮겼는지는 실무자가 의도를 정확히 이해했는지 확인하고, 화면은 비교 과제를 수행하게 해 살펴볼 수 있다. 알고리즘은 처리 시간이나 자료 규모를 잰다. [그림 4.1](#source-figure-4-1)은 층위별 검증을, [그림 4.2](#source-figure-4-2)는 네 층위의 관계를 보여 준다.
