---
title: "AI가 한 데이터 분석을 점검하는 법 — 단계별과 작업 구간별 보기"
summary: "Kazemitabaar 등은 분석을 나누어 볼 수 있는 두 도구를 대화형 도구와 비교했다. 참가자가 느낀 통제와 실제 과제 수행을 따로 보고했다."
kind: literature
type: evidence
status: reviewed
created: 2026-12-11
updated: 2026-12-11
tags:
  subject: [interactive-ai]
  concept: [task-decomposition]
  purpose: [steer]
brief:
  columns: ["보기 방식", "언제 무엇을 살피는가"]
  rows:
    - ["대화형", "대화로 분석을 요청하고 답변과 결과를 살핀다."]
    - ["단계별", "작은 분석 단계마다 목표, 코드, 중간 결과를 살필 수 있다."]
    - ["작업 구간별", "목표와 가정, 전체 계획, 구현으로 나뉜 구간에서 개입한다."]
sources:
  - id: kazemitabaar-2024
    locations:
      - label: "§3 · 형성 연구"
        usedFor: "대화형 분석에서 검증과 방향 설정이 어려웠던 지점"
        page: 4
      - label: "§4.1.2–4.1.3 · Phasewise와 Stepwise"
        anchor: task-decomposition
        claims: [claim-main]
        usedFor: "대화형, 세부 과업별, 작업 국면별 인터페이스의 차이"
        page: 7
        pdfTop: 169
      - label: "§5.1–5.4 · User Evaluation"
        usedFor: "18명 비교 연구의 참가자와 과제 설계"
        page: 9
      - label: "§6.1–6.2 · 완료 성과와 통제감"
        anchor: completion
        usedFor: "완료 성과와 사용자 통제감의 차이"
        page: 11
        pdfTop: 426
      - label: "§6.3 · Verification"
        anchor: verification
        usedFor: "검증을 도운 지점과 힌트 사용 결과"
        page: 13
        pdfTop: 279
      - label: "§8.2 · System Limitations"
        usedFor: "수정 반영과 이전 수정 보존의 문제"
        page: 17
---

AI가 데이터 분석을 끝내도 사용자는 어떤 행을 골랐는지, 빠진 값은 어떻게 다뤘는지 알아야 결과를 확인할 수 있다. Kazemitabaar 등의 사전 조사에는 15명이 참여했다. 참가자들은 대화가 길어지면서 가정과 코드의 세부를 찾기 어려웠다고 보고했다. 저자들은 분석 도중 확인할 지점을 노출하는 두 도구를 만들었다.

## 어디에서 멈추고 확인하는가

단계별 도구는 작은 분석 단계에서, 작업 구간별 도구는 [목표·계획·구현 같은 큰 구간](#source-task-decomposition)에서 사용자가 개입하게 한다. [¶](#claim-main)

단계별 방식에서는 데이터를 거르는 기준이 맞는지 해당 단계의 코드와 중간 결과를 볼 수 있다. 작업 구간별 방식에서는 먼저 목표와 가정을 확인하고 계획을 검토한 뒤 구현으로 넘어간다. 두 방식에는 분석을 진행하는 곳 옆에서 코드나 가정을 질문할 수 있는 별도 대화도 있다.

## 참가자가 느낀 통제와 과제 성과

비교 연구에 참여한 18명은 도구를 사용해 정해진 시간 안에 분석의 문제를 고쳤다. 참가자들은 대화형 방식보다 두 도구에서 분석을 통제하고 검증하기 쉽다고 평가했다. 완료 시간과 힌트 사용 횟수의 차이는 통계적으로 뚜렷하지 않았다. [전체 108회 중 미완료가 7회](#source-completion)여서 연구진은 완료율을 통계적으로 비교할 사례가 부족하다고 밝혔다.

## 참가자가 실제로 확인한 단서

참가자들은 [코드와 중간에 나온 값](#source-verification)을 보고 의도한 계산이 수행됐는지 판단했다. 익숙하지 않은 코드는 별도 대화에서 설명을 요청했다. 저자들은 앞 단계의 수정이 뒤 단계에 반영될 때 사용자가 이미 고친 내용을 보존하는 문제도 언급했다. 연구가 직접 보여 준 것은 특정 분석 과제와 도구에서 참가자가 어디를 확인했고 어떻게 평가했는지다.
