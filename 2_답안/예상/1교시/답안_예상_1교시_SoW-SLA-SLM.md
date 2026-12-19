---
출처: 예상
교시: 1
번호: 
문제: "SoW, SLA, SLM의 관계를 설명하시오."
도메인: IT경영
유형: 관계형
레이아웃: L4
상태: 초안
분량: 1.27
tags: [답안, 예상]
---
## 키워드 마인드맵
![[마인드맵_ITSM-SoW-SLA-SLM.png]]

## 답안지 (1.3쪽)
![[답안_예상_1교시_SoW-SLA-SLM_1쪽.png]]
![[답안_예상_1교시_SoW-SLA-SLM_2쪽.png]]

## 텍스트 정리본



| 항목 | 내용 |
|---|---|
| 번호 · 토픽 | SoW(Statement of Work)·SLA(Service Level Agreement)·SLM(Service Level Management) |
| 문제 | SoW, SLA, SLM의 관계를 설명하시오. |
| 도메인 / 난이도 | IT경영 / 중 |
| 키워드 | SoW, SLA, SLM, ITSM, 기소카메오메보, 카스에오플로리엔, 환류 |
| 출제배경 | 운영 전환·공공 SLA 확대로 범위→수준→관리 계층 이해 필요 [보충] |
| 참고문헌 | IT경영전략 엑셀 V7.5, IT경영전략 V10.12 서브노트, [[답안_예상_2-4교시_IT경영전략]] C5 |

## I. 서비스 수준 보장의 계층 구조, SoW·SLA·SLM의 정의
- SoW(작업 범위 정의) → SLA(서비스 수준 협약) → SLM(측정·평가·개선 관리)으로 이어지는 IT 서비스 수준 보장 체계
- (특징) ITSM 기반, SLM 평가 결과가 SoW·SLA 개정으로 환류되는 순환 구조

## II. SoW·SLA·SLM의 관계

### 가. SoW·SLA·SLM의 관계도 (= ITSM)
```
 ┌──────┐  세부 작업 규정  ┌──────┐   관리 대상   ┌──────┐
 │ SoW  │ ───────────────▶ │ SLA  │ ────────────▶ │ SLM  │
 │(범위)│                  │(수준)│               │(관리)│
 └──────┘                  └──────┘               └──┬───┘
     ▲                         ▲                     │
     └──────── 평가 결과 환류(SoW·SLA 개정) ─────────┘
```
- SoW는 SLA의 세부 서비스·작업 내용을 규정하고, SLM은 SLA를 바탕으로 서비스 품질을 향상시키는 프로세스

### 나. SoW·SLA·SLM의 구성요소와 관계

| 구분 | SoW | SLA | SLM |
|---|---|---|---|
| 정의 | 업무·책임 범위 기술서 | 서비스 수준 협약서 | SLA 성과 측정·평가·개선 체계 |
| 구성요소 | 업무범위, 책임범위, 서비스 프로세스 (업책서) | 기본계약서, SoW, 서비스 카탈로그, Metrics, Objectives, 측정기준, 보고, 보상체계 (기소카메오메보) | 서비스 카탈로그, SLA, OLA, Service Quality Plan, Service Report, SLM 엔진 (카스에오플로리엔) |
| 관계 | SLA 구성요소의 하나 | SoW 포함, SLM의 관리 대상 | 평가 결과로 SoW·SLA 개정 |
- SoW(범위) → SLA(수준) → SLM(관리)의 계층 구조, SLA를 정확히 도출하려면 SoW·SLM까지 전반 설계 필요

## III. SoW·SLA·SLM 연계 시 고려사항 [보충]

| 구분 | 항목 | 설명 |
|---|---|---|
| 설계 | SoW 명확화 | 범위 모호 시 SLA 지표 도출 불가, 분쟁 발생 |
| 운영 | 측정 자동화 | ITSM 도구로 가용성·응답시간 등 지표 자동 수집 |
| 개선 | 환류 체계 | 정기 리뷰로 SoW·SLA 개정, SLO·에러버짓 연계 |
- SLM 평가 결과를 보상체계와 SoW·SLA 개정으로 연결하는 지속 개선 구조가 핵심

"끝"

> 출제 이력: 118(SLM), 130·137(SLA), 139(공공 SLA). 2~4교시는 C5처럼 가. 관계 / 나. 등급별 SLA 평가지표(A1~A4) / 다. SLO·에러버짓으로 확장.

%% abbr:start %%
## 약어·두음 풀이
> 이 문서에 나온 약어 7개 · 두음 3개 · 전체 사전 [[기준_약어사전]] · [[기준_두음암기]] · 자동 생성(직접 고치지 말 것)

| 약어 | 뭐의 약자 | 해석 |
|---|---|---|
| **SoW** | Statement of Work | 과업내용서 — 업무 범위·책임 범위·서비스 프로세스 |
| **SLA** | Service Level Agreement | 서비스 수준 협약 — 제공자와 고객이 합의한 서비스 품질 수준 |
| **SLM** | Service Level Management | 서비스 수준 관리 — SLA를 측정·평가·개선하는 활동 |
| **IT** | Information Technology | 정보기술 |
| **ITSM** | IT Service Management | IT 서비스 관리 — 인력·조직·기술·프로세스로 IT 서비스를 관리 |
| **OLA** | Operational Level Agreement | 운영 수준 협약 — 서비스 제공 조직 내부 부서 간 협약 |
| **SLO** | Service Level Objective | 서비스 수준 목표 — SLA 안의 목표 수치 (예: 가용률 99.9%) |

| 두음 | 토픽 | 풀이 |
|---|---|---|
| **기소카메오메보** | SLA | 기본계약서·SoW·서비스 카탈로그·Metrics·Objectives·Measurement Criteria·보고(·보상체계) |
| **카스에오플로리엔** | SLM | 서비스 카탈로그·SLA·OLA·Service Quality Plan·Service Report·SLM 엔진 |
| **업책서** | SoW | 업무범위·책임범위·서비스 프로세스 |

%% abbr:end %%
