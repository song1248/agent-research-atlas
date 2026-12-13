---
title: "정보 채집 모형에서는 현재 묶음에서 정보를 얻는 속도가 탐색 평균으로 떨어지면 다음 문서 묶음으로 옮긴다"
summary: "Pirolli와 Card는 정보를 찾을 때 드는 시간과 얻는 가치를 함께 따지는 세 모형을 제안했다."
kind: literature
type: principle
status: reviewed
created: 2026-12-11
updated: 2026-12-13
tags:
  subject: [information-work]
  concept: [information-foraging]
  purpose: [explore]
brief:
  columns: [구분, 요점]
  rows:
    - ["핵심 주장", "현재 문서 묶음에서 더 읽어서 얻을 이득을 다른 묶음으로 옮기는 비용을 포함한 전체 탐색의 평균과 비교한다."]
    - ["예시", "관련 기사를 많이 찾던 폴더에서 새 정보가 거의 나오지 않으면 다른 폴더를 찾아볼 시점이다."]
    - ["원문 근거", "그림 2의 묶음 이동 모형과 표 1의 Scatter/Gather 사용 시간은 서로 역할이 다르다."]
    - ["적용 범위", "이동 시점은 가정 아래의 최적 기준이다. 연구원 4명의 관찰은 모형에 쓸 탐색 조작 시간을 제공한다."]
examples:
  claim-main:
    kind: "모형 비교"
    title: "어느 문서 묶음에서 다음 근거 두 건을 찾을까"
    situation: "현재 묶음에서는 두 건을 찾는 데 10분, 새 묶음에서는 읽는 데 5분이 걸린다고 가정한다. 새 묶음까지의 이동 시간만 바꾼 단순 계산이다."
    conditions: ["새 묶음이 바로 옆에 있음", "새 묶음을 열려면 오래 기다림"]
    fields:
      - ["현재 묶음에 머물면", "2건 ÷ 10분 = 분당 0.20건", "2건 ÷ 10분 = 분당 0.20건"]
      - ["새 묶음으로 옮기면", "이동 1분 + 읽기 5분 → 분당 약 0.33건", "이동 15분 + 읽기 5분 → 분당 0.10건"]
      - ["이번 두 건을 찾을 곳", "새 묶음 · 총 6분", "현재 묶음 · 총 10분"]
    refs: ["figure-2"]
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

## 정보 채집 모형에서는 다음 문서 묶음까지 이동 시간이 길수록 현재 묶음에 더 오래 머문다 {#현재-묶음에서-얻는-이득이-줄어들-때}

장기 평균 이득을 가장 크게 만드는 모형에서는, 현재 묶음에서 지금 얻는 추가 이득률이 전체 탐색의 평균 이득률과 같아질 때 다른 묶음으로 옮긴다. [¶](#claim-main)

여기서 **이득률**은 같은 시간 동안 얻을 수 있는 유용한 정보의 양이다. [그림 2](#source-figure-2)에서는 관련 문서부터 읽으면 초반에는 필요한 정보를 빨리 얻다가 같은 묶음을 더 볼수록 추가로 얻는 정보가 줄어드는 경우를 그린다. 다른 묶음까지 가는 데 오래 걸리면 전체 탐색의 평균 이득률이 낮아진다. 모형에서는 현재 묶음에 더 오래 머무르는 쪽이 유리해질 수 있다.

**설명용 예시.** 맨 처음 열어 본 ‘배터리’ 묶음에서는 읽는 문서마다 조사에 필요한 수치가 나왔다. 여러 편을 읽고 나니 비슷한 수치가 반복된다. 관련성 높은 다른 묶음으로 곧바로 갈 수 있으면 이동에 시간을 쓰기 쉽다. 새 묶음을 찾고 내용을 훑는 데 오래 걸린다면, 당장 조금 더 읽어도 얻을 것이 있는 현재 묶음의 가치가 상대적으로 커진다.

## 문서 탐색에서 읽을 유형은 가치와 읽는 시간으로 고르고, 후보를 바꾸려면 묶음을 다시 나눈다 {#읽을-대상과-다음-조작을-고른다}

**정보 식단 모형**은 마주친 자료 유형을 읽을지 건너뛸지 다룬다. 자료가 얼마나 유용하고 처리에 얼마나 걸리며, 각 유형을 얼마나 자주 마주치는지가 선택에 반영된다. **동적 탐색 모형**은 지금 한 조작이 이후에 볼 자료를 바꾼다는 점을 포함한다. 넓은 주제 묶음을 다시 나누면 다음에 볼 수 있는 작은 묶음도 달라진다.

문서를 바로 읽을지 건너뛸지 정하는 것과, 여러 묶음 중 어떤 것을 다시 나눌지 결정하는 것은 다른 선택이다. Scatter/Gather에서 여럿을 모아 다시 나누면 다음 화면에 뜨는 문서 묶음 자체가 달라진다. 이때는 조작에 드는 시간뿐 아니라 그 뒤에 볼 수 있는 후보가 어떻게 달라질지도 고려한다.

## 연구진은 네 명의 문서 탐색에서 조작 시간을 쟀고, 문서 묶음의 이동 기준은 모형에서 계산했다 {#무엇을-재고-무엇을-예측했나}

Xerox PARC 연구원 네 명은 한 시간 동안 질의와 관련 있는 문서를 찾았다. 저자 두 명도 참가했다. 논문의 [표 1](#source-table-1)은 묶음을 표시하거나 합치고 나누는 데 드는 시간과 별도로 측정한 시스템 응답 시간을 보여 준다. 이 시간들은 탐색 경로 모형에 사용한 관찰값이다. 묶음을 어느 시점에 떠나는 것이 유리한지는 저자들이 가정한 가치와 시간에 따라 모형이 내놓은 예측이다.
