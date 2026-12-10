---
title: 작업을 이어갈 수 있게 메모리에 남길 것
summary: 기억을 불러올 때 과거의 결정과 원문 근거를 확인할 수 있도록 기록 유형과 출처를 보존한다.
type: method
status: developing
created: 2026-12-11
updated: 2026-12-11
tags:
  subject: [human-agent, knowledge-systems]
  concept: [memory, provenance]
  purpose: [verify, decide]
sources: [prov-dm-2013, memgpt-2023]
keywords: [Agent Memory, 에이전트 메모리, Provenance, MemGPT]
---

## 설계 원리

다음 작업에 사용할 메모리는 결정의 문장과 함께 출처, 작성 시점, 현재 상태를 보존해야 한다. [¶](#claim-recall-with-evidence)

**문헌의 역할.** MemGPT는 제한된 모델 컨텍스트와 외부 메모리 사이의 정보 이동을 탐구한다. W3C PROV-DM은 데이터와 활동, 관여 주체의 관계를 기록하는 모델을 제시한다. 아래 기록 유형은 이 둘을 바탕으로 제안한 블로그의 설계 예시다.

| 기록 | 사람이 검토할 정보 |
| --- | --- |
| 근거 | 원문 링크, 인용 구간, 수집 시점 |
| 결정 | 선택한 방향, 선택 이유, 근거 링크 |
| 질문 | 현재 상태, 다음 확인, 마지막 수정일 |

## 재개 화면에 적용하기

지난번 검토에서 제외한 후보를 에이전트가 다시 가져왔을 때, 제외 이유를 펼쳐 보고 새 근거에 따라 결정을 유지하거나 바꿀 수 있게 한다. 오래된 기록이 현재에도 유효한지는 출처와 변경 이력을 확인해 판단한다.
