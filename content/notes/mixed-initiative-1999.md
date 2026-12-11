---
title: "혼합 주도권 — 시스템이 먼저 실행할지, 물을지, 기다릴지"
summary: "Horvitz는 사용자의 의도와 잘못 개입했을 때의 비용을 고려해 자동 지원의 범위와 시점을 정하는 원칙을 제안했다."
kind: literature
type: principle
status: reviewed
created: 2026-12-11
updated: 2026-12-11
tags:
  subject: [interactive-ai]
  concept: [interaction-cost]
  purpose: [steer]
brief:
  columns: ["선택", "일정 도구에서 하는 일"]
  rows:
    - ["실행", "관련 달력을 보여 주거나 일정 초안을 준비한다."]
    - ["질의", "일정을 잡으려는 것인지 사용자에게 짧게 묻는다."]
    - ["대기", "사용자가 직접 요청할 때까지 기다린다."]
sources:
  - id: horvitz-1999
    locations:
      - label: "LookOut 사례 · 그림 1–3"
        usedFor: "일정 초안, 직접 호출, 주간 일정 표시와 거절·수정"
        page: 2
      - label: "Dialog as an Option for Action · 질의의 기대 효용"
        anchor: dialog
        claims: [claim-main]
        usedFor: "의도 확률과 실행, 질의, 대기의 기대 이득"
        page: 6
        pdfTop: 350
      - label: "User Attention and the Timing of Service · 그림 7"
        usedFor: "사용자의 주의 상태와 개입 시점"
        page: 7
      - label: "그림 4 · 실행과 대기의 기대 효용"
        anchor: figure-4
        usedFor: "의도 확률에 따른 행동의 이득"
        page: 5
        pdfTop: 532
      - label: "그림 5 · 오개입 비용이 달라질 때"
        anchor: figure-5
        usedFor: "의도 추정과 개입 비용이 바꾸는 판단 기준"
        page: 6
        pdfTop: 52
      - label: "그림 6 · 질의를 포함한 선택"
        anchor: figure-6
        usedFor: "실행·질의·대기의 예상 효용"
        page: 7
        pdfTop: 52
---

메일에 날짜가 있다고 해서 매번 일정 창을 띄우면 사용자의 일이 끊길 수 있다. 필요한 순간에 달력이나 초안을 미리 준비하면 시간을 아낄 수 있다. Horvitz는 사람이 직접 조작하는 기능과 시스템이 먼저 도와주는 기능을 함께 설계하는 문제를 **혼합 주도권**이라고 설명한다.

## 의도에 대한 확률과 각 행동의 비용

실행할지, 물을지, 기다릴지는 사용자가 지원을 원할 가능성과 각 행동에서 예상되는 이득과 비용에 달려 있다. [¶](#claim-main)

일정 초안을 미리 준비해도 쉽게 거절할 수 있다면, 추정이 틀렸을 때 생기는 손해가 작을 수 있다. 지원이 잘못됐을 때 되돌리기 어렵다면 [짧게 묻는 행동](#source-dialog)의 가치가 커진다. 질문 자체가 집중을 끊는 비용도 있다. [그림 4](#source-figure-4)는 실행과 대기에 따른 기대 이득을, [그림 5](#source-figure-5)는 틀린 개입의 비용이 달라질 때 판단 기준이 움직이는 모습을, [그림 6](#source-figure-6)은 물어보는 선택을 추가한 모형을 보여 준다.

## 일정 도구 LookOut이 한 일

LookOut은 메일 제목과 본문 등을 읽고, 사용자가 달력을 보거나 약속을 잡으려는 것인지 추정했다. 필요하다고 봤을 때 관련 날짜의 달력을 보여 주거나 수정할 수 있는 일정 초안을 마련했다. 의도를 더 알아야 할 때는 물었고, 개입을 미룬 경우 사용자가 도구를 직접 불러올 수 있었다. 원문은 대화 상자와 음성으로 묻는 방식도 설명한다.

## 같은 지원도 시점에 따라 가치가 달라진다

사용자가 집중 중이라면 조금 뒤에 제안해도 도움이 되는 지원을 미룰 수 있다. 지금 처리해야 이득이 큰 요청은 지연에 따른 손해를 따져야 한다. 저자는 이 원칙을 판단 모형과 LookOut의 설계 사례로 설명했다. 글의 초점은 추정이 빗나갈 수 있는 상황에서 개입 범위와 시점을 어떻게 정할지에 있다.
