---
title: 어떤 문제를 조사했고 무엇을 알게 됐는지 한 문장으로 적는다
summary: 어떤 작업에서 문제를 발견했고, 어떤 자료를 보고 어디까지 확인했는지 적는다.
kind: improvement
type: method
status: seed
created: YYYY-MM-DD
updated: YYYY-MM-DD
tags:
  subject: [research-practice]
  concept: [editorial-method]
  purpose: [verify]
brief:
  columns: [구분, 요점]
  rows:
    - [발견한 문제, 피드백이나 작업 기록에서 발견한 구체적 문제]
    - [참고한 방법, 출처와 이 문제에 참고한 이유]
    - [확인한 결과, 실제로 다시 확인한 것]
    - [다음 점검, 다음 편집에 검증할 질문]
examples:
  claim-review-rule:
    kind: 설계 예시
    title: 자료 목록에 조회 시점을 넣으면 인용수의 기준일이 보인다
    situation: 논문의 인용수가 나중에 달라졌다고 가정하고 같은 자료 항목의 두 표기안을 비교한다.
    conditions: [숫자만 표시, 조회 기록도 표시]
    fields:
      - [목록에 보이는 값, 128회, 128회]
      - [집계처와 확인일, null, Crossref · 2026-12-11]
    refs: [change]
sources:
  - id: research-atlas-repository
    locations:
      - label: 바꾸기 전 파일 또는 변경 내용
        anchor: change
        usedFor: 개정 전후에 확인할 수 있는 근거
        url: https://github.com/song1248/agent-research-atlas
        claims: [claim-review-rule]
---

## 기존 작업에서 독자가 어디에서 막혔는지 설명한다 {#problem}

기존 글, 독자 과업 또는 참고할 자료의 위치와 질문을 적는다.

## 자료를 대조해 알아낸 점이나 시도한 방법을 설명한다 {#revision}

조사한 내용과 판단 이유를 설명하고 [당시 기록](#source-change)을 연결한다. 변경을 소개할 때는 `comparisons`에 실제 이전·이후 화면과 표시 위치를 등록하고, 설명 문단 바로 아래에 빈 줄과 함께 `[전후 화면](#comparison-항목-id)`를 적는다. [¶](#claim-review-rule)

## 확인한 결과와 다음에 살펴볼 질문을 남긴다 {#verification}

조사만 했다면 자료가 뒷받침하는 범위를, 적용했다면 실제 관찰한 결과를 적는다. 근거가 된 노트의 문장과 남은 질문을 연결한다.
