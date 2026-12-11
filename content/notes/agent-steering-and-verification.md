---
title: "에이전트 작업에서 방향을 바꿀 지점과 검증할 근거"
summary: "방향에 영향을 주는 가정은 국면에서 확인하고, 특정 결과의 오류는 관련 단계에서 고치는 인터페이스를 제안한다."
kind: research
type: synthesis
status: developing
created: 2026-12-11
updated: 2026-12-11
order: 2
tags:
  subject: [interactive-ai]
  concept: [task-decomposition, interaction-cost]
  purpose: [steer, verify]
brief:
  columns: ["개입 지점", "사용자가 확인할 것"]
  rows:
    - ["목표와 계획", "목표, 제약, 방향 선택을 가르는 가정"]
    - ["중간 결과", "의심되는 결과, 그 결과를 만든 입력과 조작"]
    - ["수정 이후", "다시 계산된 범위와 유지된 이전 결정"]
sources:
  - id: horvitz-1999
    locations:
      - label: "Dialog as an Option for Action · 개입 또는 질의"
        anchor: dialog
        claims: [claim-steering-scope]
        usedFor: "실행, 확인 질문, 대기를 선택하는 기대 이득"
        page: 6
        pdfTop: 350
  - id: kazemitabaar-2024
    locations:
      - label: "§4.1.2–4.1.3 · Phasewise와 Stepwise"
        claims: [claim-steering-scope]
        usedFor: "단계별과 국면별 도구의 개입 단위"
        page: 7
        pdfTop: 169
      - label: "§6.3 · Verification"
        anchor: verification
        usedFor: "검증에 사용한 단서와 참가자가 평가한 검증 난도"
        page: 13
        pdfTop: 279
  - id: bucinca-2021
    locations:
      - label: "§3.2.2 · Update 조건"
        claims: [claim-steering-scope]
        usedFor: "AI 추천 전에 독립 판단을 하는 Update 조건"
        page: 7
        pdfTop: 423
      - label: "§4.1 · 표 2"
        anchor: table-2
        usedFor: "AI 오답을 그대로 선택한 비율과 과업별 차이"
        page: 11
        pdfTop: 70
---

에이전트에게 문헌 비교를 맡기면 사용자는 중간에 조사 방향이 어긋났는지, 최종 결과가 믿을 만한지 판단해야 한다. 모든 단계에서 확인을 요구하면 검토가 길어진다. 결론만 보여 주면 잘못된 가정이 어디서 들어갔는지 찾기 어렵다. 이 노트는 방향 결정과 오류 수정을 서로 다른 위치에서 지원하는 설계를 제안한다.

## 문헌에서 가져온 단서

Horvitz는 의도와 개입의 비용에 따라 [실행·질의·대기를 고르는 모형](#source-dialog)을 설명했다. Kazemitabaar 등은 단계별·국면별 도구에서 [검증이 더 쉽다고 보고한 참가자 응답](#source-verification)을 얻었다. Buçinca 등은 [잘못된 조언을 따르는 정도](#source-table-2)가 조언을 보여 주는 방식에 따라 달라짐을 보였다. 각 연구는 개입 여부, 개입 단위, 독립 판단의 기회라는 서로 다른 질문을 다룬다. [개입의 판단](../mixed-initiative-1999/#claim-main) · [과업 분해](../interactive-task-decomposition-2024/#claim-main) · [인지적 강제](../cognitive-forcing-2021/#claim-main)

## 설계 제안

여러 후속 작업의 방향을 바꾸는 가정은 전체 계획에서 드러내고, 특정 결과의 오류는 그 결과를 만든 단계에서 고치게 한다. [¶](#claim-steering-scope)

예를 들어 조사 대상에 사전 출판 논문을 포함할지는 전체 검색 조건과 비교 집합을 바꾼다. 계획 화면에서 현재 가정과 영향 범위를 보여 주고 필요한 경우 사용자에게 확인을 받는다. 반면 한 논문의 표를 잘못 읽었다면, 해당 표와 그 값을 사용한 비교 행을 보여 주고 그 단계부터 수정한다. 사람이 정정을 확정하면 후속 결과 중 무엇이 갱신되는지 표시한다. 가정의 영향이 크고 의견이 갈릴 때는 사용자가 잠정 판단을 적은 뒤 에이전트 제안을 확인하는 흐름도 비교해 볼 수 있다.

## 검증할 가설

결과만 보여 주는 화면, 모든 단계에서 묻는 화면, 영향 범위에 따라 묻는 화면을 같은 과제로 비교한다. 방향을 바꾸는 가정의 발견률, 중간 오류를 고친 비율, 재작업 범위와 불필요한 개입 횟수를 기록한다. 사용자가 느낀 통제감과 실제 오류 수정의 성공도 따로 평가한다. 이 비교의 목표는 어떤 오류를 어느 위치에서 발견하고 고칠 수 있는지 확인하는 것이다.
