---
title: "연구 에이전트의 메모리 — 근거 출처와 판단 변경 이력"
summary: "다음 세션에서 판단을 검토하고 수정할 수 있도록 관찰, 주장, 결정과 변경 이력을 기록하는 방법을 제안한다."
kind: research
type: synthesis
status: developing
created: 2026-12-11
updated: 2026-12-11
order: 3
tags:
  subject: [interactive-ai, information-work]
  concept: [agent-memory, encodon, hypothesis-review]
  purpose: [verify, decide]
brief:
  columns: ["기록 단위", "남길 정보"]
  rows:
    - ["원문 관찰", "문서와 정확한 위치, 확인한 내용과 조건"]
    - ["현재 주장", "근거 관찰에 대한 링크, 적용 범위와 확인 상태"]
    - ["사람의 결정", "선택과 이유, 대체한 버전, 다시 검토할 조건"]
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

연구 에이전트가 세션을 바꾸어 같은 조사를 이어받으면 이전 결론과 함께 그 결론이 나온 기준을 찾아야 한다. 근거로 삼은 논문의 실험 조건이 달랐거나, 사용자가 그 근거를 뒤에 기각했다면 요약 한 줄을 다시 읽는 것만으로는 작업을 이어가기 어렵다. 여기서 다루는 메모리는 이어서 조사할 사람이 이전 판단을 재검토할 수 있는 기록이다.

## 문헌에서 가져온 단서

Russell 등의 [스키마와 엔코돈](#source-printer-record)은 필요한 속성의 틀과 실제 기록을 나눈다. Pirolli와 Card는 원문에서 [추출한 증거와 잠정 가설](#source-analysis-loop)을 각각 다루고 그 사이의 되먹임을 묘사했다. Park 등의 Generative Agents에서는 여러 경험을 메모리 스트림에 저장하고 [관련성·최근성·중요도로 불러온다](#source-retrieval). 상위 수준의 성찰에는 [이를 만든 기억의 포인터](#source-reflection)가 남는다. Park 등의 평가는 사회적 시뮬레이션을 다루며, 이 노트에서 제안하는 사람의 정정 기록과 재검토 성과는 별도로 검증해야 한다. [기록 단위](../sensemaking-representation/#claim-schema-and-encodon) · [증거와 가설](../analyst-sensemaking-2005/#claim-main)

## 설계 제안

연구 메모리는 주장과 원문 관찰을 연결하고, 주장이 바뀌면 이전 판단과 바꾼 이유도 함께 찾을 수 있게 한다. [¶](#claim-memory-provenance)

원문 관찰에는 문서 식별자와 절·페이지·그림, 확인한 내용을 남긴다. 주장은 그 관찰을 근거로 연결하고 적용 조건을 붙인다. 예를 들어 작은 실험에서 확인된 결과를 일반화한 주장이라면 사용자가 적용 범위를 좁힐 수 있다. 결정 기록에는 어떤 범위를 채택했는지와 그 이유를 남기고 이전 주장을 가리킨다. 새로 들어온 상충 근거는 별도 관찰로 붙인다. 다음 세션에서 주장을 불러올 때는 최신 상태와 연결된 원문을 함께 제시하고, 대체된 판단이나 반대 근거가 검색된 경우 그 상태도 드러낸다.

## 검증할 가설

연구 기록을 요약으로만 남긴 조건과 주장·근거·수정 이력을 연결한 조건을 비교한다. 이전 결정을 재현하는 데 걸린 시간, 원문 위치의 정확도, 철회한 판단을 현재 판단으로 잘못 사용한 횟수를 잰다. 기록과 검토에는 시간이 추가로 들므로 첫 세션의 기록 비용과 다음 세션의 재검증 비용을 함께 측정한다.
