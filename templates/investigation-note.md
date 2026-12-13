---
title: 어떤 작업에서 찾은 자료를 어떻게 써 봤는지 한 문장으로 적는다
summary: 출처와 적용 결과, 검토에 남은 질문을 간략히 적는다.
kind: investigation
type: method
status: seed
created: YYYY-MM-DD
updated: YYYY-MM-DD
tags:
  subject: [research-practice]
  concept: [source-verification]
  purpose: [verify]
brief:
  columns: [구분, 요점]
  rows:
    - [찾은 자료, 공식 문서나 저장소의 핵심 부분]
    - [적용, 어떤 작업에 무엇을 적용했는지]
    - [확인한 결과, 실제로 관찰하거나 검증한 것]
    - [적용 범위, 해당 결과를 해석할 때 필요한 조건]
sources:
  - id: research-atlas-repository
    locations:
      - label: 실제 적용 기록
        anchor: trial
        usedFor: 적용한 방법과 확인 결과의 위치
        url: https://github.com/song1248/agent-research-atlas
        claims: [claim-observed-result]
---

## 어떤 문제를 해결하기 위해 어떤 자료를 찾아 써 봤는지 적는다 {#application}

자료를 찾은 경로와 참고한 위치를 적는다. [적용 기록](#source-trial)에 실제로 한 작업을 연결한다.

## 적용해 확인한 효과와 남은 질문을 밝혀 둔다 {#result}

재현할 수 있는 결과를 적고, 조사만 했으면 그 조사에서 확인한 범위를 적는다. 변경을 소개할 때는 `comparisons`에 실제 이전·이후 화면과 표시 위치를 등록하고, 설명 문단 바로 아래에 빈 줄과 함께 `[전후 화면](#comparison-항목-id)`를 적는다. 문헌 노트에서 가져온 평가 기준은 해당 주장의 문장에 연결한다. [¶](#claim-observed-result)
