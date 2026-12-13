---
title: "연구 노트를 고칠 때는 독자가 막힌 지점과 수정 이유를 이전 글과 함께 남긴다"
summary: "프린터 사례의 모호한 소제목과 첫 문헌에 몰렸던 세부 노트가 어떤 피드백을 받아 어떻게 바뀌었는지 기록한다."
kind: improvement
type: method
status: reviewed
created: 2026-12-12
updated: 2026-12-13
tags:
  subject: [research-practice]
  concept: [editorial-method, agent-memory]
  purpose: [verify]
brief:
  columns: [구분, 요점]
  rows:
    - ["발견한 문제", "프린터 사례의 소제목에는 비교 대상과 결과가 빠졌고, 첫 문헌에만 세부 노트가 몰렸다."]
    - ["바꾼 기준", "제목에 대상·조건·결론을 드러내고, 문헌이 답하는 질문에 따라 기존 글을 합치거나 세부 노트를 만든다."]
    - ["확인한 결과", "이전 제목과 새 제목을 커밋에서 비교할 수 있고, 통합 전 주소에서 새 글의 해당 문단으로 이동할 수 있다."]
    - ["다음 점검", "목차만 먼저 읽고 나서 본문을 열어, 예상한 내용과 실제 주장 및 근거가 일치하는지 확인한다."]
comparisons:
  - id: headings
    title: "비교 결과를 설명하는 소제목"
    width: 1540
    height: 930
    before:
      image: comparisons/headings-before.png
      revision: af51f2386b2c39729bc5efd12823c35fce170d3d
      alt: "이전 소제목은 무엇을 비교했는지 없이 더 많은 속성을 비교할 수 있었다고 적었다."
      marks:
        - label: "비교 대상과 기준이 빠진 소제목"
          box: [4.6, 3, 40, 6.1]
        - label: "어떤 순서를 얼마나 검토했는지 보이지 않는 소제목"
          box: [4.6, 43.2, 31.5, 6.5]
    after:
      image: comparisons/headings-after.png
      revision: 0e0c289e613ed497c304bf8647c2492b1dcc4e9a
      alt: "새 소제목은 부품 분류 자동화와 이전 작업 대비 2~3배라는 결과를 적었다."
      marks:
        - label: "부품 분류 자동화와 비교한 속성 수 2~3배"
          box: [4.6, 3, 81, 6.1]
        - label: "교육 순서 후보 약 10배와 팀의 추정이라는 표시"
          box: [4.6, 70.9, 89, 6.5]
  - id: grouping
    title: "1993년 종합 노트의 세부 노트 목록"
    width: 1540
    height: 950
    before:
      image: comparisons/grouping-before.png
      revision: b38a5fb9f8047fa8745e4801179c000b0c38fdca
      alt: "종합 노트 아래에 학습 루프, 단발 과제, 반복 과제, 노트북 검색 등이 포함된 세부 노트 여섯 편이 보인다."
      marks:
        - label: "학습 루프와 노트북 검색 등을 포함한 세부 노트 여섯 편"
          box: [4.7, 3, 87, 78]
    after:
      image: comparisons/grouping-after.png
      revision: 0e0c289e613ed497c304bf8647c2492b1dcc4e9a
      alt: "정리 이후에는 프린터 기록 틀, 프린터 교육 사례, 단발과 반복 과제를 묶은 세부 노트 세 편이 보인다."
      marks:
        - label: "중복을 합쳐 세 편으로 정리한 세부 노트"
          box: [4.7, 3, 84, 44.5]
sources:
  - id: research-atlas-repository
    locations:
      - label: "2026-12-11 · 제목을 바꾸기 전 프린터 사례"
        anchor: before-headlines
        claims: [claim-editorial-review]
        usedFor: "비교 대상이나 수치가 제목에 드러나지 않았던 실제 예"
        url: https://github.com/song1248/agent-research-atlas/blob/af51f2386b2c39729bc5efd12823c35fce170d3d/content/notes/sensemaking-printer-case.md
      - label: "2026-12-12 · 맥락과 결과를 넣은 제목 개정"
        anchor: title-revision
        claims: [claim-editorial-review]
        usedFor: "21편의 제목과 본문 소제목을 고친 변경 내역"
        url: https://github.com/song1248/agent-research-atlas/commit/b38a5fb9f8047fa8745e4801179c000b0c38fdca
      - label: "2026-12-12 · 독립된 질문을 기준으로 노트 재구성"
        anchor: scope-revision
        claims: [claim-editorial-review]
        usedFor: "세 노트의 통합 경로와 네 세부 노트를 추가한 변경 내역"
        url: https://github.com/song1248/agent-research-atlas/commit/f023d2bb1d0f8121656f0ab8aa2da43e2cd6de00
---

같은 노트를 여러 번 고친 뒤에도 이전 독자가 어디에서 막혔는지 알 수 있어야 다음 편집에 쓸 기준이 남는다. 이 기록은 이 블로그에서 받은 피드백 두 가지를 실제 변경과 연결한다.

## 비교 대상이 빠진 제목에는 누가 무엇을 얼마나 비교했는지 넣었다 {#headlines}

[이전 프린터 사례](#source-before-headlines)에는 “한 번에 더 많은 속성을 비교할 수 있었다”는 소제목이 있었다. 목차만 보면 어떤 속성인지, 누가 비교했는지, 얼마나 범위가 넓어졌는지 알기 어려웠다. 본문을 다시 읽고 “Xerox가 부품 분류를 자동화한 뒤 비교한 속성 수는 이전 교육 작업의 2~3배였다”로 바꿨다. 교육 순서 후보 수처럼 팀이 추정한 값에는 제목에도 ‘추정했다’를 넣었다. [제목 개정 기록](#source-title-revision)에서 두 종류의 표현을 확인할 수 있다. [제목 작성에 참고한 자료](../headings-in-context-trial/#claim-blog-headings)

[전후 화면](#comparison-headings)

## 한 문헌 안에서 같은 질문을 되풀이한 글은 함께 읽을 수 있도록 묶었다 {#note-scope}

처음에는 1993년 논문을 일곱 편으로 풀어 쓰고, 이후 문헌에는 대표 글을 한 편씩 추가했다. 그 결과 노트북 검색 사례는 종합 글과 세부 글에 반복됐고, 다른 논문을 읽는 독자는 별도로 살펴볼 만한 평가 절차를 짧은 문단으로만 만날 수 있었다.

[재구성 기록](#source-scope-revision)에서 노트북 사례는 종합 글에 합쳤고, 프린터 기록 양식과 양식을 고치는 과정도 한 글에 모았다. 반대로 도구가 기준을 찾는 능력과 사람이 기준을 수집하는 능력을 어떻게 재었는지는 [Selenite 평가 노트](../selenite-evaluation-2024/#claim-two-evaluations)에 별도로 풀었다. [통합 전 노트북 글](../sensemaking-retrieval/)에서는 당시 본문을 읽고 통합된 문단으로 이동할 수 있다.

[전후 화면](#comparison-grouping)

## 다음 편집에서도 발견한 문제와 수정 이유를 당시 버전에 연결한다 {#repeatable-review}

블로그의 작성 방식을 바꿀 때는 독자가 막힌 지점, 바꾼 이유, 이전 버전과 확인한 결과를 함께 남긴다. [¶](#claim-editorial-review)

이번에 확인한 것은 제목이 공개 목록과 목차에 반영됐는지, 통합 전 주소와 원문 링크가 동작하는지였다. 독자가 더 잘 이해하는지는 다음 검토에서 제목만 보여 준 뒤 무엇을 설명하는 절인지 먼저 말해 보게 하고, 실제 글과 비교해 확인할 질문으로 남겼다.
