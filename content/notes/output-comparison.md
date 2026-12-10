---
title: 여러 에이전트 결과의 차이를 어떻게 드러낼까?
summary: 공통점과 차이를 화면에 드러내고, 표현이 검증할 가치가 있는 차이까지 전달하는지 묻는다.
type: evidence
status: developing
created: 2026-12-11
updated: 2026-12-11
tags:
  subject: [human-agent]
  concept: [result-comparison, sensemaking]
  purpose: [compare, verify]
sources: [gero-2024]
keywords: [LLM Outputs at Scale, Positional Diction Clustering, 결과 비교]
---

## 연구에서 구현한 것

Gero 등의 연구는 여러 LLM 답변에서 표현상의 반복과 차이를 찾아 시각적으로 비교할 수 있는 인터페이스를 탐색했다. [¶](#claim-comparison)

연구진은 서로 다른 텍스트 분석 기법과 렌더링을 조합했다. 단어의 고유성, 일치, 표현 위치 등을 사용하면 사람이 여러 답변을 동시에 검토할 때 읽기 시작할 지점을 찾는 데 도움이 될 수 있다.

## 응용할 때 구분할 것

표현이 동일한 답변들이 같은 근거와 가정을 공유하는지 확인한다. 예를 들어 여러 후보가 같은 결론을 내리더라도 하나는 실측을, 다른 하나는 추정을 근거로 삼을 수 있다.

## 검증할 질문

텍스트 차이, 근거 유형, 비교 기준을 각각 표시한 조건에서 참가자가 중요한 불일치를 얼마나 잘 발견하고 설명하는지 비교한다.
