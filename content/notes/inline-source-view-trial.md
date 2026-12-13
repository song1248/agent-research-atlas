---
title: "본문에서 ‘그림 5’를 누르면 원문 272쪽을 오른쪽에서 바로 열도록 바꿨다"
summary: "참고 위치 목록에서 논문을 다시 찾던 흐름을 본문 링크와 원문 패널로 연결하고, 그림과 구절을 원하는 위치에서 여는지 확인한 기록이다."
kind: improvement
type: method
status: reviewed
created: 2026-12-12
updated: 2026-12-13
tags:
  subject: [research-practice]
  concept: [source-verification, external-cognition]
  purpose: [verify]
brief:
  columns: [구분, 요점]
  rows:
    - ["발견한 문제", "본문에서 그림 번호를 읽은 뒤 별도의 참고 위치를 찾아야 했다."]
    - ["바꾼 내용", "그림이나 구절을 누르면 같은 화면의 원문 패널에 그 위치를 연다."]
    - ["확인한 결과", "그림 4는 PDF 3쪽의 해당 위치, 그림 5는 PDF 4쪽 전체로 연결된다."]
comparisons:
  - id: inline-source
    title: "그림 5의 참고 위치를 찾는 방법"
    width: 2400
    height: 960
    before:
      image: comparisons/source-before.png
      revision: b4edb761e2e35aa2222d8f2a196e3a6a4580b5e7
      alt: "이전 학습 루프 노트에서는 본문의 그림 5가 일반 텍스트이고 아래 참고 목록에서 위치를 고른다."
      marks:
        - label: "본문의 ‘그림 5’는 일반 텍스트"
          box: [20.8, 6.3, 6.8, 4.3]
        - label: "글 아래 참고 목록의 272쪽 링크"
          box: [22.3, 83.2, 8.6, 4.6]
    after:
      image: comparisons/source-after.png
      revision: 0e0c289e613ed497c304bf8647c2492b1dcc4e9a
      alt: "현재 종합 노트의 그림 5 링크를 누르면 오른쪽 원문 창에 논문 272쪽 그림 5가 표시된다."
      marks:
        - label: "본문에서 그림 5를 직접 여는 링크"
          box: [1.4, 11, 56.5, 23.8]
        - label: "오른쪽 패널에 표시된 원문 272쪽과 PDF 4쪽"
          box: [60, 12, 37.3, 38.5]
examples:
  claim-inline-source:
    kind: "적용 기록"
    title: "프린터 노트에서 그림 4와 그림 5를 각각 누른다"
    situation: "같은 노트의 두 그림 링크는 같은 원문을 연다. 어떤 링크를 눌렀느냐에 따라 패널의 첫 위치가 달라진다."
    conditions: ["본문의 ‘그림 4’ 선택", "본문의 ‘그림 5’ 선택"]
    fields:
      - ["오른쪽에 열리는 위치", "인쇄본 271쪽 · PDF 3쪽", "인쇄본 272쪽 · PDF 4쪽"]
      - ["처음 보이는 범위", "기록 틀을 고치는 과정이 있는 그림 4 위치", "여러 과제의 진행 과정을 담은 그림 5가 실린 한 쪽 전체"]
    refs: ["figure-4-example", "figure-5-example", "inline-change"]
sources:
  - id: research-atlas-repository
    locations:
      - label: "b4edb76 · 문단을 눌러 해당 PDF 위치를 여는 변경"
        anchor: passage-change
        usedFor: "본문 문단과 PDF 페이지 안 위치를 먼저 연결한 변경"
        url: https://github.com/song1248/agent-research-atlas/commit/b4edb761e2e35aa2222d8f2a196e3a6a4580b5e7
      - label: "6d66d24 · 본문 속 그림과 인용 위치를 한 패널로 연결"
        anchor: inline-change
        claims: [claim-inline-source]
        usedFor: "그림, 표, 식, 구절의 각 링크가 정확한 위치를 여는 변경"
        url: https://github.com/song1248/agent-research-atlas/commit/6d66d2468bfb5c5735191a7863f2c0c7add59207
  - id: chromium-pdf-params
    locations:
      - label: "OpenPdfParamsParser · PDF 주소의 쪽과 맞춤 보기 해석"
        anchor: pdf-position
        usedFor: "현재 Chrome 뷰어에서 목적지를 어떻게 해석하는지 재검토"
  - id: russell-1993
    locations:
      - label: "p. 271 · 그림 4"
        anchor: figure-4-example
        usedFor: "쪽 안의 특정 위치를 여는 예"
        page: 3
        pdfTop: 82
      - label: "p. 272 · 그림 5"
        anchor: figure-5-example
        claims: [claim-inline-source]
        usedFor: "페이지 대부분을 차지하는 그림을 한 페이지로 여는 예"
        page: 4
        fitPage: true
  - id: scaife-rogers-1996
    locations:
      - label: "p. 188 · 외부 인지의 특징"
        anchor: external-representation
        usedFor: "주장과 원문 위치를 한 화면에 둔 설계를 사후 검토하는 관점"
        page: 4
        pdfTop: 591
---

## 본문의 그림 번호를 원문 위치와 직접 연결했다

처음에는 글 아래에서 참고 위치를 골랐다. [다음 변경](#source-passage-change)에서 문단과 참고 위치를 연결했지만, 이전 학습 루프 노트의 ‘그림 5’는 본문에서 눌러 열 수 없었다. [후속 변경](#source-inline-change)에서 그림·표·식·구절 각각에 링크를 달았다. 문단에 참고 위치가 여럿이면 패널에서 골라 보고, 본문에 그림 번호가 명시되어 있으면 그 번호로 원하는 그림을 바로 열 수 있게 했다.

[전후 화면](#comparison-inline-source)

본문의 그림 번호를 누르면 읽던 문단을 유지하면서 같은 화면의 오른쪽에 지정한 원문 위치를 연다. [¶](#claim-inline-source)

## 그림 4는 쪽 안의 위치로, 그림 5는 한 페이지 보기로 연다

Russell 등의 [그림 4](#source-figure-4-example)는 인쇄본 271쪽, PDF의 세 번째 페이지 안쪽에 있다. [그림 5](#source-figure-5-example)는 인쇄본 272쪽으로, PDF의 네 번째 페이지를 한 화면에 맞춰 열도록 지정했다. 이번 점검에서는 [Chromium의 PDF 주소 해석 코드](#source-pdf-position)도 확인했다. PDF 뷰어마다 세부 위치 이동은 다를 수 있으므로 패널에 인쇄본 쪽수와 원문 링크를 함께 둔다.

[외부 인지 문헌 노트](../external-cognition-1996/#claim-main)는 눈앞의 표현이 관계를 찾는 일을 일부 맡을 수 있다고 설명한다. 이를 이번에 적용해 본문 주장과 원문 위치 사이의 관계가 패널에서 보이는지를 점검했다. Chrome에서 그림 4와 5를 번갈아 열고, 다시 눌렀을 때 각각 지정한 목적지로 돌아오는지 확인했다.
