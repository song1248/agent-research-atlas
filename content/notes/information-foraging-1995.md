---
title: "정보 채집 모형에서는 현재 문서 묶음의 추가 이득률이 탐색 평균과 같아지면 옮긴다"
summary: "Pirolli와 Card는 정보를 찾을 때 드는 시간과 얻는 가치를 함께 따지는 세 모형을 제안했다."
kind: literature
type: principle
status: reviewed
created: 2026-12-11
updated: 2026-12-12
tags:
  subject: [information-work]
  concept: [information-foraging]
  purpose: [explore]
brief:
  columns: ["모형", "설명하는 결정"]
  rows:
    - ["자료 묶음", "지금 보는 묶음을 얼마나 더 읽을까."]
    - ["자료 유형", "마주친 자료 가운데 무엇을 읽을까."]
    - ["탐색 경로", "다음에 어떤 조작을 하면 필요한 자료에 가까워질까."]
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

검색 결과가 여러 주제 묶음으로 나뉘어 있을 때 한 묶음을 끝까지 읽을지, 다른 묶음으로 옮길지 판단해야 한다. Pirolli와 Card는 무엇을 얻는 데 얼마나 시간이 드는지 함께 보는 방식을 **정보 채집**이라고 불렀다. 저자들이 분석한 Scatter/Gather는 관련 문서를 묶어 보여 주고, 사용자가 관심 있는 묶음을 골라 다시 나눌 수 있게 한 도구다.

## 다음 문서 묶음으로 이동하는 데 오래 걸리면 현재 묶음에 더 오래 머무른다 {#현재-묶음에서-얻는-이득이-줄어들-때}

장기 평균 이득을 가장 크게 만드는 모형에서는, 현재 묶음에서 지금 얻는 추가 이득률이 전체 탐색의 평균 이득률과 같아질 때 다른 묶음으로 옮긴다. [¶](#claim-main)

여기서 **이득률**은 같은 시간 동안 얻을 수 있는 유용한 정보의 양이다. [그림 2](#source-figure-2)에서는 관련 문서부터 읽으면 초반에는 필요한 정보를 빨리 얻다가 같은 묶음을 더 볼수록 추가로 얻는 정보가 줄어드는 경우를 그린다. 다른 묶음까지 가는 데 오래 걸리면 전체 탐색의 평균 이득률이 낮아진다. 모형에서는 현재 묶음에 더 오래 머무르는 쪽이 유리해질 수 있다.

## 자료의 가치와 처리 시간으로 읽을 유형을 고르고, 묶음을 나눠 다음 후보를 바꾼다 {#읽을-대상과-다음-조작을-고른다}

**정보 식단 모형**은 마주친 자료 유형을 읽을지 건너뛸지 다룬다. 자료가 얼마나 유용하고 처리에 얼마나 걸리며, 각 유형을 얼마나 자주 마주치는지가 선택에 반영된다. **동적 탐색 모형**은 지금 한 조작이 이후에 볼 자료를 바꾼다는 점을 포함한다. 넓은 주제 묶음을 다시 나누면 다음에 볼 수 있는 작은 묶음도 달라진다.

## 연구원 4명의 탐색에서 문서 묶음을 합치고 나누는 시간을 쟀다 {#무엇을-재고-무엇을-예측했나}

Xerox PARC 연구원 네 명은 한 시간 동안 질의와 관련 있는 문서를 찾았다. 저자 두 명도 참가했다. 논문의 [표 1](#source-table-1)은 묶음을 표시하거나 합치고 나누는 데 드는 시간과 별도로 측정한 시스템 응답 시간을 보여 준다. 이 시간들은 탐색 경로 모형에 사용한 관찰값이다. 묶음을 어느 시점에 떠나는 것이 유리한지는 저자들이 가정한 가치와 시간에 따라 모형이 내놓은 예측이다.
