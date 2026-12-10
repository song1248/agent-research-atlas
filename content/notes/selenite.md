---
title: Selenite는 탐색 지도를 어떻게 만드는가?
summary: 대안과 판단 기준을 구조화한 개요가 정보 탐색의 출발점이 되는 방식을 살펴본다.
type: evidence
status: developing
created: 2026-12-11
updated: 2026-12-11
tags:
  subject: [human-agent]
  concept: [sensemaking, representation]
  purpose: [understand, decide]
sources: [selenite-2024]
keywords: [Selenite, Information Space, 정보 공간]
---

## 연구에서 구현한 것

Selenite는 LLM을 사용해 주제의 대안과 판단 기준을 개요로 제시하고, 사용자가 관련 웹 정보를 탐색할 수 있게 했다. [¶](#claim-overview)

예컨대 소프트웨어를 선택할 때 대안과 평가 기준을 먼저 펼쳐 두면, 검색어가 아직 충분히 구체적이지 않아도 고려할 수 있는 기준부터 탐색할 수 있다.

## 연구 질문으로 옮기기

에이전트 결과 검토에서 개요를 제시한 뒤, 사용자가 각 기준의 출처와 적용 조건까지 확인할 수 있는지를 살펴본다. 기준 선택이 다음 탐색으로 이어지는 인터페이스를 설계할 수 있다.

## 한계와 후속 질문

생성된 개요에서 빠진 대안이나 기준이 있으면 탐색 경로 자체가 영향을 받는다. 개요에 후보 추가 기능을 제공할 때 중요한 누락을 발견하는 빈도가 달라지는지 검토할 수 있다.
