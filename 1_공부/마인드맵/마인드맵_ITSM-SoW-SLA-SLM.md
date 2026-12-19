---
도메인: IT경영
토픽: [ITSM, SoW, SLA, SLM]
기출: [118, 130, 133, 137, 139]
두음: [인조기프, 업책서, 기소카메오메보, 카스에오플로리엔]
tags: [마인드맵]
---
# ITSM · SoW · SLA · SLM 키워드 마인드맵

```mindelixir
- 서비스 수준 관리 (범위 → 수준 → 관리)
  - ITSM [^itsm] {"color": "#ffffff", "background": "#6b4fbb", "fontSize": "18"}
    - 인 · 인력 (People)
    - 조 · 조직 (Organization)
    - 기 · 기술 (Technology)
    - 프 · 프로세스 (Process)
    - }:4 인조기프
    - 표준: ISO 20000 · ITIL 4 {"color": "#6b4fbb"}
    - 프로세스: 변경 · 릴리스 · 설계·전환 {"color": "#6b4fbb"}
  - SoW [^sow] {"color": "#ffffff", "background": "#0f8b8d", "fontSize": "18"}
    - 업 · 업무범위 (무엇을)
    - 책 · 책임범위 (누가)
    - 서 · 서비스 프로세스 (어떻게)
    - }:3 업책서
    - 작업 정의 · 산출물 → SLA 구성요소 {"color": "#0f8b8d"}
  - SLA [^sla] {"color": "#ffffff", "background": "#2a56c6", "fontSize": "18"}
    - 기 · 기본계약서
    - 소 · SoW (업무 범위)
    - 카 · 서비스 카탈로그
    - 메 · Metrics (측정 지표)
    - 오 · Objectives (목표 수준)
    - 메 · Measurement Criteria (측정 기준)
    - 보 · 보고 · 보상체계 (페널티)
    - }:7 기소카메오메보
    - SLO · SLR · 가동률 · 공공 A1~A4 {"color": "#2a56c6"}
  - SLM [^slm] {"color": "#ffffff", "background": "#d9622b", "fontSize": "18"}
    - 카 · 서비스 카탈로그
    - 스 · SLA (합의 수준)
    - 오 · OLA (내부 협약)
    - 플 · Service Quality Plan (품질 계획)
    - 리 · Service Report (보고서)
    - 엔 · SLM 엔진 (측정 자동화)
    - }:6 카스에오플로리엔
    - 측정 → 평가 → 개선 → 환류 {"color": "#d9622b"}
  - > [^sow] >-구성요소-> [^sla]
  - > [^sla] >-관리 대상-> [^slm]
  - > [^slm] >-환류 (SoW·SLA 개정)-> [^sow]
```

## 암기용 완성본 (이미지)
![[마인드맵_ITSM-SoW-SLA-SLM.png]]

## 연결
- 관련 답안: [[답안_예상_1교시_SoW-SLA-SLM]] · [[답안_149기2주_1-15_ITSM]] · [[답안_149기2주_1-16_SLA]]
- 두음 전체: [[기준_두음암기]] · 마인드맵 쓰는 법: [[기준_마인드맵_작성법]]

%% abbr:start %%
## 약어·두음 풀이
> 이 문서에 나온 약어 10개 · 두음 4개 · 전체 사전 [[기준_약어사전]] · [[기준_두음암기]] · 자동 생성(직접 고치지 말 것)

| 약어 | 뭐의 약자 | 해석 |
|---|---|---|
| **IT** | Information Technology | 정보기술 |
| **ITSM** | IT Service Management | IT 서비스 관리 — 인력·조직·기술·프로세스로 IT 서비스를 관리 |
| **SoW** | Statement of Work | 과업내용서 — 업무 범위·책임 범위·서비스 프로세스 |
| **SLA** | Service Level Agreement | 서비스 수준 협약 — 제공자와 고객이 합의한 서비스 품질 수준 |
| **SLM** | Service Level Management | 서비스 수준 관리 — SLA를 측정·평가·개선하는 활동 |
| **ISO** | International Organization for Standardization | 국제표준화기구 |
| **ITIL** | IT Infrastructure Library | IT 인프라 라이브러리 — ITSM 모범사례 프레임워크 |
| **SLO** | Service Level Objective | 서비스 수준 목표 — SLA 안의 목표 수치 (예: 가용률 99.9%) |
| **SLR** | Service Level Requirements | 서비스 수준 요구사항 (ITIL) · 문맥에 따라 Service Level Report(서비스 수준 보고서) |
| **OLA** | Operational Level Agreement | 운영 수준 협약 — 서비스 제공 조직 내부 부서 간 협약 |

| 두음 | 토픽 | 풀이 |
|---|---|---|
| **인조기프** | ITSM | 인력·조직·기술·프로세스 |
| **업책서** | SoW | 업무범위·책임범위·서비스 프로세스 |
| **기소카메오메보** | SLA | 기본계약서·SoW·서비스 카탈로그·Metrics·Objectives·Measurement Criteria·보고(·보상체계) |
| **카스에오플로리엔** | SLM | 서비스 카탈로그·SLA·OLA·Service Quality Plan·Service Report·SLM 엔진 |

%% abbr:end %%
