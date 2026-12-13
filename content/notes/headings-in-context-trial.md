---
title: "목차에서 결과를 찾을 수 있도록 Xerox 사례의 소제목에 비교 대상과 수치를 넣었다"
summary: "제목 검색 실험과 웹 접근성 지침을 참고하고, ‘더 많은 속성’이라는 제목이 실제로 무엇을 비교했는지 드러내도록 고친 사례다."
kind: improvement
type: method
status: reviewed
created: 2026-12-12
updated: 2026-12-13
tags:
  subject: [research-practice]
  concept: [editorial-method, task-abstraction]
  purpose: [verify]
brief:
  columns: [구분, 요점]
  rows:
    - ["참고한 자료", "설명문 검색에서 제목이 한 역할을 살핀 실험과 W3C의 제목 지침을 참고했다."]
    - ["바꾼 내용", "비교 대상과 결과의 크기를 소제목에 넣고, 팀이 추정한 값에는 ‘추정했다’를 붙였다."]
    - ["확인한 결과", "소제목에 무엇을 얼마나 비교했는지 드러나고 이전 목차 링크도 같은 절을 연다."]
comparisons:
  - id: headings
    title: "프린터 사례의 비교 결과를 설명하는 소제목"
    width: 1540
    height: 930
    before:
      image: comparisons/headings-before.png
      revision: af51f2386b2c39729bc5efd12823c35fce170d3d
      alt: "이전 프린터 사례에는 ‘한 번에 더 많은 속성을 비교할 수 있었다’고 쓰여 있다."
      marks:
        - label: "비교 대상과 기준이 빠진 소제목"
          box: [4.6, 3, 40, 6.1]
        - label: "어떤 순서를 얼마나 검토했는지 보이지 않는 소제목"
          box: [4.6, 43.2, 31.5, 6.5]
    after:
      image: comparisons/headings-after.png
      revision: 0e0c289e613ed497c304bf8647c2492b1dcc4e9a
      alt: "바뀐 프린터 사례는 부품 분류를 자동화한 뒤 비교한 속성 수가 이전의 2~3배였다고 제목에 쓴다."
      marks:
        - label: "부품 분류 자동화와 비교한 속성 수 2~3배"
          box: [4.6, 3, 81, 6.1]
        - label: "교육 순서 후보 약 10배와 팀의 추정이라는 표시"
          box: [4.6, 70.9, 89, 6.5]
examples:
  claim-blog-headings:
    kind: "적용 기록"
    title: "목차의 두 줄에서 관찰값과 팀의 추정을 구분할 수 있을까"
    situation: "프린터 교육 노트의 개정 전후 목차에서 두 소제목을 그대로 대조했다."
    conditions: ["개정 전 목차", "개정 후 목차"]
    fields:
      - ["비교한 속성 수", "한 번에 더 많은 속성을 비교할 수 있었다", "Xerox가 부품 분류를 자동화한 뒤 비교한 속성 수는 이전 교육 작업의 2~3배였다"]
      - ["검토한 교육 순서", "교육 순서도 더 많이 시험했다", "교육 순서 탐색 도구를 쓴 Xerox 팀은 이전보다 약 10배 많은 순서를 검토했다고 추정했다"]
    refs: ["printer-results", "teaching-sequence", "headings-commit"]
sources:
  - id: w3c-headings
    locations:
      - label: "WCAG 2.4.6 · Success Criterion과 Intent"
        anchor: heading-guidance
        claims: [claim-blog-headings]
        usedFor: "제목으로 절의 주제나 목적을 알 수 있어야 한다는 지침"
        url: https://www.w3.org/WAI/WCAG22/Understanding/headings-and-labels.html#intent
  - id: klusewitz-lorch-2000
    locations:
      - label: "초록 · 문서 탐색 과제와 제목 조건 비교"
        anchor: search-study
        usedFor: "제목의 정보와 문서에 대한 익숙함이 페이지를 살피는 방식에 미친 영향"
  - id: russell-1993
    locations:
      - label: "p. 273 · Anytime Algorithms"
        anchor: printer-results
        claims: [claim-blog-headings]
        usedFor: "부품 군집화에서 비교한 속성 수를 대조"
        page: 5
        pdfTop: 350
      - label: "p. 274 · Example 2와 그림 6"
        anchor: teaching-sequence
        claims: [claim-blog-headings]
        usedFor: "교육 순서 후보 수의 배수와 팀의 추정 여부를 확인"
        page: 6
        pdfTop: 160
  - id: brehmer-munzner-2013
    locations:
      - label: "§3.1–3.3 · Why, How, What"
        anchor: editorial-task
        usedFor: "목차에서 무엇을 찾고 첫 문단에서 무엇을 확인하는지 나눠 점검하는 데 적용"
        page: 4
  - id: research-atlas-repository
    locations:
      - label: "b38a5fb · 제목과 소제목 작성 기준을 추가한 변경"
        anchor: headings-commit
        claims: [claim-blog-headings]
        usedFor: "당시 참고 자료와 실제 소제목 개정 내역 확인"
        url: https://github.com/song1248/agent-research-atlas/commit/b38a5fb9f8047fa8745e4801179c000b0c38fdca
---

## ‘더 많은 속성’이라는 제목에 비교 대상과 실제 배수를 넣었다

제목을 처음 바꿀 때 [W3C 지침](#source-heading-guidance)에서 절의 주제나 목적을 제목에 드러내라는 기준을 가져왔다. [Klusewitz와 Lorch의 실험](#source-search-study)에서는 대학생이 설명문에서 질문의 답을 찾을 때, 제목에 담긴 정보와 문서에 대한 익숙함에 따라 선택한 페이지를 살피는 방식이 달라졌다. 블로그에서는 목차를 훑는 독자가 글을 열기 전에 원하는 대목인지 판단할 수 있게 이 기준을 적용했다. [당시 변경 기록](#source-headings-commit)

프린터 사례의 이전 소제목은 “한 번에 더 많은 속성을 비교할 수 있었다”였다. ‘속성’이 무엇이고 어느 작업과 비교했는지 알려면 아래 문단까지 읽어야 했다. [원문 사례](#source-printer-results)를 대조한 뒤 소제목에 Xerox 팀의 부품 분류 자동화와 이전 교육 작업 대비 2~3배라는 결과를 넣었다. [교육 순서 후보](#source-teaching-sequence)의 약 10배는 팀이 추정한 값이어서 소제목에도 ‘추정했다’를 넣었다.

[전후 화면](#comparison-headings)

비교 결과를 넣는 소제목에는 무엇을 비교했는지 적고, 원문이 추정한 수치는 제목에서도 추정임을 밝힌다. [¶](#claim-blog-headings)

## 목차에서 원하는 절을 고른 뒤 첫 문단에서 예상한 결론을 확인한다

[Brehmer와 Munzner의 문헌 노트](../visualization-tasks-2013/#claim-main)에 나온 목적과 조작의 구분을 이번 점검에 적용했다. 독자의 목적은 비교 결과를 찾는 것이고, 조작은 목차에서 해당 절을 고르는 일이다. 이 구분을 쓰면 제목에 먼저 담아야 할 정보가 보인다. 이번에는 두 버전을 열어 소제목과 근거 문단을 대조하고 [기존 주소가 같은 소제목을 여는지](../sensemaking-printer-case/#한-번에-더-많은-속성을-비교할-수-있었다) 확인했다. 독자가 더 빨리 찾는지는 별도 읽기 검토의 질문으로 남아 있다.
