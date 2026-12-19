# 예상 문제: AI 에이전트 통제 축 (141·142회 후보, 추정)

배경: 140회까지는 "AI를 쓰는 것"(LLM, RAG, 학습데이터)이 중심. 2026년 하반기 발표는 "AI 에이전트를 통제하는 것"(권한, 레드티밍, AgBOM, 사람 승인, 실행 중단)에 집중.
연결 고전 블록: 접근통제(최소 권한·RBAC/ABAC), IAM, 침투 테스트, 위협 모델링, 감사로그, SBOM, 제로트러스트, 거버넌스, 관측성.

## 근거 레퍼런스
| 자료 | 발표 |
|---|---|
| 과기정통부 AI 보안 위협 대응 매뉴얼 + AI 보안 레드티밍 가이드 | 2026.7.8 |
| KISA AI 보안 가이드 2.0 개발 착수 (자율 에이전트·피지컬 AI: 권한 제한, 위변조 방지 로그, 고위험 작업 사람 승인, 실시간 개입·중단) | 2026.9.15 |
| 배경훈 부총리 "에이전트별 보안체계 마련" (모두의 AI) | 2026.7.13 |
| OWASP Top 10 for Agentic Applications (ASI01~10) | 2025.12.9 |
| OWASP Top 10 for LLM 2026 (Excessive Agency 3위, Hidden Context Exposure 신설) | 2026.8.3 |
| OWASP Agent Control Standard(ACS) v0.1 / AgBOM은 OWASP Agent Observability Standard(AOS) Inspect 스펙 (CycloneDX·SPDX·SWID) | 2026.9.1~2 |
| Gartner Hype Cycle for Agentic AI 2026 (거버넌스·보안, FinOps, ADLC, Context Graph, Agent Experience) | 2026.4.15 |
| NIST CAISI AI Agent Standards Initiative | 2026.2.17 |
| NIST NCCoE AI 에이전트 신원·인가 개념 문서 | 2026.2.5 |
| NIST IR 8596 사이버보안 프레임워크 AI 프로파일(초안) | 2025.12 |
| SW 공급망 보안 로드맵 (2027 공공 SBOM 제도화 예정) | 2026.6.24 |
| ISO/IEC 27090 AI 보안 가이드 (레드티밍·위협 모델링 포함) | 2026.10 발행 예정 |

---

## 1교시 (10점) 후보 13개

| # | 문제 | 기본 블록 | 답안 III 차별화 |
|---|---|---|---|
| 1 | AI 레드티밍(AI Red Teaming) | 침투 테스트, 위협 모델링 | 전통적 침투테스트와 비교표 |
| 2 | 에이전트 목표 탈취(Agent Goal Hijack) | 프롬프트 인젝션 | OWASP Agentic Top 10 위치 |
| 3 | AgBOM(Agent Bill of Materials) | SBOM | SBOM·AI BOM·AgBOM 비교 |
| 4 | HITL과 HOTL 비교 | 사람 승인 절차 | 고위험 작업 승인 기준 |
| 5 | AI 에이전트 킬 스위치(Kill Switch) | 장애 대응·Circuit Breaker | KISA 가이드 2.0 통제 항목 |
| 6 | 과도한 대리권(Excessive Agency) | 최소 권한 원칙 | 기능·권한·자율성 3요소 제한 |
| 7 | AI 가드레일(Guardrail) | 입력 검증·출력 필터링 | 입력·출력·실행 가드레일 비교 |
| 8 | 에이전트 위임 인가(Delegated Authorization) | OAuth 2.0, 토큰 | 단기 자격증명·Token Exchange |
| 9 | A2A(Agent2Agent)와 MCP 비교 | API·프로토콜 | 에이전트↔도구 vs 에이전트↔에이전트 |
| 10 | ADLC(Agent Development Life Cycle) | SDLC | SDLC와 단계 비교 |
| 11 | 컨텍스트 엔지니어링 / Context Graph | 지식그래프, RAG | 프롬프트·하네스 엔지니어링 비교 |
| 12 | FinOps for Agentic AI | 클라우드 FinOps | 토큰·도구 호출 비용 통제 |
| 13 | ISO/IEC 42005 AI 시스템 영향평가 | 개인정보 영향평가 | AI기본법 고영향 AI 연계 |

---

## 2~4교시 (25점) 후보 8개

### ① AI 에이전트 보안 통제 (시나리오형)
A기업은 업무 자동화를 위해 자율형 AI 에이전트를 도입하고자 한다. 다음을 설명하시오.
가. AI 에이전트의 주요 보안 위협 (OWASP Top 10 for Agentic Applications 중심)
나. AI 에이전트 통제 체계 (권한 제한, 사람 승인, 감사로그, 실행 중단)
다. 제로트러스트 기반 AI 에이전트 보안 아키텍처
- 목차: I. 자율형 에이전트 확산과 통제 필요성 / II. 위협 표 (목표 탈취·도구 오용·신원·권한 남용·연쇄 실패) / III. 통제 4요소 표 / IV. ZT 아키텍처 그림 (PEP·PDP, 에이전트 신원, 지속 검증)

### ② AI 레드티밍 (가이드형)
과학기술정보통신부는 2026년 7월 AI 보안 레드티밍 가이드를 발간하였다. 다음을 설명하시오.
가. AI 레드티밍의 개념과 필요성
나. AI 레드티밍 수행 절차
다. 전통적 침투 테스트와 AI 레드티밍의 비교
- 목차: I. AI 고유 위협과 레드티밍 / II. 개념·필요성 / III. 절차 (범위 정의 → 위협 시나리오 → 공격 수행 → 평가 → 개선) / IV. 비교표 (대상·기법·평가 기준)

### ③ 에이전트 신원·인가 (NHI 확장)
AI 에이전트가 사용자를 대신해 시스템에 접근하는 사례가 늘고 있다. 다음을 설명하시오.
가. 비인간 신원(NHI)과 AI 에이전트 신원의 개념
나. 에이전트 위임 인가 방식 (OAuth 2.0 Token Exchange, 단기 자격증명)
다. 에이전트 행위 추적·감사 방안
- 고전 블록: IAM, 접근통제, PKI, 감사로그 / 근거: 140회 NHI, NIST NCCoE 문서

### ④ AI 공급망 보안 (로드맵형)
과학기술정보통신부와 국가정보원은 SW 공급망 보안 로드맵을 발표하고 공공부문 SBOM 제도화를 추진하고 있다. 다음을 설명하시오.
가. SBOM, AI BOM, AgBOM의 비교
나. 공공부문 SBOM 도입 절차와 고려사항
다. AI 모델·데이터셋 공급망 검증 방안
- 고전 블록: SBOM, 형상관리, 오픈소스 라이선스(140회)

### ⑤ OWASP LLM Top 10 개정 (표준 개정형)
OWASP는 2026년 LLM 애플리케이션 Top 10을 개정하였다. 다음을 설명하시오.
가. 2025년판 대비 주요 변경 사항
나. 과도한 대리권(Excessive Agency)과 숨겨진 컨텍스트 노출(Hidden Context Exposure)의 위협과 대응
다. LLM 애플리케이션 보안 테스트 방안
- 고전 블록: OWASP Top 10, 시큐어코딩 / 근거: 136회 2025판 기출

### ⑥ 다중 에이전트 거버넌스
가. 다중 에이전트 시스템의 연쇄 실패(Cascading Failure) 원인
나. 오케스트레이션과 관측성 확보 방안 (OpenTelemetry)
다. 에이전틱 AI 거버넌스 체계 (ISO/IEC 42001 연계)
- 고전 블록: 분산 시스템 장애, 모니터링·관측가능성, IT 거버넌스 / 근거: 139회 MAS

### ⑦ AI 영향평가와 고영향 AI
가. ISO/IEC 42005 AI 시스템 영향평가 절차
나. 인공지능기본법상 고영향 AI 사업자의 책무
다. ISO/IEC 42001·23894와 42005의 관계
- 고전 블록: 개인정보 영향평가, 위험관리 / 근거: 140회 고영향 AI

### ⑧ 에이전트 운영과 비용 (FinOps·AgentOps)
가. AI 에이전트 운영 비용 구조 (토큰, 도구 호출, 인프라)
나. FinOps for Agentic AI 비용 통제 방안
다. AgentOps 관측성 지표
- 고전 블록: 클라우드 FinOps, SLA·SLO, MLOps

---
답안: 답안지/답안_예상_1교시_AI에이전트통제.md, 답안지/답안_예상_2-4교시_AI에이전트통제.md

%% abbr:start %%
## 약어·두음 풀이
> 이 문서에 나온 약어 45개 · 전체 사전 [[기준_약어사전]] · [[기준_두음암기]] · 자동 생성(직접 고치지 말 것)

| 약어 | 뭐의 약자 | 해석 |
|---|---|---|
| **AI** | Artificial Intelligence | 인공지능 |
| **LLM** | Large Language Model | 대규모 언어모델 |
| **RAG** | Retrieval-Augmented Generation | 검색 증강 생성 — 외부 문서를 찾아 답변에 반영 |
| **AgBOM** | Agent Bill of Materials | 에이전트 자재명세서 — 모델·도구·역량·지식·메모리 목록 |
| **RBAC** | Role-Based Access Control | 역할 기반 접근통제 |
| **ABAC** | Attribute-Based Access Control | 속성 기반 접근통제 |
| **IAM** | Identity and Access Management | 신원·접근 관리 |
| **SBOM** | Software Bill of Materials | 소프트웨어 자재명세서 — SW 구성요소·버전·라이선스 목록 |
| **KISA** | Korea Internet & Security Agency | 한국인터넷진흥원 |
| **OWASP** | Open Worldwide Application Security Project | 오픈 웹·앱 보안 프로젝트 (구 Open Web Application Security Project) |
| **ACS** | Agent Control Standard | 에이전트 통제 표준 (OWASP, 2026) |
| **AOS** | Agent Observability Standard | 에이전트 관측 표준 (OWASP) |
| **CycloneDX** | CycloneDX | OWASP의 SBOM 표준 형식 (약어 아님) |
| **SPDX** | Software Package Data Exchange | SW 패키지 데이터 교환 형식 (SBOM 표준, ISO/IEC 5962) |
| **SWID** | Software Identification Tag | SW 식별 태그 (ISO/IEC 19770-2) |
| **FinOps** | Finance + DevOps | 클라우드 비용 최적화 운영 — Inform·Optimize·Operate |
| **ADLC** | Agent Development Life Cycle | 에이전트 개발 생명주기 — 설계·구축·평가·배포·관측·통제 |
| **NIST** | National Institute of Standards and Technology | 미국 국립표준기술연구소 |
| **CAISI** | Center for AI Standards and Innovation | NIST AI 표준·혁신 센터 |
| **NCCoE** | National Cybersecurity Center of Excellence | NIST 국가 사이버보안 우수센터 |
| **IR** | Interagency / Internal Report | NIST 보고서 (NIST IR) |
| **SW** | Software | 소프트웨어 |
| **ISO** | International Organization for Standardization | 국제표준화기구 |
| **IEC** | International Electrotechnical Commission | 국제전기기술위원회 |
| **BOM** | Bill of Materials | 자재명세서 |
| **HITL** | Human-in-the-Loop | 사람이 승인해야 실행 (사전 승인형) |
| **HOTL** | Human-on-the-Loop | AI가 실행하고 사람이 감시·개입 (감독형) |
| **OAuth** | Open Authorization | 개방형 인가 표준 |
| **A2A** | Agent-to-Agent Protocol | 에이전트 간 통신 프로토콜 |
| **Agent2Agent** | Agent-to-Agent Protocol | 에이전트 간 통신 프로토콜 (A2A) |
| **MCP** | Model Context Protocol | 모델 컨텍스트 프로토콜 — 에이전트 ↔ 도구 연결 표준 |
| **API** | Application Programming Interface | 응용 프로그램 인터페이스 |
| **SDLC** | Software Development Life Cycle | 소프트웨어 개발 생명주기 |
| **ZT** | Zero Trust | 제로트러스트 — 항상 검증, 최소 권한 |
| **PEP** | Policy Enforcement Point | 정책 집행 지점 |
| **PDP** | Policy Decision Point | 정책 결정 지점 |
| **NHI** | Non-Human Identity | 비인간 신원 — 서비스 계정·API 키·에이전트 |
| **PKI** | Public Key Infrastructure | 공개키 기반구조 |
| **IT** | Information Technology | 정보기술 |
| **MAS** | Multi-Agent System | 다중 에이전트 시스템 |
| **AgentOps** | Agent + Operations | AI 에이전트 운영 체계 |
| **SLA** | Service Level Agreement | 서비스 수준 협약 — 제공자와 고객이 합의한 서비스 품질 수준 |
| **SLO** | Service Level Objective | 서비스 수준 목표 — SLA 안의 목표 수치 (예: 가용률 99.9%) |
| **MLOps** | Machine Learning + Operations | 머신러닝 모델 개발·배포·운영 체계 |
| **ASI01** | OWASP Top 10 for Agentic Applications (ASI = Agentic Security Initiative) | ASI01 Agent Goal Hijack(에이전트 목표 탈취) |

%% abbr:end %%
