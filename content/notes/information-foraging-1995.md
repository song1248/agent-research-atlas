---
title: "자료 묶음에서 언제 다른 묶음으로 옮길까"
summary: 현재 묶음에서 얻을 추가 근거의 가치와 이동 비용을 고려해 탐색을 계속할지 판단한다.
type: principle
status: reviewed
created: 2026-12-11
updated: 2026-12-11
tags:
  subject: [information-work]
  concept: [information-foraging]
  purpose: [explore]
brief:
  columns: ["비교할 값", "왜 필요한가"]
  rows:
    - ["현재 묶음의 추가 이득", "더 읽으면 새로운 근거를 얼마나 얻는지 본다."]
    - ["다른 묶음으로 가는 비용", "새 목록을 파악하는 시간도 계산에 넣는다."]
    - ["전체 탐색의 평균 이득", "현재 추가 이득이 이보다 낮아지면 이동을 고려한다."]
sources:
  - id: pirolli-card-1995
    locations:
      - label: "Example 1 · Patch Analysis, 그림 2"
        usedFor: "자료 묶음에 머무는 기준과 관련성 정렬의 모형 예측"
        excerpt: "when the instantaneous gain rate equals the overall rate of gain"
        url: "https://www.chi1995.chistatic.hosting.acm.org/proceedings/papers/ppp_bdy.htm#:~:text=when%20the%20instantaneous%20gain%20rate%20equals%20the%20overall%20rate%20of%20gain"
      - label: "Example 3 · Subjects, Measurements, and Procedures, 표 1"
        usedFor: "연구원 네 명의 조작 시간과 도구 응답 비용 측정"
        excerpt: "time costs associated with various Scatter/Gather browsing operations"
        url: "https://www.chi1995.chistatic.hosting.acm.org/proceedings/papers/ppp_bdy.htm#:~:text=time%20costs%20associated%20with%20various%20Scatter%2FGather%20browsing%20operations"
  - id: pirolli-card-1999
    locations:
      - label: "초록 · Information Scent Models"
        usedFor: "정보 단서와 탐색을 설명한 후속 모형"
        excerpt: "information scent models, which address the identification of information value from proximal cues"
---

한 묶음의 논문을 읽다 보면 처음 몇 편에서 새 근거를 얻고, 뒤의 문서에서는 같은 내용을 반복해서 만날 수 있다. 다른 묶음으로 옮기면 새 근거를 찾을 수 있지만 목록을 파악할 시간이 든다. Pirolli와 Card는 현재 묶음에 더 머물 때 얻는 이득과, 이동까지 포함한 탐색의 평균 이득을 비교했다.

## 같은 묶음을 얼마나 오래 읽을까

정보 채집의 출발점은 문서의 가치가 읽는 목적에 따라 달라진다는 점이다. 검색과 이동에 쓴 시간에 자료를 판단하고 기록하는 시간을 더하면, 탐색에 든 전체 시간을 구할 수 있다. 저자들은 이렇게 들어간 시간으로 얻은 정보의 순가치를 나눠 시간당 이득을 정의했다. 실험 과제에서는 관련 문서 한 편을 한 단위로 계산했지만, 실제 검토에서는 판단을 바꾼 독립 근거와 같은 내용을 반복하는 문서의 가치가 다를 수 있다.

장기 평균 이득을 높이는 것이 목표일 때, 현재 묶음에서 다음 단위 시간에 얻을 정보의 가치가 전체 탐색의 평균 이득률에 닿는 시점이 이동 기준이 된다. [¶](#claim-main)

논문은 가까이 모여 있어 함께 살펴보기 쉬운 자료 묶음을 **패치**(patch)라고 부른다. 묶음 안에서 읽을수록 새 근거가 점차 줄어든다고 가정하면, 저자들이 적용한 **한계가치 정리**로 다음 행동을 설명할 수 있다.

다른 묶음으로 이동하기 쉬울수록 전체 작업의 시간당 이득을 높일 여지가 생겨, 현재 묶음에 오래 머물 이유가 줄어든다. 예를 들어 다음 1분 동안 얻을 새 근거가 평균 0.4건이고, 묶음 간 이동을 포함한 전체 탐색에서 분당 0.6건을 기대할 수 있다면 이동하는 편이 유리하다. 두 숫자는 계산을 설명하기 위한 가정이다.

## 무엇을 실제로 측정했나

1995년 논문은 문서 브라우저 Scatter/Gather를 사례로 삼았다. 화면은 자동으로 묶은 문서에서 대표 단어와 일부 제목을 보여줬고, 사용자는 여러 묶음을 선택해 다시 작은 묶음으로 나누거나 특정 묶음의 제목을 열어 관련 문서를 골랐다. 묶음 안의 제목을 질의 관련성 순으로 정렬해 초반에 가치 있는 문서를 더 많이 찾을 수 있다는 설명은 그림 2의 모형 예측이다. 당시 구현의 유사도 검색은 전체 컬렉션을 대상으로 했다.

연구진은 저자 두 명이 포함된 Xerox PARC 연구원 네 명의 한 시간짜리 검색 과제를 촬영해 조작 시간을 구했고, 시스템 응답 시간은 별도로 측정했다. 이 비용을 사용한 동적 모형에서는 선택지를 좁히는 작업과 직접 제목을 읽고 고르는 작업 중 어느 쪽의 기대 이득이 큰지가 남은 시간과 관련 문서 비율에 따라 달라졌다. 소수의 숙련도가 다른 사용자가 제공한 값은 모형의 비용 추정에 쓰였다.

관련성 정렬의 효과와 일반 사용자의 이동 행동은 별도의 비교 실험으로 확인할 문제다. 1999년 후속 논문은 패치와 선택 모형에 더해 단서로 정보 가치를 판단하는 정보 향과 인지 과정 모형을 체계적으로 다룬다. [Pirolli와 Card, 1999](https://doi.org/10.1037/0033-295X.106.4.643)

## 에이전트 결과에서 시험할 가설

자료 검토 에이전트가 출처 묶음마다 대표 근거, 이미 확인한 자료와 겹치는 범위, 다른 묶음으로 이동하는 데 필요한 작업을 표시하면 사용자가 다음에 읽을 곳을 더 잘 고를 수 있다는 가설을 세울 수 있다. 같은 자료를 일반 목록과 묶음별 단서가 있는 화면에 제시하고, 제한 시간 안에 찾은 독립 근거와 중요한 반례의 누락 여부를 비교한다.

반복 문서를 여러 건 열었어도 결정을 바꿀 증거를 하나도 얻지 못할 수 있으므로, 독립적인 검증에 기여한 근거를 성과 지표로 센다. 결론에 이의를 제기할 수 있는 희귀한 자료는 발견 가능성이 낮더라도 가치가 높으므로, 그런 과제에서는 문서 수로 계산한 이동 기준을 그대로 쓰기 어렵다.
