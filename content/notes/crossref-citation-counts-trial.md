---
title: "자료 목록에 Crossref 인용수를 넣을 때는 집계처와 조회일을 함께 기록한다"
summary: "Crossref 공식 문서에서 찾은 DOI 조회 방법과 사이트에 적용해 확인한 결과 및 집계 범위를 짧게 기록한다."
kind: improvement
type: method
status: reviewed
created: 2026-12-12
updated: 2026-12-13
tags:
  subject: [research-practice]
  concept: [source-verification]
  purpose: [verify]
brief:
  columns: [구분, 요점]
  rows:
    - ["찾은 자료", "Crossref REST API와 Cited-by 공식 문서에서 DOI별 인용수 항목을 찾았다."]
    - ["적용", "조회 명령으로 DOI별 집계 수와 날짜를 저장하고, 정적 자료 목록에서 함께 표시했다."]
    - ["확인한 결과", "초기 16건 중 15건의 Crossref 조회값을 저장했다. 조회값이 없는 한 자료에는 미확인이라고 표시했다."]
    - ["적용 범위", "Crossref에 연결된 인용 관계와 해당 조회 시점의 기록이다."]
comparisons:
  - id: citations
    title: "1993년 논문의 참고 표시와 자료 목록"
    width: 1540
    height: 820
    before:
      image: comparisons/citations-before.png
      revision: af51f2386b2c39729bc5efd12823c35fce170d3d
      alt: "자료 목록 추가 전에는 종합 노트 아래의 참고 목록에서 논문과 참고 쪽을 찾았다."
      marks:
        - label: "참고 목록의 논문 제목과 발행 정보"
          box: [4.7, 22.5, 89, 16.5]
    after:
      image: comparisons/citations-after.png
      revision: 0e0c289e613ed497c304bf8647c2492b1dcc4e9a
      alt: "현재 자료 목록에는 1993년 논문의 인용 428회와 Crossref 조회일이 함께 표시된다."
      marks:
        - label: "인용 428회, 집계처 Crossref, 조회일"
          box: [46.3, 22, 26.5, 7.4]
examples:
  claim-citation-observation:
    kind: "적용 기록"
    title: "자료 목록에서 ‘428회’와 ‘미확인’을 어떻게 읽을까"
    situation: "2026년 12월 11일에 저장한 자료 등록부의 두 건이다. 그날의 Crossref 조회 기록에서 표시값을 옮겼다."
    conditions: ["Russell 등 · 1993", "Pirolli와 Card · 2005"]
    fields:
      - ["등록부의 DOI", "10.1145/169059.169209", "미등록"]
      - ["목록의 인용수", "428회", "미확인"]
      - ["이 값으로 알 수 있는 것", "당시 Crossref가 집계한 횟수", "조회할 DOI가 없었다. 인용수가 0회인지는 알 수 없다."]
    refs: ["initial-snapshot", "cited-by"]
sources:
  - id: crossref-rest-docs
    locations:
      - label: "공식 REST API · Quick start"
        anchor: doi-lookup
        usedFor: "DOI로 작업 한 건의 메타데이터를 조회하는 방법"
        url: https://www.crossref.org/documentation/retrieve-metadata/rest-api/#quick-start
      - label: "공식 Cited-by · 집계 항목과 범위"
        anchor: cited-by
        claims: [claim-citation-observation]
        usedFor: "인용수 항목의 이름과 Crossref 집계 범위"
        url: https://www.crossref.org/documentation/cited-by/#how-to-access-citation-matches
  - id: research-atlas-repository
    locations:
      - label: "자료 목록과 조회 명령을 추가한 커밋"
        anchor: library-commit
        usedFor: "조회 명령과 자료 목록을 실제 적용한 변경 기록"
        url: https://github.com/song1248/agent-research-atlas/commit/20bce0e63769905d84e021fe73853784db346199
      - label: "2026-12-11 · 처음 저장한 인용수와 조회 시각"
        anchor: initial-snapshot
        claims: [claim-citation-observation]
        usedFor: "15개 DOI별 조회 결과와 제목 예시의 검증"
        url: https://github.com/song1248/agent-research-atlas/blob/20bce0e63769905d84e021fe73853784db346199/content/references/citations.json
---

## Crossref에서 DOI별 인용수를 조회해 정적 사이트에 저장했다 {#application}

자료가 많아지면서 게시 연도와 함께 인용수 구간으로도 논문을 찾아볼 방법이 필요했다. [공식 API 문서](#source-doi-lookup)에서 DOI별 메타데이터를 가져오는 방법을 찾고, [Cited-by 문서](#source-cited-by)에서 `is-referenced-by-count`가 인용수 필드라는 점을 확인했다. [구현 기록](#source-library-commit)에서는 조회 명령으로 숫자와 시점을 파일에 저장한 뒤, 그 값을 자료 목록에 표시했다.

## 조회값은 15건에서 확인했고 값을 얻지 못한 자료는 미확인으로 표시했다 {#observed-result}

이 블로그는 Crossref 인용수를 조회일과 함께 표시하고, 조회값이 없는 자료는 미확인으로 표시한다. [¶](#claim-citation-observation)

[처음 저장한 기록](#source-initial-snapshot)에서 Russell 등의 1993년 논문은 2026년 12월 11일에 428회로 조회됐다. DOI가 등록부에 없던 Pirolli·Card의 2005년 자료에는 미확인 값을 표시했다. 이렇게 하면 같은 목록에서 출처와 확인 시점을 보면서 인용수 구간을 고를 수 있다. Crossref가 연결한 인용 관계에 대한 숫자이므로 다른 집계처를 도입하면 제공자와 날짜부터 구분해 비교해야 한다.

[전후 화면](#comparison-citations)
