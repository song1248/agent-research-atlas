---
title: "본문을 드래그해 단 중요 표시와 댓글을 다시 열면 선택한 구절을 찾을 수 있다"
summary: "Hypothesis와 Recogito의 조작 흐름, W3C의 구절 지정 방식을 참고해 개인 주석과 원문 위치를 함께 연결한 기록이다."
kind: improvement
type: method
status: reviewed
created: 2026-12-12
updated: 2026-12-13
tags:
  subject: [research-practice]
  concept: [reading-annotations, agent-memory]
  purpose: [verify]
brief:
  columns: [구분, 요점]
  rows:
    - ["참고한 자료", "Hypothesis와 Recogito의 선택·주석 흐름, W3C의 Text Quote Selector"]
    - ["바꾼 내용", "선택한 부분과 앞뒤 문맥을 저장하고, 읽기 도구에서 주석을 눌러 해당 구절로 이동하게 했다."]
    - ["확인한 결과", "새로고침 뒤 같은 브라우저에서 저장한 표시와 댓글을 다시 찾아 열었다."]
comparisons:
  - id: passage-annotation
    title: "의미 형성 노트의 첫 주장에 남긴 읽기 주석"
    width: 2880
    height: 990
    before:
      image: comparisons/annotation-before.png
      revision: c48d280ca731e41b8eb5cc5f82a5001cd897a0ba
      alt: "이전 버전에서 문장 일부를 마우스로 선택한 상태다."
      marks:
        - label: "브라우저에서 선택한 구절"
          box: [25.5, 20, 21.3, 6.4]
    after:
      image: comparisons/annotation-after.png
      revision: 0e0c289e613ed497c304bf8647c2492b1dcc4e9a
      alt: "노란 중요 표시가 남아 있고, 오른쪽 내 주석에 대응하는 인용문과 예시 댓글이 보인다."
      marks:
        - label: "다시 열어도 남은 중요 표시"
          box: [2.35, 20, 21.5, 6.4]
        - label: "오른쪽에 저장한 인용문과 예시 댓글"
          box: [59.9, 20, 36, 21.9]
examples:
  claim-passage-annotation:
    kind: "설명용 예시"
    title: "앞에 문장을 한 줄 넣어도 같은 중요 표시를 찾을 수 있을까"
    situation: "독자가 ‘기록 틀을 고친다’를 선택해 메모를 달았다고 하자. 저장한 구절과 앞뒤 문맥은 같고, 새 버전에서 글자 위치만 밀렸다."
    conditions: ["메모를 달았을 때", "새 문장이 앞에 들어간 뒤"]
    fields:
      - ["문단", "자료를 읽고 기록 틀을 고친다.", "먼저 표를 연다. 자료를 읽고 기록 틀을 고친다."]
      - ["저장한 선택 구절", "기록 틀을 고친다", "기록 틀을 고친다"]
      - ["주석을 붙이는 단서", "저장한 위치의 구절과 문맥이 일치한다.", "위치는 밀렸지만, 같은 구절 앞에 ‘자료를 읽고’가 남아 있어 다시 찾을 수 있다."]
    refs: ["quote-selector", "anchor-recovery"]
sources:
  - id: hypothesis-annotations
    locations:
      - label: "Taking notes · Creating notes"
        anchor: hypothesis-flow
        usedFor: "선택한 텍스트 가까이에서 표시와 주석을 고르고 옆에서 확인하는 흐름"
        url: https://web.hypothes.is/help/annotation-basics-in-the-hypothesis-web-app/#creating-notes
  - id: recogito-text-annotator
    locations:
      - label: "공개 저장소 · README의 Quick Start"
        anchor: recogito-flow
        usedFor: "웹 텍스트에서 범위를 지정하고 주석을 다는 도구의 구조"
        url: https://github.com/recogito/text-annotator-js#quick-start
  - id: w3c-annotation-model
    locations:
      - label: "§4.2.4 Text Quote Selector · §4.2.5 Text Position Selector"
        anchor: quote-selector
        claims: [claim-passage-annotation]
        usedFor: "선택한 텍스트와 앞뒤 문맥을 보관해 다시 찾는 방법과 위치 방식의 제약"
        url: https://www.w3.org/TR/annotation-model/#text-quote-selector
  - id: research-atlas-repository
    locations:
      - label: "63c7dd7 · 문장 주석과 읽기 도구를 추가한 변경"
        anchor: reader-commit
        usedFor: "당시 참고한 도구, 주석 UI와 공개 댓글 연결 확인"
        url: https://github.com/song1248/agent-research-atlas/commit/63c7dd7e2db497a848e8999ce3a2ff842ecf2efa
      - label: "reading-anchor.ts · 현재 구절을 저장하고 다시 맞추는 코드"
        anchor: anchor-recovery
        claims: [claim-passage-annotation]
        usedFor: "원래 위치와 앞뒤 문맥을 대조하고 모호한 위치를 남기는 로직 확인"
        url: https://github.com/song1248/agent-research-atlas/blob/0e0c289e613ed497c304bf8647c2492b1dcc4e9a/src/lib/reading-anchor.ts#L26-L46
  - id: pirolli-card-2005
    locations:
      - label: "그림 2 · 증거와 설명을 오가며 바꾸는 과정"
        anchor: evidence-hypotheses
        usedFor: "인용한 구절과 독자의 잠정 해석을 같은 카드에서 구분해 읽는 데 적용"
        page: 3
        pdfTop: 51
---

## 선택한 구절과 내 댓글을 오른쪽에서 함께 보도록 했다

[Hypothesis](#source-hypothesis-flow)와 [Recogito](#source-recogito-flow)는 읽던 텍스트를 선택하고 그 위치에 주석을 붙이는 흐름의 참고 사례였다. [당시 변경](#source-reader-commit)에서는 선택 영역 옆에 **중요 표시**와 **내 댓글** 메뉴를 붙였다. 개인 주석은 브라우저에 저장되고, **공개 댓글**을 선택하면 별도 탭에서 Hypothesis가 열린다.

[전후 화면](#comparison-passage-annotation)

## 글이 옮겨져도 구절과 앞뒤 문맥을 이용해 주석 위치를 다시 찾는다

문장 주석은 선택한 구절과 앞뒤 문맥을 기록하고, 다시 읽을 때 그 정보와 원래 위치를 대조해 해당 구절을 찾는다. [¶](#claim-passage-annotation)

[W3C의 구절 지정 방식](#source-quote-selector)을 참고해 선택 부분과 앞뒤 문자를 저장하고, 원래 글에서의 위치도 단서로 남겼다. [현재 코드](#source-anchor-recovery)는 같은 구절이 여러 곳에 나오면 문맥이 더 잘 맞는 곳을 고른다. 문장이 사라지거나 어느 곳인지 가리기 어려울 때는 주석 카드에 찾지 못했다고 표시한다.

[정보 분석 문헌 노트](../analyst-sensemaking-2005/#claim-main)는 증거를 보면 잠정적인 설명이 바뀔 수 있다고 정리한다. 이번 검토에서는 그 구분을 적용해 독자의 댓글 위에 댓글의 대상이 된 구절을 표시했는지 확인했다. 화면의 예시는 블로그 설명에 남긴 개인 메모다. 같은 브라우저에서 페이지를 다시 열어 중요 표시와 댓글이 남고, 인용문을 눌러 본문으로 돌아갈 수 있는지 점검했다.
