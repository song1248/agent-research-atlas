---
title: "연구 메모리에 주장과 원문 위치, 주장을 고친 이유를 함께 남기는 설계안"
summary: "다음에 같은 연구를 이어 갈 때 결론을 다시 검토할 수 있도록, 원문 근거와 당시 주장, 이후 결정의 연결을 남기는 방법을 제안한다."
kind: research
type: synthesis
status: developing
created: 2026-12-11
updated: 2026-12-12
order: 3
tags:
  subject: [interactive-ai, information-work]
  concept: [agent-memory, encodon, hypothesis-review]
  purpose: [verify, decide]
brief:
  columns: ["기록 단위", "남길 내용"]
  rows:
    - ["원문 근거", "문서와 위치, 실제로 확인한 내용과 조건"]
    - ["현재 주장", "어떤 근거에서 나온 판단인지와 어디까지 적용하는지"]
    - ["판단 변경", "누가 무엇을 바꿨는지, 이유와 이전 기록의 위치"]
sources:
  - id: russell-1993
    locations:
      - label: "p. 269 · 그림 1 · 실제 부품 기록"
        anchor: printer-record
        claims: [claim-memory-provenance]
        usedFor: "스키마와 자료를 채운 기록의 구분"
        page: 1
        pdfTop: 440
  - id: pirolli-card-2005
    locations:
      - label: "§2.2 · 그림 2"
        anchor: analysis-loop
        claims: [claim-memory-provenance]
        usedFor: "추출한 증거와 잠정 가설 사이의 되먹임"
        page: 3
        pdfTop: 51
  - id: park-2023
    locations:
      - label: "§4.1 · 최근성, 중요도, 관련성으로 인출"
        anchor: retrieval
        claims: [claim-memory-provenance]
        usedFor: "메모리 스트림, 최근성·중요도·관련성 기반 인출"
        page: 9
        pdfTop: 364
      - label: "§4.2 · 그림 7 · 성찰에 인용한 기억"
        anchor: reflection
        claims: [claim-memory-provenance]
        usedFor: "성찰을 만들 때 사용된 이전 메모리로 이어지는 포인터"
        page: 10
        pdfTop: 72
---

지난주에 “방법 A가 더 낫다”고 기록한 뒤 다른 조건의 실험을 발견했다고 하자. 다음에 조사를 열었을 때 이전 결론의 근거와 새 판단을 구분할 수 있어야 한다. 이 글에서 메모리는 사람이 다음 세션에서 근거를 찾아 판단을 이어 갈 수 있게 남기는 기록이다.

## 프린터 기록 틀, 분석가의 증거 파일, 에이전트의 기억 선택 기준을 참고했다 {#문헌에서-가져온-단서}

Russell 등의 사례는 [기록할 항목의 틀과 실제 기록](#source-printer-record)을 구분한다. Pirolli와 Card는 [원문에서 뽑은 증거와 잠정 가설](#source-analysis-loop)이 서로 영향을 주는 과정을 설명했다. Park 등의 사회 시뮬레이션에서는 지금 상황과 얼마나 관련 있는지, 마지막으로 읽은 지 얼마나 됐는지, 얼마나 중요한지로 [불러올 기록](#source-retrieval)을 골랐다. 경험을 바탕으로 해석을 만들 때는 [그 해석에 쓰인 기억의 위치](#source-reflection)도 남겼다. Park 등의 평가는 사회 시뮬레이션에서의 행동을 대상으로 했다. [기록 단위 노트](../sensemaking-representation/#claim-schema-and-encodon) · [증거와 가설 노트](../analyst-sensemaking-2005/#claim-main)

## 다음 세션에서 현재 주장과 함께 원문 근거와 이전 판단을 보여 준다 {#설계-제안}

연구 메모리는 주장을 원문 근거에 연결하고, 주장이 바뀌면 이전 판단과 바꾼 이유를 함께 찾을 수 있게 한다. [¶](#claim-memory-provenance)

작은 실험의 결과를 확인했다면 표의 위치, 참가자, 비교 조건을 기록한다. 주장을 쓸 때는 그 기록을 연결하고 적용 범위를 적는다. 나중에 사람이 “방법 A가 낫다”를 “이 실험 조건에서 A가 빨랐다”로 고쳤다면, 새 문구와 바꾼 이유를 적고 이전 기록을 가리킨다. 다음 세션에서는 현재 주장과 근거를 같이 보여 주고, 검색에 나온 예전 판단에는 바뀌기 전의 기록임을 표시한다.

## 검증에서는 예전 판단과 원문을 다시 찾는 시간과 정확도를 비교한다 {#검증할-가설}

같은 조사 기록을 한 문단 요약으로 남긴 경우와, 주장·근거·변경 이력을 연결해 남긴 경우를 비교한다. 다음 세션의 사용자가 이전 판단을 정확히 재현하는 데 걸린 시간, 찾아간 원문 위치의 정확도, 철회한 내용을 현재 결론으로 사용한 횟수를 잰다. 첫 세션에서 기록을 만드는 시간도 함께 재야 다시 검토할 때 얻은 이득을 판단할 수 있다.
