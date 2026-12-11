---
title: "정보 채집 이론 — 자료 묶음에 머무는 시간과 탐색 경로"
summary: "Pirolli와 Card는 Scatter/Gather의 자료 탐색을 묶음, 자료 선택, 탐색 경로에 관한 세 모형으로 설명한다."
kind: literature
type: principle
status: reviewed
created: 2026-12-11
updated: 2026-12-11
tags:
  subject: [information-work]
  concept: [information-foraging]
  purpose: [explore]
brief:
  columns: ["모형", "설명하는 선택"]
  rows:
    - ["정보 묶음", "현재 묶음을 더 읽을지, 이동 비용을 들여 다른 묶음을 볼지 정한다."]
    - ["정보 식단", "만나는 자료 종류 가운데 시간을 들여 읽을 대상을 고른다."]
    - ["동적 탐색", "현재 탐색 상태에서 가능한 조작의 비용과 후속 결과를 비교한다."]
sources:
  - id: pirolli-card-1995
    locations:
      - label: "Example 1 · Patch Analysis, 그림 2"
        anchor: figure-2
        claims: [claim-main]
        usedFor: "자료 묶음에 머무는 기준과 관련성 정렬의 모형 예측"
        excerpt: "when the instantaneous gain rate equals the overall rate of gain"
        url: "https://www.chi1995.chistatic.hosting.acm.org/proceedings/papers/ppp_bdy.htm#:~:text=FIGURE%202.%20Optimal%20foraging"
        image:
          url: "https://www.chi1995.chistatic.hosting.acm.org/proceedings/papers/ppp_figs/ppp_fg2.gif"
          alt: "문서의 관련성 순서에 따라 달라지는 정보 이득 곡선"
          credit: "Peter Pirolli, Stuart Card. Information Foraging in Information Access Environments, CHI 1995. © ACM."
      - label: "Example 2 · Information Diet"
        usedFor: "자료 유형별 선택과 처리 비용"
        url: "https://www.chi1995.chistatic.hosting.acm.org/proceedings/papers/ppp_bdy.htm#:~:text=EXAMPLE%202%3A%20INFORMATION%20DIET"
      - label: "Example 3 · Subjects, Measurements, and Procedures, 표 1"
        anchor: table-1
        usedFor: "연구원 네 명의 조작 시간과 도구 응답 비용 측정"
        excerpt: "time costs associated with various Scatter/Gather browsing operations"
        url: "https://www.chi1995.chistatic.hosting.acm.org/proceedings/papers/ppp_bdy.htm#:~:text=TABLE%201.%20Empirical%20costs"
        image:
          url: "https://www.chi1995.chistatic.hosting.acm.org/proceedings/papers/ppp_figs/ppp_tb1.gif"
          alt: "Scatter/Gather 기능의 조작 시간과 시스템 응답 시간"
          credit: "Peter Pirolli, Stuart Card. Information Foraging in Information Access Environments, CHI 1995. © ACM."
---

Pirolli와 Card는 정보 접근 환경에서 사람이 문서를 찾고 고르는 행동을 **정보 채집**으로 설명한다. 채집 이론에서 먹이를 찾는 데 쓰는 시간과 얻는 가치를 비교하듯, 정보 탐색에서도 원하는 자료를 찾거나 읽는 데 드는 시간과 그 자료가 주는 값을 함께 본다. 논문은 문서들을 주제별로 묶고 다시 나눌 수 있는 Scatter/Gather를 예로 들어 세 모형을 전개한다.

## 현재 묶음에 언제까지 머물 것인가

장기 평균 이득률을 최대화하는 모형에서는, 현재 묶음에서 순간적으로 얻는 추가 이득률이 전체 탐색의 평균 이득률과 같아질 때 묶음을 떠난다. [¶](#claim-main)

**묶음**은 관련 정보가 모여 있어 한동안 조사할 수 있는 곳이다. Scatter/Gather에서는 문서 군집이 여기에 해당한다. 관련성이 큰 문서부터 살피면 처음에는 같은 시간으로 유용한 자료를 많이 얻다가 나중에는 추가로 얻는 자료가 줄어든다. 다른 묶음을 찾는 데 오래 걸리면 지금 묶음에 더 머무르는 편이 유리해진다. [그림 2](#source-figure-2)는 이런 가정 아래 머무르는 시간이 달라지는 방식을 보여 준다.

## 어떤 자료를 읽고 어떤 조작을 할 것인가

**정보 식단** 모형은 마주친 자료 유형을 처리할지 건너뛸지 설명한다. 자료의 가치뿐 아니라 그것을 처리하는 데 드는 시간과 각 유형을 만날 가능성이 선택에 영향을 준다. 묶음 모형이 들어간 곳에 얼마나 머물지를 묻는 데 비해, 식단 모형은 읽을 대상을 어떻게 고를지를 묻는다.

**동적 탐색 모형**은 브라우저 조작이 다음에 만나게 될 자료를 바꾼다는 점에 주목한다. 큰 묶음을 다시 나누면 이후에 볼 수 있는 작은 묶음이 달라진다. 저자들은 특정 조작까지 걸리는 시간과 조작 이후 얼마나 유용한 정보를 찾을 수 있는지를 함께 따져 탐색 경로를 비교한다.

## 모형에 넣은 관찰값

논문의 실측 부분은 연구원 네 사람이 시스템에서 묶음을 표시하고, 여러 묶음을 모으거나 다시 나누는 등의 조작에 사용한 시간과 시스템 응답 비용을 추정한다. [표 1](#source-table-1)에 측정값이 정리돼 있다. 이 값은 동적 모형의 입력이다. 묶음을 떠나는 시점에 관한 그림에서는 정렬이나 이동 비용이 바뀔 때 나타날 행동을 모형으로 예측한다. 독자는 실제로 측정한 조작 비용과 가정에서 도출된 전략을 구분해 읽을 수 있다.
