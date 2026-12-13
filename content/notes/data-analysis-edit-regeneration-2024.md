---
title: "AI 데이터 분석 도구에서 앞 가정을 다시 적용하면 뒤에서 손본 코드가 새 결과에 빠질 수 있다"
summary: "단계별·구간별 분석 도구의 수정 처리와, 분석 사본을 남겨도 최신 결과에서 수동 수정이 덮이는 문제를 설명한다."
kind: literature
type: evidence
status: reviewed
created: 2026-12-12
updated: 2026-12-13
order: 1
tags:
  parent: [interactive-task-decomposition-2024]
  subject: [interactive-ai]
  concept: [task-decomposition, correction]
  purpose: [steer, verify]
brief:
  columns: [구분, 요점]
  rows:
    - ["핵심 주장", "이전 분석을 사본으로 남기는 기능과 새로 생성한 코드에 사용자의 수정을 반영하는 기능은 별개다."]
    - ["예시", "맨 앞의 필터 조건을 고치면 마지막 집계 코드를 다시 만들면서 사람이 고친 집계 방식이 빠질 수 있다."]
    - ["원문 근거", "§4.1.6은 수정 제출과 버전 분기를, §6.2.5와 §8.2는 재생성을 피한 사례와 한계를 설명한다."]
    - ["적용 범위", "실험에 사용한 두 도구와 그 작동 방식에서 관찰된 문제다."]
examples:
  claim-regeneration:
    kind: "원문 사례"
    title: "참가자 P8이 앞 단계를 수정하기 전후"
    rows:
      - ["다시 생성하기 전", "P8은 뒤쪽 분석 구성 요소를 직접 고쳐 둔 상태였다."]
      - ["앞 단계 수정 후", "도구가 뒤쪽을 다시 생성하면서 P8의 수정이 사라졌다. 이전 분석의 사본이 남는 것과 최신본에 수정이 반영되는 것은 별개다."]
    refs: ["avoiding-regeneration", "managing-edits"]
sources:
  - id: kazemitabaar-2024
    locations:
      - label: "§4.1.6 · Managing Edits와 분석 사본"
        anchor: managing-edits
        usedFor: "수정 대기·제출과 제출 후 기존 버전의 보존"
        page: 7
        pdfTop: 435
      - label: "§6.2.5 · 참가자가 앞 단계의 수정을 피한 이유"
        anchor: avoiding-regeneration
        claims: [claim-regeneration]
        usedFor: "이미 바꾼 코드가 덮이거나 앞뒤 설명이 어긋나는 문제"
        page: 13
        pdfTop: 533
      - label: "§8.2 · 수정이 가정과 코드에 반영되는 범위"
        anchor: system-limits
        claims: [claim-regeneration]
        usedFor: "앞 단계에서 뒤 단계로의 재생성과 반대 방향의 불일치"
        page: 17
        pdfTop: 78
---

분석가가 결과를 확인하며 두 군데를 고쳤다고 하자. 먼저 마지막 집계 코드에서 평균을 중앙값으로 바꿨다. 그 뒤 맨 앞에 있던 ‘환불 거래를 제외한다’는 가정도 수정한다. Kazemitabaar 등의 도구는 앞부분의 새 가정을 넣어 후속 코드를 다시 만들 수 있었다. 여기서 질문은 사람이 이미 했던 집계 수정이 최신 분석에도 남는가이다.

## 화면에서 수정 내용을 제출하면 이전 분석은 별도 버전에서 열 수 있다 {#submitting-edits}

[수정 관리 방식](#source-managing-edits)에서 아직 제출하지 않은 변경은 되돌릴 수 있었다. 수정을 제출하면 다음 구성 요소를 생성하거나 뒤쪽 구성 요소를 다시 생성했다. 기존 결과가 있는 중간 단계에서 수정하면 이전 분석을 별도 버전인 **분기**로 남겼다. 맨 마지막 요소를 고칠 때는 뒤에 다시 만들 것이 없어서 새 분기를 만들지 않았다.

분기는 이전 분석을 다시 열어 사람이 이미 한 작업을 확인할 수 있게 한다. 예를 들어 기존 분기의 중앙값 코드를 두고, 새 분기의 코드가 무엇을 계산하는지 각각 볼 수 있다.

## 앞 단계에서 코드를 다시 만들면 뒤의 수동 수정이 최신 분석에 반영되지 않을 수 있다 {#what-can-be-overwritten}

실험 도구에서 앞 가정이나 코드를 고쳐 후속 단계를 다시 생성하면 사용자가 뒤에서 손본 코드가 새 분석에서 덮일 수 있었다. [¶](#claim-regeneration)

[참가자 관찰](#source-avoiding-regeneration)에는 앞 가정을 고쳤다가 이전 수정이 빠진 경우와, 그 일을 피하려고 앞부분을 그대로 둔 경우가 나왔다. 반대로 뒤에서 직접 코드를 바꾸면 앞에 쓰여 있는 가정이나 설명과 달라지는 문제가 있었다. 두 문제는 연결된 분석 단계를 고칠 때 **무엇이 다시 계산됐고 무엇이 그대로인지** 확인해야 하는 이유다.

## 수정 후에는 새 코드와 중간값을 보고 의도한 변화가 반영됐는지 확인한다 {#verification-after-edit}

논문의 [시스템 한계](#source-system-limits)는 사용자가 앞의 가정을 바꾸더라도 언어 모델이 그 변경을 코드에 빠뜨릴 수 있다고 적었다. 설명용 사례에서라면 환불 거래가 실제로 제외됐는지와, 집계가 여전히 중앙값인지 각각 확인해야 한다. 참가자 일부는 기존 변경을 유지하거나 다시 볼 부분을 표시해 달라는 요구도 밝혔다. 이는 저자들이 보고한 관찰과 요구이며, 수정의 양방향 전파를 검증한 결과는 별도로 다뤄야 한다.
