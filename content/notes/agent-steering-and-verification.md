---
title: "검색 범위는 계획에서 정하고 계산 오류는 해당 단계에서 고치는 에이전트 화면 제안"
summary: "여러 단계의 방향을 바꾸는 가정은 계획에서, 특정 오류는 바로 그 결과가 나온 단계에서 확인하는 방식을 제안한다."
kind: research
type: synthesis
status: developing
created: 2026-12-11
updated: 2026-12-12
order: 2
tags:
  subject: [interactive-ai]
  concept: [task-decomposition, interaction-cost]
  purpose: [steer, verify]
brief:
  columns: ["확인할 순간", "화면에 보여 줄 것"]
  rows:
    - ["계획을 정할 때", "목표와 범위, 뒤 단계에 영향을 주는 가정"]
    - ["중간 결과를 볼 때", "의심되는 값과 그 값을 만든 입력·조작"]
    - ["수정한 뒤", "다시 계산한 부분과 그대로 남은 결정"]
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

에이전트가 문헌 비교를 대신하면, 사용자는 조사 방향이 맞는지와 중간에 읽은 수치가 정확한지를 모두 살펴야 한다. 매번 물으면 사용자가 할 일이 늘어난다. 마지막에만 보여 주면 오류의 출발점을 찾기 어렵다. 이 글은 판단의 영향 범위에 따라 확인할 곳을 정하는 방법을 제안한다.

## 자동 개입 비용, 분석 단계에서의 검증, AI 추천 전에 먼저 판단한 실험을 참고했다 {#문헌에서-가져온-단서}

Horvitz는 [실행·질의·대기](#source-dialog)를 고를 때 개입으로 얻는 이득과 주의를 끊는 비용을 따졌다. Kazemitabaar 등의 실험에서는 분석을 나눠 볼 수 있는 두 도구에서 참가자들이 [검증하기가 더 쉽다](#source-verification)고 평가했다. Buçinca 등은 조언을 보기 전 참가자의 행동을 바꾼 조건에서 [틀린 추천을 그대로 따르는 비율](#source-table-2)이 특정 과제에서 낮아졌다고 보고했다. [혼합 주도권 노트](../mixed-initiative-1999/#claim-main) · [과업 분해 노트](../interactive-task-decomposition-2024/#claim-main) · [인지적 강제 노트](../cognitive-forcing-2021/#claim-main)

## 검색에 넣을 논문의 범위는 계획에서 정하고 표를 잘못 읽은 값은 해당 단계에서 고친다 {#설계-제안}

여러 후속 작업의 방향을 바꾸는 가정은 계획에서 확인하고, 한 결과를 고칠 때는 그 결과가 나온 단계로 돌아가게 한다. [¶](#claim-steering-scope)

아직 정식으로 출판되지 않은 논문을 포함할지 정하면 검색 범위와 비교 대상이 함께 바뀐다. 이 가정과 그 파급 범위는 계획 화면에서 확인한다. 반면 한 논문의 표를 잘못 읽었다면 해당 표와 그 값을 사용한 비교 행을 띄운다. 사용자가 수정하면 다시 계산한 결과와 유지된 결정을 함께 보여 준다. 중요한 가정을 확인할 때는 사람이 잠정 판단을 먼저 적어 보는 절차도 비교해 볼 수 있다.

## 검증에서는 결과만 보기, 매 단계 확인, 중요한 가정만 확인하는 화면을 비교한다 {#검증할-가설}

결과만 보여 주는 화면, 매 단계 묻는 화면, 영향이 큰 가정에서 묻는 화면을 비교한다. 사용자가 방향에 영향을 주는 가정을 발견했는지, 실제 오류를 수정했는지, 수정 이후 얼마나 일을 다시 해야 했는지 기록한다. 체감 통제와 실제 수정 성공률을 따로 재면 어떤 방식이 편하게 느껴졌는지와 어떤 오류를 실제로 고쳤는지 함께 알 수 있다.
