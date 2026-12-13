---
title: "연구 노트를 고칠 때는 독자가 막힌 지점과 수정 이유를 이전 글과 함께 남긴다"
summary: "제목에서 비교 대상을 찾기 어려웠던 사례, 세부 글이 한 문헌에 몰렸던 사례, 블로그 개선 글의 두 유형을 구분하기 어려웠던 사례를 이전 화면과 함께 기록한다."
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
    - ["발견한 문제", "비교 대상이 빠진 제목, 한 문헌에 몰린 세부 노트, 역할이 겹치는 두 종류의 운영 글이 있었다."]
    - ["바꾼 기준", "제목에는 조건과 결론을 적고, 문헌은 질문에 따라 나눈다. 블로그 자체를 조사하거나 고친 내용은 한 종류의 개선 기록에 쓴다."]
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
  - id: simple-sections
    title: "두 종류의 운영 글을 찾던 홈과 안건·개선 기록을 함께 여는 새 목록"
    width: 1580
    height: 990
    before:
      image: comparisons/simple-sections-before.png
      revision: 0cc009aa08460edf48267c33199d317f5d9354c1
      alt: "이전 홈에서 블로그 작업을 운영 개선 노트와 조사·적용 노트 두 곳에 나눠 보여 준다."
      marks:
        - label: "운영 개선 노트 목록"
          box: [5.9, 2.4, 15, 5.5]
        - label: "조사·적용 노트 목록"
          box: [5.9, 51.7, 15.2, 5.5]
    after:
      image: comparisons/simple-sections-after.png
      revision: b51a4495a30b633fd7162af165d1673ad5b7f31b
      alt: "블로그 개선 메뉴에 판단을 기다리는 안건과 조사 결과를 모은 개선 기록이 보인다."
      marks:
        - label: "결정할 일이 있는 안건"
          box: [5.9, 33.7, 15, 5.5]
        - label: "기존 두 유형을 합친 개선 기록"
          box: [5.9, 60.1, 10.1, 5.5]
  - id: simple-reading
    title: "같은 글의 첫 화면에서 핵심 요약을 찾는 위치"
    width: 1580
    height: 920
    before:
      image: comparisons/simple-reading-before.png
      revision: 0cc009aa08460edf48267c33199d317f5d9354c1
      alt: "제목 아래 분야·목적·연구 주제의 태그 경로가 모두 펼쳐져 있다."
      marks:
        - label: "처음부터 펼쳐져 있던 태그 경로"
          box: [5.9, 42.5, 88.1, 23.8]
    after:
      image: comparisons/simple-reading-after.png
      revision: b51a4495a30b633fd7162af165d1673ad5b7f31b
      alt: "제목 아래에 읽기 도구와 노트 정보가 있고 이어서 핵심 요약이 보인다."
      marks:
        - label: "읽기 도구와 접힌 노트 정보"
          box: [5.9, 42.5, 18.4, 6.5]
        - label: "본문의 핵심 요약"
          box: [5.9, 56.1, 8.5, 4.8]
  - id: simple-filters
    title: "자료 목록을 처음 열었을 때 보이는 검색 조건"
    width: 1580
    height: 940
    before:
      image: comparisons/simple-filters-before.png
      revision: 0cc009aa08460edf48267c33199d317f5d9354c1
      alt: "검색창 아래에 학회, 게시 위치, 인용수 등의 조건이 펼쳐져 있다."
      marks:
        - label: "학회·학술지 선택"
          box: [25.1, 41.2, 57, 15.2]
        - label: "인용수 선택"
          box: [44.4, 57.8, 14.4, 15.2]
    after:
      image: comparisons/simple-filters-after.png
      revision: b51a4495a30b633fd7162af165d1673ad5b7f31b
      alt: "검색창 아래에 문헌 정리 상태와 상세 필터를 여는 항목이 있다."
      marks:
        - label: "상세 필터와 정렬을 여는 위치"
          box: [23.3, 41.8, 14.3, 4.7]
        - label: "자주 쓰는 문헌 정리 상태"
          box: [5.9, 32.4, 14.9, 15.2]
examples:
  claim-editorial-review:
    kind: "적용 기록"
    title: "“더 많은 속성”이라는 제목을 왜 바꿨는지 다시 확인한다"
    situation: "프린터 교육 노트에서 같은 소제목의 이전 버전과 개정 버전을 대조했다. 아래의 커밋 링크를 열면 당시 문장을 확인할 수 있다."
    conditions: ["개정 전의 기록", "개정 후의 기록"]
    fields:
      - ["당시 소제목", "한 번에 더 많은 속성을 비교할 수 있었다", "Xerox가 부품 분류를 자동화한 뒤 비교한 속성 수는 이전 교육 작업의 2~3배였다"]
      - ["소제목에서 확인되는 비교", "‘더 많은’의 기준과 규모를 본문에서 찾아야 한다.", "비교 기준은 이전 교육 작업, 규모는 2~3배다."]
    refs: ["before-headlines", "title-revision"]
  claim-one-improvement-record:
    comparison: "simple-sections"
    refs: ["simpler-navigation"]
sources:
  - id: research-atlas-repository
    locations:
      - label: "메뉴 세 곳과 개선 기록 공통 양식을 도입한 버전"
        anchor: simpler-navigation
        usedFor: "기존 두 유형의 통합, 메타데이터와 상세 필터의 표시 방식 확인"
        claims: [claim-one-improvement-record]
        url: https://github.com/song1248/agent-research-atlas/commit/b51a4495a30b633fd7162af165d1673ad5b7f31b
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

같은 노트를 여러 번 고친 뒤에도 이전 독자가 어디에서 막혔는지 알 수 있어야 다음 편집에 쓸 기준이 남는다. 이 기록은 독자가 구분하기 어려웠던 제목, 글의 범위, 메뉴를 당시 화면과 연결한다.

## 비교 대상이 빠진 제목에는 누가 무엇을 얼마나 비교했는지 넣었다 {#headlines}

[이전 프린터 사례](#source-before-headlines)에는 “한 번에 더 많은 속성을 비교할 수 있었다”는 소제목이 있었다. 목차만 보면 어떤 속성인지, 누가 비교했는지, 얼마나 범위가 넓어졌는지 알기 어려웠다. 본문을 다시 읽고 “Xerox가 부품 분류를 자동화한 뒤 비교한 속성 수는 이전 교육 작업의 2~3배였다”로 바꿨다. 교육 순서 후보 수처럼 팀이 추정한 값에는 제목에도 ‘추정했다’를 넣었다. [제목 개정 기록](#source-title-revision)에서 두 종류의 표현을 확인할 수 있다. [제목 작성에 참고한 자료](../headings-in-context-trial/#claim-blog-headings)

[전후 화면](#comparison-headings)

## 한 문헌 안에서 같은 질문을 되풀이한 글은 함께 읽을 수 있도록 묶었다 {#note-scope}

처음에는 1993년 논문을 일곱 편으로 풀어 쓰고, 이후 문헌에는 대표 글을 한 편씩 추가했다. 그 결과 노트북 검색 사례는 종합 글과 세부 글에 반복됐고, 다른 논문을 읽는 독자는 별도로 살펴볼 만한 평가 절차를 짧은 문단으로만 만날 수 있었다.

[재구성 기록](#source-scope-revision)에서 노트북 사례는 종합 글에 합쳤고, 프린터 기록 양식과 양식을 고치는 과정도 한 글에 모았다. 반대로 도구가 기준을 찾는 능력과 사람이 기준을 수집하는 능력을 어떻게 재었는지는 [Selenite 평가 노트](../selenite-evaluation-2024/#claim-two-evaluations)에 별도로 풀었다. [통합 전 노트북 글](../sensemaking-retrieval/)에서는 당시 본문을 읽고 통합된 문단으로 이동할 수 있다.

[전후 화면](#comparison-grouping)

## 블로그에서 조사한 방법과 적용 결과는 개선 기록 한 편에 쓴다 {#one-record}

제목을 고친 사례에는 편집 기준을 바꿨다는 점과 외부 자료를 찾아 적용했다는 점이 함께 있었다. 예전 홈에서는 둘 중 어느 목록을 봐야 할지 먼저 판단해야 했다. 이제 [블로그 개선](../../improvements/#records)에서 선택이 필요한 일은 안건으로 열고, 왜 조사했는지와 무엇을 확인했는지는 한 종류의 개선 기록에 쓴다. 원문의 주장을 찾을 때는 상단의 ‘문헌 노트’를, 여러 자료에서 도출한 제안을 찾을 때는 ‘관점별 연구’를 연다. [¶](#claim-one-improvement-record)

[전후 화면](#comparison-simple-sections)

## 글에서는 핵심을 먼저 읽고, 분류가 궁금할 때 노트 정보를 연다 {#reading-first}

[독자 과업을 다룬 글](../reader-centered-research-workflow/)을 열면 제목과 요약 사이에 여러 줄의 태그 경로가 펼쳐져 있었다. 지금은 같은 자리에서 ‘노트 정보’를 눌러 태그와 변경 이력을 확인한다. 문장에 주석을 달거나 원문을 확인하는 읽기 도구는 바로 열 수 있다.

[전후 화면](#comparison-simple-reading)

## 자료를 찾을 때는 이름으로 검색하고 필요한 조건만 펼친다 {#source-filters}

[자료 목록](../../sources/)에는 처음부터 학회, 게시 위치, 분량, 인용수 등 모든 조건이 보였다. 이제 제목이나 저자를 입력하고 문헌 노트 작성 여부를 고르는 것부터 시작한다. 학회나 인용수로 좁힐 때는 ‘상세 필터와 정렬’을 연다. 특정 학회로 걸러진 주소를 공유하면 받는 사람에게는 그 조건이 펼쳐진다.

[전후 화면](#comparison-simple-filters)

휴대폰과 데스크톱 크기에서 기존 개선 기록 여섯 편을 열 수 있는지, 이전 목록의 주소가 새 위치로 이어지는지, 글의 원문과 주석을 계속 열 수 있는지 확인했다. 처음 온 독자가 원하는 글을 더 빨리 고르는지는 다음 독자 점검에서 살펴볼 질문이다. [변경 버전](#source-simpler-navigation)

## 다음 편집에서도 발견한 문제와 수정 이유를 당시 버전에 연결한다 {#repeatable-review}

블로그의 작성 방식을 바꿀 때는 독자가 막힌 지점, 바꾼 이유, 이전 버전과 확인한 결과를 함께 남긴다. [¶](#claim-editorial-review)

이번에 확인한 것은 제목이 공개 목록과 목차에 반영됐는지, 통합 전 주소와 원문 링크가 동작하는지였다. 독자가 더 잘 이해하는지는 다음 검토에서 제목만 보여 준 뒤 무엇을 설명하는 절인지 먼저 말해 보게 하고, 실제 글과 비교해 확인할 질문으로 남겼다.
