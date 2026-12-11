---
title: "Selenite는 주제별 비교 기준을 모아 웹 문서의 관련 문단과 연결한다"
summary: "Liu 등은 낯선 주제를 조사할 때 볼 만한 기준을 제시하고, 각 기준을 웹 문서의 문단과 연결하는 도구를 만들었다."
kind: literature
type: method
status: reviewed
created: 2026-12-11
updated: 2026-12-12
tags:
  subject: [information-work]
  concept: [information-space]
  purpose: [explore]
brief:
  columns: ["도구에서 하는 일", "예"]
  rows:
    - ["볼 기준을 고른다", "세탁기를 비교할 때 소음과 물 사용량 같은 기준을 살핀다."]
    - ["원문에서 확인한다", "현재 페이지에서 해당 기준을 언급한 문단으로 이동한다."]
    - ["다음 검색을 고른다", "아직 충분히 읽지 못한 기준을 후속 검색으로 조사한다."]
sources:
  - id: liu-2024
    locations:
      - label: "§3.1 · Formative Study"
        usedFor: "낯선 분야에서 비교 기준을 만들 때 겪는 어려움"
        page: 4
      - label: "그림 2 · 전체 기준, 문단 주석, 후속 검색"
        anchor: figure-2
        claims: [claim-main]
        usedFor: "비교 기준을 원문 문단과 후속 검색에 연결하는 설계"
        page: 5
        pdfTop: 72
      - label: "§4.2.2 · Local Grounding과 문단 주석"
        anchor: local-grounding
        claims: [claim-main]
        usedFor: "해당 기준을 언급한 문단 표시와 이동"
        page: 7
        pdfTop: 199
      - label: "§5 · 표 2"
        anchor: table-2
        usedFor: "참조 목록을 기준으로 계산한 정밀도와 재현율"
        page: 10
        pdfTop: 72
      - label: "§6.2 · 정해진 자료 읽기 시간과 기준 수"
        anchor: reading-time
        usedFor: "완료 시간과 원문으로 확인한 유효 기준 수"
        page: 11
        pdfTop: 205
      - label: "§7 · Open-Ended Case Study"
        usedFor: "자유 탐색에서 개요와 문단 표시를 활용한 방식"
        page: 12
      - label: "§9 · Limitations & Future Work"
        usedFor: "제안된 기준을 실제 판단에 적용할 때의 검증 범위"
        page: 14
---

세탁기를 처음 조사하는 사람은 제품 이름을 알아도 무슨 기준으로 비교해야 할지 모를 수 있다. Liu 등의 사전 조사에서 사람들은 여러 페이지에 흩어진 기준을 하나씩 찾고, 다른 제품의 설명에서 같은 기준을 다시 찾는 데 수고가 든다고 말했다. 저자들은 이런 탐색을 돕기 위해 Selenite를 만들었다.

## 개요에서 ‘소음’을 고르면 현재 웹 문서의 관련 문단을 찾을 수 있다 {#주제에서-볼-기준과-현재-문서의-내용을-잇는다}

Selenite는 주제별 [비교 기준을 먼저 보여 주고](#source-figure-2), 현재 문서에서 그 기준을 언급한 문단으로 이동하게 한다. [¶](#claim-main)

저자들은 이렇게 주제 전체에서 볼 만한 기준을 보여 주는 일을 **전역 맥락**이라 부른다. [**국소 맥락**](#source-local-grounding)은 현재 페이지에서 그 기준을 다룬 위치다. 예를 들어 ‘소음’을 선택하면 지금 읽는 글에서 소음을 언급한 문단을 볼 수 있다. 물 사용량에 관해 자료가 부족하면 그 기준을 더 찾을 후속 검색을 고른다.

## Selenite를 쓴 조건에서 자료 읽기 과제 시간이 평균 36.3% 짧았다 {#도구가-찾아낸-기준과-사람이-모은-기준을-따로-평가했다}

저자들은 먼저 [표 2](#source-table-2)에서 10개 주제의 기준 추출 결과를 참조 목록과 비교했다. 도구가 제시한 기준 가운데 목록에 있는 비율인 **정밀도**는 평균 0.80이었다. 목록의 기준 가운데 도구가 찾아낸 비율인 **재현율**은 평균 0.95였다. 두 값의 평가 대상은 비교 기준을 찾아내는 기능이다.

별도의 사용성 실험에는 12명이 참여했다. 참가자들은 비교 조건보다 [평균 36.3% 짧은 시간](#source-reading-time)에 정해진 자료 읽기 과제를 마쳤다. 원문에서 확인할 수 있는 기준을 더 많이 모았고, 그 기준을 참조 목록과 비교했을 때 정밀도와 재현율도 더 높았다. 자유 탐색 사례에서는 사람들이 개요와 문단 표시를 오가며 여러 페이지를 읽었다. 실험이 보여 준 이득은 낯선 주제에서 살펴볼 기준을 찾고 모으는 과정에 해당한다.
