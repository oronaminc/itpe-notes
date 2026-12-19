---
도메인: 보안
토픽: SW 공급망 보안
중토픽: SBOM · AI BOM · AgBOM (자재명세서 계보)
암기법: "모툴캐날메 (AgBOM 구성: Models · Tools · Capabilities · Knowledge · Memory)"
기본: SBOM · 공급망 보안 · OSS 라이선스
기출: ["131-1-13", "134-3-3"]
엑셀중요도: 
요약: "SW 구성요소(SBOM) → 모델·데이터셋(AI BOM) → 에이전트 도구·메모리(AgBOM) · 형식 SPDX·CycloneDX·SWID · 국정원 가이드북 구성요소 명세서 관리와 연결"
상태: 정리
aliases: [SBOM, AIBOM, AI BOM, AI-BOM, ML-BOM, AgBOM, Agent BOM, 자재명세서, SW 자재명세서, AI 자재명세서, CBOM, VEX]
tags: [토픽, 한곳정리, 보안, 공급망, AI, 신기술]
description: SBOM에서 AI BOM, AgBOM으로 이어지는 자재명세서 계보 한 장 — 정의, 무엇을 적나, 표준 형식, 국내 제도, 실전 1교시 목차
---
# SBOM → AI BOM → AgBOM

> 정관 "다음 칸": SBOM(131-1-13 · 134-3-3, 컴시응 134-1-7) → AI BOM → AgBOM — [[예상_141회_신기술후보]] 8번
> 약어: BOM = Bill of Materials(자재명세서) · SBOM = Software BOM · AI BOM = AI Bill of Materials · AgBOM = Agent BOM

## 1. 계보 (무엇이 달라지나)

| 구분 | SBOM | AI BOM (ML-BOM) | AgBOM |
|---|---|---|---|
| 개념 | SW 구성요소 명세서 | AI 모델·데이터셋 명세서 | 에이전트 자재명세서 |
| 대상 | 라이브러리 · 버전 · 의존 관계 | 모델 · 데이터셋 · 출처(Provenance) | 모델 · 도구 · 역량 · 지식 · 메모리 |
| 성격 | 정적 (빌드 시점) | 정적 + 학습 이력 | **동적** (실행 중 바뀜) |
| 목적 | 취약점·라이선스 추적 | 오염·백도어·편향 추적 | 에이전트 권한·행위 추적 |
| 형식 | SPDX · CycloneDX · SWID | CycloneDX ML-BOM · SPDX 3.0 AI 프로파일 | OWASP AOS(Agent Observability Standard) |

- 요약: 정적 SW 구성 → 모델·데이터셋 → 에이전트 도구·메모리(동적) 로 범위가 넓어짐
- 볼트 근거: [[기준_필수용어]] (AI BOM 행 · SBOM → AI BOM → AgBOM 행) · [[예상_AI에이전트통제]] (AgBOM = OWASP AOS)

## 2. AI BOM 에 적는 것

| 묶음 | 항목 | 관련 도구·문서 |
|---|---|---|
| 모델 | 구조 · 가중치 · 버전 · 라이선스 | Model Card · Model Registry |
| 데이터 | 데이터셋 · 출처 · 전처리 이력 | 데이터 수집 명세서 |
| 환경 | 프레임워크 · 라이브러리 · 인프라 | 기존 SBOM 과 연결 |

- 요약: 국정원 AI 보안 가이드북의 **데이터 수집 명세서 관리(M10) · AI 시스템 구성요소 명세서 관리(M11)** 가 국내 근거 → [[보안_AI보안_위협과_대책]]
- `[보충]` 표의 "환경" 행과 세부 항목은 CycloneDX ML-BOM·SPDX AI 프로파일의 일반 구성을 묶은 것

## 3. 표준·제도 (간글용)

| 구분 | 이름 | 한 줄 |
|---|---|---|
| 형식 | SPDX (Software Package Data Exchange) | 리눅스 재단, 3.0(2024.4)에서 AI·Dataset 프로파일 추가 |
| | CycloneDX | OWASP, 1.5(2023.6)부터 ML-BOM 지원 |
| | SWID (Software Identification) 태그 | ISO/IEC 19770-2 `[보충]` |
| 국외 | SBOM for AI 최소 요소 | G7·CISA 공동 발표 (2026.5) `[확인 필요]` |
| | EU CRA (Cyber Resilience Act) | 제품 SBOM 작성 의무 |
| 국내 | SW 공급망 보안 로드맵 (2026.6) | 3대 전략 · 공공 SBOM 2027 단계 적용 |

- 요약: 형식은 SPDX·CycloneDX 두 갈래, AI 쪽은 "SBOM 에 덧붙이는" 방식
- 근거: 국내·EU 는 [[법지침가이드_141예상]], 형식·G7 은 [리눅스 재단 SPDX AI BOM 보고서](https://www.linuxfoundation.org/hubfs/LF%20Research/lfr_spdx_aibom_102524a.pdf) · [AI BOM 설명(Palo Alto Networks)](https://www.paloaltonetworks.com/cyberpedia/what-is-an-ai-bom) · [AI BOM 정리(Security Boulevard)](https://securityboulevard.com/2026/11/the-ai-bill-of-materials-how-to-inventory-your-ai-supply-chain/)
- `[확인 필요]` G7 문서 이름·날짜는 검색 결과 기준 — 원문 대조 못 함

## 4. 같이 나오는 이름 `[보충]`

| 이름 | 풀이 | 한 줄 |
|---|---|---|
| VEX | Vulnerability Exploitability eXchange | SBOM 의 취약점이 실제로 악용 가능한지 알려 주는 문서 |
| CBOM | Cryptography BOM | 암호 알고리즘·키 목록 — 양자내성암호(PQC) 전환 때 씀 |
| HBOM | Hardware BOM | 칩·부품 목록 |
| ML-BOM | Machine Learning BOM | CycloneDX 의 AI BOM 이름 |

- 요약: 2026 모의에 VEX·AI-BOM 이 같이 나옴 ([[스토리_보안]])

## 5. 실전 1교시 목차 (예: AI BOM)

| 단락 | 내용 |
|---|---|
| I. 정의 | "모델·데이터셋 출처"를 적은 AI 자재명세서, (특징) 출처 추적 · 무결성 · 투명성 |
| II. 구성 | 가. 그림 — 데이터 → 모델 → 서비스, 단계마다 명세 나. 3칸 표 `모델 │ 데이터 │ 환경` |
| III. 비교 | SBOM │ AI BOM │ AgBOM 2칸·3칸 비교 (대상 · 성격 · 형식) |
