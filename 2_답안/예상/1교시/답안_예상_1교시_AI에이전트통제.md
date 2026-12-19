# 1교시 답안지: AI 에이전트 통제 (13문제)

문제 출처: 예상_AI에이전트통제.md 1교시 후보

## 읽는 법
- 형식: 135~140회 ITPE 해설집 포맷 (헤더 표 → I.→가.→나., 3단 표, 표·그림 아래 "- 요약 1줄", "끝")
- 근거: 각 답안 끝 인용 블록. "근거(주신 자료)" = 기필반 교재·서브노트·모범답안·해설집·IT경영전략 엑셀. "보충(외부)" = 웹에서 확인한 자료(URL 표기)
- 본문 줄 끝 [보충] = 주신 자료에 없어 외부 자료로 채운 줄. "(원문 확인 필요)" = 확인 못 한 부분
- **쓰는 시험 주의: 여기 답안은 공부용이라 실제 분량의 약 2~3배.** 시험장에서는 1줄 17~18자, 1교시 1문제 1.2~1.4쪽(약 400~500자), 표 칸은 2~4단어 구문, 문장 금지. 실전 분량 예시는 기준_표그림문구.md 0번

## 목차
- A01. AI 레드티밍(AI Red Teaming)
- A02. 에이전트 목표 탈취(Agent Goal Hijack)
- A03. AgBOM(Agent Bill of Materials)
- A04. HITL(Human-in-the-Loop)과 HOTL(Human-on-the-Loop) 비교
- A05. AI 에이전트 킬 스위치(Kill Switch)
- A06. 과도한 대리권(Excessive Agency)
- A07. AI 가드레일(Guardrail)
- A08. 에이전트 위임 인가(Delegated Authorization)
- A09. A2A(Agent2Agent)와 MCP(Model Context Protocol) 비교
- A10. ADLC(Agent Development Life Cycle)
- A11. 컨텍스트 엔지니어링(Context Engineering)
- A12. FinOps for Agentic AI
- A13. ISO/IEC 42005 AI 시스템 영향평가

---

## A01. AI 레드티밍(AI Red Teaming)

| 항목 | 내용 |
|---|---|
| 문제 | AI 레드티밍(AI Red Teaming) |
| 도메인 / 난이도 | 보안 / 중 |
| 키워드 | 레드팀, 블랙박스·화이트박스·그레이박스, 준비·이행·결과 보고(준이결), 공격 시나리오, 조치 우선순위, 침투 테스트 |
| 출제배경 | 과기정통부·KISA 「AI 보안 레드티밍 가이드」(2026.7) 발간, AI 에이전트 확산으로 공격자 관점의 사전 검증 필요성 증대 |
| 참고문헌 | 과기정통부·KISA AI 보안 레드티밍 가이드(2026.7), ITPE 140회 해설집, ITPE 서브노트 |

### I. 공격자 관점 선제 검증, AI 레드티밍의 개념
- 악의적인 공격자의 관점에서 시스템·네트워크 또는 인공지능 모델의 허점과 취약점을 선제적으로 테스트하여 방어력을 강화하는 모의 공격 및 검증 프로세스
- 적대적 역할·관점을 취하는 독립 그룹(레드팀)이 AI 시스템을 분석해 취약점을 찾고 보안 대책을 제시하는 활동 전체 [보충]
- (특징) 위험도·자원·인력·내부 정보 접근 수준에 따른 수행 방식 선정 / Prompt Injection·Jailbreak·권한오남용·Agent 통제우회 시나리오 검증

### II. AI 레드티밍의 수행 체계와 구성요소
#### 가. AI 레드티밍 수행 체계 개념도
```text
 ┌──────────┐   ┌──────────┐   ┌───────────────────────────┐   ┌──────────┐
 │ 방법론    │──▶│ 레드팀    │──▶│ 수행 프로세스(준이결)        │──▶│ 조치      │
 │ 수행방식· │   │ 구성·관리  │   │ 준비 ─▶ 이행 ─▶ 결과 보고   │   │ 우선순위  │
 │ 접근수준  │   │ (6개 역할) │   └─────────────┬─────────────┘   │ 등급      │
 └──────────┘   └──────────┘                 ▼ 공격 시나리오     └────┬─────┘
                                [AI 모델·Agent·Tool·데이터(공격표면)]     │
                                         ▲                              │
                                         └──── 개선·재검증 ◀─────────────┘
```
- 대상 AI 시스템 특성과 조직 여건을 고려해 수행 방식·접근 수준을 선정한 후 준비·이행·결과 보고 3단계로 수행

#### 나. AI 레드티밍의 구성요소
| 구분 | 항목 | 설명 |
|---|---|---|
| 수행 방식 (접근 수준) | 블랙박스 / 화이트박스 / 그레이박스 | 입출력만 접근(외부 공격 유사) / 소스코드·아키텍처 전체 접근(심층 분석) / 일부 내부 정보 접근(절충) [보충] |
| 레드팀 구성 | 6개 역할 | 리더·PM, AI 레드팀 전문가, 보안 테스트 전문가, AI 엔지니어, AI 법률 자문가, 도메인 전문가 [보충] |
| 수행 프로세스 | 준비 → 이행 → 결과 보고 | 준이결 3단계, 일회성이 아닌 개발·배포·모니터링 전반의 지속 활동 [보충] |
| 공격 시나리오 | 9개 문서화 항목 | 시나리오 명, 공격 표면, 적용 페르소나, 공격 유형, 사전 조건, 실행 절차, 판정 기준, 영향도, 기록 항목 [보충] |
| 공격 유형 | AI 특화 공격 | Prompt Injection, Jailbreak, 권한오남용, Agent 통제우회, Data/Model Poisoning, Adversarial Attack, Model Stealing |
| 조치 우선순위 | 4등급 | 매우 높음(즉시 조치·배포 보류) / 높음(배포 전 필수) / 중간(배포 후 패치) / 낮음(모니터링) [보충] |
- 접근 수준 선정 → 레드팀 구성 → 시나리오 기반 공격 → 등급별 조치로 AI 고유 취약점을 체계적으로 도출

### III. 전통적 침투 테스트와 AI 레드티밍 비교
| 구분 | 전통적 침투 테스트(모의해킹) | AI 레드티밍 |
|---|---|---|
| 정의 | 실제 해커의 도구·기법으로 정보시스템 침투 가능성을 진단하는 선의의 해킹 | 공격자 관점에서 AI 모델·Agent·업무흐름의 취약성과 우회 가능성 검증 |
| 점검 대상 | 서버·네트워크·WEB/WAS·DBMS·보안장비 등 IT 시스템 | AI 모델과 동작(모델·Agent·Tool·학습데이터) [보충] |
| 주요 도구 | AppScan, 버프 스위트, 메타스플로잇 등 침투 테스트 도구 | AI 평가 프레임워크·데이터셋 [보충] |
| 공격 기법 | SQL Injection, XSS 등 구현 오류·설정 취약점 | Prompt Injection, Jailbreak, Poisoning, Agent 통제우회 |
| 점검 관점 | 보안 강화 | 보안 + 안전·품질·성능, AI 시스템 안전성 강화 [보충] |
| 필요 전문성 | 보안·시스템·네트워크 | AI/ML·데이터·AI 신뢰성 지식 [보충] |
| 수행 시점 | SDLC 테스트 단계 위험분석 및 침투 테스트(Seven Touch Points) | 개발·배포·모니터링 전 단계 지속 수행 [보충] |
- AI 레드티밍은 침투 테스트의 공격자 관점을 계승하되 대상을 AI 모델의 확률적 동작과 에이전트 행위까지 확장한 검증 활동
끝
> 근거(주신 자료): 인공지능AI 법 지침 가이드 표준 V8.5(AI 보안 레드티밍 가이드), 140회 해설집 2교시 6번, ITPE 보안 v1.0(김병권 암기노트), SE_082 동적분석, 121회 해설집 4교시(Seven Touch Points), SW사업 대가산정 가이드 2025, 인공지능AI 전체본 V9.7(AI 감리 보안 점검사항)
> 보충(외부): 레드팀 정의·수행 방식 설명·레드팀 6개 역할·시나리오 9항목·조치 우선순위·사이버보안 vs AI 레드티밍 비교 — PyTorch KR 「AI 보안 레드티밍 가이드 소개」(https://discuss.pytorch.kr/t/kisa-ai-ai-pdf-69p/11535) / 발간 2026.7.8·ISO/IEC 42119-7 기반 — 디지털데일리(https://www.ddaily.co.kr/page/view/2026070810393444890)

---

## A02. 에이전트 목표 탈취(Agent Goal Hijack)

| 항목 | 내용 |
|---|---|
| 문제 | 에이전트 목표 탈취(Agent Goal Hijack) |
| 도메인 / 난이도 | 보안 / 중 |
| 키워드 | ASI01, 간접 프롬프트 인젝션, 계획·의사결정 경로 변경, 비인가 Tool Chain, 목표 통제, Runtime Guardrail |
| 출제배경 | OWASP Top 10 for Agentic Applications(2025.12.9) 1순위 위협으로 선정, 자율형 에이전트 도입 확산에 따른 통제 필요성 증대 |
| 참고문헌 | OWASP Top 10 for Agentic Applications 2026, ITPE 138회·140회 해설집 |

### I. 에이전트 계획 경로의 탈취, 에이전트 목표 탈취의 개념
- 공격자가 악성 콘텐츠로 에이전트의 목표·지시·의사결정 경로를 변경하여 운영자가 의도하지 않은 결과를 추구하게 하는 공격 [보충]
- 단일 프롬프트가 아닌 다단계 워크플로우 전반의 계획·추론을 전환하는 프롬프트 인젝션의 에이전틱 확장형 공격 [보충]
- (특징) LLM 명령/데이터 구분 어려움 악용 / 겉으로는 정상 수행, 실제로는 공격자 의도 수행 / OWASP Agentic Top 10 ASI01

### II. 에이전트 목표 탈취의 공격 구조 및 유형
#### 가. 에이전트 목표 탈취 공격 개념도
```text
 [공격자] ── 악성 지시 은닉 ──▶ [이메일·문서·웹·RAG·Tool 출력]
                                        │ ② 외부소스 경유 주입
 [① 사용자 정상 목표] ──▶ ┌───────────────────────────┐
                          │ AI Agent : 계획→추론→도구 선택 │ ◀ ③ 목표·결정경로 변경
                          └─────────────┬─────────────┘
                                        ▼ ④ 의도치 않은 행위
               [비인가 Tool Chain 실행] → 데이터 유출·권한 오남용·잘못된 결정
```
- 시스템 정상 명령과 외부 악성 입력을 구분하지 못한 에이전트가 새로운 악성 목표를 자신의 계획으로 수용

#### 나. 에이전트 목표 탈취의 공격 유형
| 구분 | 공격 유형 | 설명 |
|---|---|---|
| 직접 주입 | 직접 지시 주입 | 원래 목표 무시 및 비인가 Tool Chain 실행을 직접 지시 [보충] |
| 간접 주입 | 콘텐츠 경유 주입 | 이메일·문서·웹페이지 등 외부소스에 악성 지시를 숨겨 에이전트가 신뢰 지시로 처리 |
| 계획 조작 | 점진적 계획 주입 | 미묘한 하위 목표(Sub-goal)를 단계적으로 삽입하여 계획 프레임워크 변형 [보충] |
| 추론 조작 | 반성 루프 트랩 | 무한 자기분석(Reflection) 사이클을 유발하여 정상 업무 수행 방해 [보충] |
| 기억 조작 | 메모리 축적 오염 | 잘못된 정보·공격 입력이 Agent 메모리에 축적되어 이후 목표·행동에 영향 |
- 직접·간접 주입으로 시작해 계획·추론·기억까지 오염시키며 다단계 실행 과정에서 피해가 증폭

### III. OWASP Agentic Top 10 내 위치 및 대응방안
#### 가. OWASP Top 10 for Agentic Applications 내 위치
| 구분 | 항목 | 항목 |
|---|---|---|
| ASI01~02 | **ASI01 에이전트 목표 탈취** | ASI02 도구 오용 및 악용 |
| ASI03~04 | ASI03 신원·권한 남용 | ASI04 에이전틱 공급망 침해 |
| ASI05~06 | ASI05 예기치 않은 코드 실행 | ASI06 메모리·컨텍스트 오염 |
| ASI07~08 | ASI07 안전하지 않은 에이전트 간 통신 | ASI08 연쇄 실패 |
| ASI09~10 | ASI09 인간-에이전트 신뢰 악용 | ASI10 악성(Rogue) 에이전트 |
- 에이전트 목표 탈취는 Agentic Top 10의 1순위(ASI01)로, LLM Top 10의 프롬프트 인젝션(LLM01)을 에이전트 환경으로 확장한 위협 [보충]

#### 나. 에이전트 목표 탈취 대응방안
| 구분 | 대응방안 | 설명 |
|---|---|---|
| 목표 통제 | Alignment·정책 제약 | AI의 목표·역할·금지행위 명확 정의, 정책 기반 행동범위 제한 |
| 입력 통제 | 문맥 격리·입력 정제 | 시스템 프롬프트와 사용자·외부 입력 분리, 악의적 구문 필터링 |
| 행동 통제 | Runtime Guardrail·Policy Engine | Tool 호출·데이터 이동 실시간 검증, 실행 전 목표 정합성 확인 후 허용·차단·승인요청 [보충] |
| 권한 통제 | Least Privilege·Tool Allowlist | Agent별 최소권한, 허가된 도구만 사용·호출횟수·금액 실행 한도 설정 |
| 인간 통제 | Human-in/on-the-Loop | 중요 의사결정·고위험 행동·외부 전송에 인간 승인 및 감독 |
| 상태·관제 | Memory 관리·감사로그·Kill Switch | 컨텍스트 신뢰성 검증, 전 행동 이력 추적, 이상행동 시 Agent 중지 |
- 최소 대리권(Least Agency)과 관측성을 기반으로 입력·목표·행동·권한을 다층 통제 [보충]
끝
> 근거(주신 자료): 138회 해설집 1교시 12번(프롬프트 인젝션), 136회 해설집 2교시 3번·4교시 5번(OWASP LLM Top 10 대응), 140회 해설집 2교시 6번(Loss of Control 위협·통제 방안)
> 보충(외부): ASI01 정의·다단계 워크플로우 설명·ASI01~10 명칭·발표일 — Speakeasy(https://www.speakeasy.com/blog/owasp-agentic-top-10-explained), OWASP GenAI(https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/) / 직접 지시 주입·점진적 계획 주입·반성 루프 트랩 — Promptfoo(https://www.promptfoo.dev/docs/red-team/owasp-agentic-ai/) / 정상 수행처럼 보이는 특성·Least Agency — HUMAN Security(https://www.humansecurity.com/learn/blog/owasp-top-10-agentic-applications/)

---

## A03. AgBOM(Agent Bill of Materials)

| 항목 | 내용 |
|---|---|
| 문제 | AgBOM(Agent Bill of Materials) |
| 도메인 / 난이도 | 보안 / 중 |
| 키워드 | OWASP AOS(Inspect), Inspectability, Models·Tools·Capabilities·Knowledge·Memory, MCP·A2A, CycloneDX·SPDX·SWID, 동적 갱신 |
| 출제배경 | OWASP GenAI 보안 프로젝트가 LLM Top 10 2026과 함께 Agent Control Standard·AgBOM 공개(2026.9.1~2), 과기정통부·국정원 SW 공급망 보안 로드맵(2026.6) |
| 참고문헌 | OWASP Agent Observability Standard(AOS) Inspect 스펙, CSA Research Note, ITPE 131·136·140회 해설집 |

### I. 에이전트 구성요소 가시성 확보, AgBOM의 개념
- AI 에이전트 시스템을 구성하는 모든 구성요소(모델·도구·MCP 서버·지식·메모리·의존성)의 메타데이터를 담은 종합 인벤토리 [보충]
- 에이전트가 사용하는 도구·모델·접근 데이터를 노출하여 검사 가능성(Inspectability)을 확보하는 OWASP Agent Observability Standard(AOS) Inspect 스펙의 인벤토리 [보충]
- (특징) 제조업 BOM → SW(SBOM) → 에이전트로 확장 / 구성요소 발견·변경·제거 시 동적 갱신 / 기존 SBOM 표준 확장

### II. AgBOM의 개념도 및 구성요소
#### 가. AgBOM 개념도
```text
 ┌────────────────────── AI Agent System ───────────────────────┐
 │ Models │ Tools(Local·MCP) │ Capabilities(A2A Agent Card·MCP 서버) │
 │ Knowledge(RAG) │ Memory │ Standard Packages(의존 SW)          │
 └──────────────────────────────┬───────────────────────────────┘
                                ▼ 발견·변경·제거 시 동적 갱신
              ┌──────────────────────────────────┐
              │ AgBOM 생성 (CycloneDX / SPDX / SWID) │
              └─────────────────┬────────────────┘
                                ▼
     [검사(Inspect)·추적(Trace, OpenTelemetry·OCSF)·런타임 통제·감사]
```
- 에이전트의 정적 패키지뿐 아니라 런타임에 연결되는 도구·모델·데이터까지 기계 판독 가능한 명세로 관리

#### 나. AgBOM의 구성요소
| 구분 | 항목 | 설명 |
|---|---|---|
| Standard Packages | name, description, version | 에이전트가 의존하는 일반 SW 패키지 (기존 SBOM 영역) [보충] |
| Models | name, version, endpoint, context window, args | 에이전트가 호출하는 LLM 모델 정보 [보충] |
| Capabilities | A2A Agent Card, 발견된 에이전트, MCP 서버·파라미터 | 연동·위임 가능한 외부 에이전트 및 MCP 서버 [보충] |
| Knowledge | name, schema, search type, search args | RAG 등 에이전트가 참조하는 지식원 [보충] |
| Memory | type, size, window size, path | 에이전트 기억 저장소 구성 [보충] |
| Tools | name, scheme, endpoint (Local·MCP Tool) | 에이전트가 호출 가능한 도구 [보충] |
| Formats | CycloneDX(Working draft), SPDX·SWID | 새 표준이 아닌 기존 SBOM 포맷 확장 [보충] |
- 도구·모델·지식·메모리를 식별하여 버전 추적, 보안 추적(Security Tracing), 규제 준수 근거로 활용 [보충]

### III. SBOM, AI BOM, AgBOM 비교
| 구분 | SBOM | AI BOM(Model BOM) | AgBOM |
|---|---|---|---|
| 정의 | SW 컴포넌트·구성요소 식별 메타데이터와 저작권·라이선스 정보를 포함하는 공식 SW 자재 명세서 | 모델·가중치·구성요소 및 라이선스 정보를 관리하는 명세서 | 에이전트 시스템 전 구성요소의 메타데이터 종합 인벤토리 [보충] |
| 관리 대상 | 오픈소스·라이브러리·패키지 | 기반 모델·어댑터·학습/평가 데이터셋·서빙 런타임 [보충] | 모델·도구·MCP 서버·A2A Capability·지식·메모리 [보충] |
| 핵심 항목 | 공급자명·타임스탬프·저작권자·구성요소명·버전·고유식별자·종속성 관계(7개) | 모델 용도·제약·위험(Model Card), 라이선스·이용조건, 출처(Provenance) | Models·Tools·Capabilities·Knowledge·Memory [보충] |
| 표준 포맷 | SPDX, CycloneDX, SWID | CycloneDX ML-BOM, SPDX 3 AI 프로파일 [보충] | CycloneDX·SPDX·SWID 확장 [보충] |
| 변경 관리 | SW 개발 주기(빌드·배포) 기준 갱신 | Model Registry로 모델 버전·배포상태·변경이력 관리 | 런타임 구성요소 발견·변경 시 동적 갱신 [보충] |
| 대응 위협 | OSS 취약점(CVE·KEV)·라이선스 위반 | 데이터·모델 중독, 공급망 취약점(LLM03·04) | 도구 오용(ASI02), 에이전틱 공급망 침해(ASI04) [보충] |
- SBOM이 "무엇으로 만들었나", AI BOM이 "어떤 모델·데이터로 학습했나"를 기록한다면 AgBOM은 "에이전트가 무엇에 접근·실행할 수 있나"까지 명세
끝
> 근거(주신 자료): 131회 해설집 1교시 13번(SBOM), 136회 해설집 4교시 4번(공급망 보안·SBOM 최소요건), 140회 해설집 2교시 2번(Model BOM·Model Registry·Model Card), 138회 해설집 1교시 12번(ML-BOM), 프로젝트관리 V6.2(SBOM 서브노트)
> 보충(외부): AgBOM 정의·구성요소 표·동적 갱신·포맷 — OWASP AOS Inspect with AgBOM(https://aos.owasp.org/spec/inspect/) / ACS·AgBOM 공개 2026.9.1~2·OpenTelemetry·OCSF — CSA Research Note(https://labs.cloudsecurityalliance.org/research/csa-research-note-owasp-genai-top10-2026-agent-control-stand/) / AI BOM 대상·CycloneDX ML-BOM·SPDX 3 AI 프로파일 — Wavect(https://wavect.io/blog/ai-bill-of-materials-cyclonedx-spdx-2026/) / ASI02·ASI04 명칭 — Speakeasy(https://www.speakeasy.com/blog/owasp-agentic-top-10-explained)

---

## A04. HITL(Human-in-the-Loop)과 HOTL(Human-on-the-Loop) 비교

| 항목 | 내용 |
|---|---|
| 문제 | HITL(Human-in-the-Loop)과 HOTL(Human-on-the-Loop) 비교 |
| 도메인 / 난이도 | 인공지능 / 하 |
| 키워드 | Human Oversight, 사전 승인, 감시·개입·중단, 고위험 작업, 비가역성, 단계적 자율성, 책임 주체 |
| 출제배경 | KISA AI 보안 가이드 2.0(2026.9 개발 착수)에서 고위험 작업 사람 사전 승인·실시간 개입 체계 요구, 자율형 에이전트 인간 통제 방식 구분 필요 |
| 참고문헌 | ITPE 137·139·140회 해설집, KISA AI 보안 가이드 2.0 보도, OWASP LLM06:2025 |

### I. 자율 AI의 인간 감독 방식, HITL과 HOTL의 개요
- HITL: AI의 각 의사결정·행위가 반영되기 전 사람이 승인하는 사전 승인형 인간 통제, 중요 행위·고위험 작업에 인간 승인 절차 적용
- HOTL: AI가 스스로 실행하고 사람은 감시하며 필요 시 개입·수정·중단하는 감독형 인간 통제 [보충]
- (공통) 고위험 AI 의사결정에 Human Oversight 적용 및 책임 주체 명확화

### II. HITL과 HOTL의 개념도 및 비교
#### 가. HITL과 HOTL 개념도
```text
 [HITL]  AI 판단 ──▶ ( 사람 승인 / 거부 ) ──▶ 실행 ──▶ 결과      ※ 실행 前 개입
 
 [HOTL]  AI 판단 ──▶ 실행 ──▶ 결과 ──▶ 알림·대시보드·샘플 검토
                      ▲                          │ (사람 감시)
                      └──── 개입·수정·중단 ◀──────┘ 이상 시        ※ 실행 中·後 개입
```
- 사람이 실행 경로 안(in)에서 관문 역할을 하는지, 경로 위(on)에서 감독 역할을 하는지가 핵심 차이

#### 나. HITL과 HOTL 비교
| 구분 | HITL(Human-in-the-Loop) | HOTL(Human-on-the-Loop) |
|---|---|---|
| 개입 시점 | 실행 전 | 실행 중·후 [보충] |
| 통제 방식 | 건별 명시적 승인(Sign-off) | 알림·대시보드·샘플 검토 기반 감시 후 개입 [보충] |
| 처리 지연 | 검토자 대기열 처리 속도에 의존 | 작업과 병행, 업무 비차단 [보충] |
| 확장성 | 검토자 수에 비례 | 시스템 처리 용량에 비례 [보충] |
| 책임 주체 | 건별 승인자 | 의사결정 흐름 전체의 감독자 [보충] |
| 적합 업무 | 고위험·비가역·규제 대상 작업 | 저위험·정형·대량 반복 업무 [보충] |
| 적용 사례 | MCP 민감행위 사용자 확인, MAS Pilot 단계 HITL 100% 적용 | MAS Scale 단계 고위험 영역만 인간 승인, 나머지 자율 수행 |
- HITL은 통제 강도·책임성, HOTL은 처리 속도·확장성에 강점이 있어 작업 위험도에 따라 혼합 적용

### III. 고위험 작업의 HITL 승인 기준
| 구분 | 승인 기준 | 설명 |
|---|---|---|
| 가역성 | 되돌릴 수 없는 작업 | 삭제·외부 전송 등 비가역 행위는 실행 전 사람 승인 [보충] |
| 영향도 | 오류 발생 시 비용·피해 범위 | 금전·계정 접근·권리에 영향을 주는 작업은 HITL 필수 [보충] |
| 권한 | 권한 변경·확대 행위 | 확인 없는 고영향 행위(문서 삭제 등)는 과도한 자율성 취약점 → 사용자 승인 요구 [보충] |
| 규제 | 규제 노출 정도 | 고영향 AI·규제 업무는 법·제도 준수 위해 사람 승인 및 고지 [보충] |
| 지연 허용도 | 승인 대기 허용 여부 | 지연 허용이 낮은 저위험 정형 업무는 HOTL 적용 [보충] |
| 신뢰 성숙도 | 단계적 자율성 | 초기 HITL 적용 후 Override율·감사 결과로 신뢰 입증 시 HOTL 전환 [보충] |
| 제도 요구 | KISA AI 보안 가이드 2.0 | 고위험 작업에 대한 사람의 사전 승인 절차 마련 요구 [보충] |
- 승인 여부는 시스템 단위가 아닌 작업(Action) 단위로 가역성·영향도·규제를 종합 판단 [보충]
끝
> 근거(주신 자료): 140회 해설집 2교시 6번(Human-in-the-Loop 인간 승인, Human-in/on-the-Loop·책임 주체), 139회 해설집 3교시 1번(MAS 단계적 도입 로드맵), 137회 해설집 2교시(MCP 민감행위 HITL 사용자 확인), 인공지능AI 전체본 V9.7(AI 감리 사용자 고지 및 HITL)
> 보충(외부): HOTL 정의·개입시점·지연·확장성·책임·적합 업무·승인 기준(가역성·오류비용·지연·규제)·단계적 자율성 — Decagon(https://decagon.ai/glossary/human-in-the-loop-vs-human-on-the-loop) / 과도한 자율성·사용자 승인 — OWASP LLM06:2025(https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) / 고위험 작업 사람 사전 승인 — KISA AI 보안 가이드 2.0 보도(https://busanhaps.com/tech/kisa-ai-security-guidelines-2-0-autonomous-agents/)

---

## A05. AI 에이전트 킬 스위치(Kill Switch)

| 항목 | 내용 |
|---|---|
| 문제 | AI 에이전트 킬 스위치(Kill Switch) |
| 도메인 / 난이도 | 보안 / 중 |
| 키워드 | 긴급 정지, Agent 중지, Tool 연결 차단, 세션 격리, Circuit Breaker, Policy Engine, 실시간 개입·중단 |
| 출제배경 | KISA AI 보안 가이드 2.0(2026.9.15 개발 착수)이 자율형 AI 에이전트·피지컬 AI 대상 실시간 개입·실행 중단 체계 요구 |
| 참고문헌 | ITPE 140회 해설집, ITPE 서브노트, KISA AI 보안 가이드 2.0 보도 |

### I. 자율 에이전트 폭주 차단, AI 에이전트 킬 스위치의 개념
- 시스템이나 장치의 전원을 즉시 차단하거나 특정 기능을 멈추는 긴급 정지 장치·기능을 AI 에이전트에 적용한 비상 통제 수단
- 이상행동 발생 시 Agent 중지, Tool 연결 차단, 세션 격리 등을 수행하는 AI 통제권 확보의 최종 방어선
- (특징) Circuit Breaker와 결합한 자동 차단 / 사람의 수동 개입(HOTL) / 워너크라이 킬스위치 도메인 등록으로 확산 저지 사례

### II. AI 에이전트 킬 스위치의 구성도 및 구성요소
#### 가. AI 에이전트 킬 스위치 구성도
```text
 [AI Agent] ── Tool 호출 ──▶ [Policy Engine·Runtime Guardrail] ──▶ [API·DB·외부시스템]
     │ 행동 이력                     │ 정책 위반·이상행동 탐지
     ▼                               ▼
 [실시간 모니터링·감사로그] ──▶ [Kill Switch 트리거] ◀── 사람 수동 개입(HOTL)
                                     │ 자동(임계치 초과 → Circuit Open)
          ┌───────────────┬──────────┴──────┬────────────────┐
       Agent 중지      Tool 연결 차단      세션 격리       Sandbox 격리 유지
```
- 탐지(모니터링) → 판단(정책) → 개입(사람·자동) → 차단(Kill Switch)의 폐루프 비상 통제 구조

#### 나. AI 에이전트 킬 스위치 구성요소
| 구분 | 구성요소 | 설명 |
|---|---|---|
| 탐지 | 실시간 모니터링·감사로그 | 계획·Prompt·응답·Tool 호출·권한변경 등 전 행동 이력 추적 |
| 판단 | Policy Engine | 정책 위반 행위를 실시간 판단하여 허용·차단·승인요청 등 자동 통제 |
| 개입 | Human-in/on-the-Loop | 중요 의사결정·고위험 행동·외부 전송에 인간 승인 및 감독 적용 |
| 차단 | Kill Switch | 이상행동 발생 시 Agent 중지, Tool 연결 차단, 세션 격리 등 긴급 통제 |
| 자동 차단 | Circuit Breaker | 임계치 초과 오류 시 Open, Half Open에서 일부 요청으로 상태 점검 후 Close 복귀, 재시도 폭주·연쇄장애 방지 |
| 격리 | Sandbox | 코드·명령 실행환경 격리로 호스트·운영시스템으로의 영향 확산 방지 |
| 검증 | 카오스 테스트 | 장애 주입으로 정상 상태 가설 검증, 복구시간 측정 등 회복력 확인 |
- 킬 스위치는 단독 기능이 아닌 모니터링·정책·격리와 연계된 다중 방어체계의 비상 통제 계층

### III. KISA AI 보안 가이드 2.0 통제 항목과 킬 스위치 연계
| 통제 항목 | 가이드 요구 내용 | 킬 스위치 연계 구현 |
|---|---|---|
| 권한 제한 | AI가 사용할 수 있는 권한과 접근 범위 제한 [보충] | Least Privilege·Tool Allowlist, 호출횟수·금액·데이터 범위 실행 한도로 폭주 영향범위 축소 |
| 위변조 방지 로그 | AI의 판단과 실행 내역을 위변조가 어려운 형태로 기록·보관 [보충] | Accountability·Traceability 확보, 중단 사유 판단 및 사후 분석 근거 |
| 고위험 작업 사람 승인 | 고위험 작업에 대한 사람의 사전 승인 절차 마련 [보충] | HITL 승인 거부 시 실행 차단, 승인 전 Tool 호출 보류 |
| 실시간 개입·중단 | 이상 발생 시 즉시 개입하거나 AI 실행을 중단하는 실시간 통제 체계 [보충] | Kill Switch(Agent 중지·Tool 차단·세션 격리) / Circuit Breaker 자동 차단 |
- 가이드 2.0은 자율형 AI 에이전트·피지컬 AI를 대상으로 하며(1.0은 2026.1 시행), 실시간 개입·중단 체계가 킬 스위치 기능에 해당 [보충]
끝
> 근거(주신 자료): SW공학 Part II V11.03(킬 스위치·카오스 테스트), 140회 해설집 2교시 6번(AI 통제권 확보 다중 방어·Kill Switch/Circuit Breaker, 거버넌스 Accountability·Traceability), 140회 해설집 2교시(서버리스 Circuit Breaker), 디자인패턴 및 개발 통합본 v1.1(Circuit Breaker), 디지털보안 IV V1.4(워너크라이 킬스위치)
> 보충(외부): KISA AI 보안 가이드 2.0 개발 착수(2026.9.15)·대상·4개 통제 항목 원문 표현·1.0 시행 시점·'킬스위치' 용어 미명시 — 부산햅스 보도(서울경제·로이터 인용)(https://busanhaps.com/tech/kisa-ai-security-guidelines-2-0-autonomous-agents/)

---

## A06. 과도한 대리권(Excessive Agency)

| 항목 | 내용 |
|---|---|
| 문제 | 과도한 대리권(Excessive Agency) |
| 도메인 / 난이도 | 보안 / 중 |
| 키워드 | OWASP LLM06, 과도한 기능·권한·자율성, 최소권한, Tool Allowlist, 사용자 승인, Complete Mediation |
| 출제배경 | OWASP LLM Top 10 2026(2026.8.3)에서 Excessive Agency가 6위→3위로 상승, AI 에이전트의 도구·권한 위임 확대 |
| 참고문헌 | OWASP Top 10 for LLM Applications 2025(LLM06)·2026, ITPE 136·140회 해설집 |

### I. 에이전트 피해 행위의 근본 원인, 과도한 대리권의 개념
- LLM이 지나치게 자율적인 행동을 수행하도록 허용되어, 인간의 직접적인 통제 없이 예기치 않은 결과나 악의적 행동이 발생하는 취약점
- 예상치 못한·모호한·조작된 LLM 출력에 대응해 피해 행위를 수행하게 만드는 구조적 취약점, 환각·프롬프트 인젝션이 주요 트리거 [보충]
- (특징) 과도한 기능·권한·자율성 3요소가 근본 원인 / 연결된 시스템 범위가 곧 피해 범위 / 140회 Loss of Control 위협 '과도한 자율권'

### II. 과도한 대리권의 발생 구조 및 원인
#### 가. 과도한 대리권 발생 구조도
```text
 [트리거] 환각(부실 프롬프트·약한 모델) / 프롬프트 인젝션 / 침해된 확장·Peer Agent
                                   ▼
            ┌──────────────── LLM Agent ────────────────┐
            │ ① 과도한 기능(Functionality) : 불필요 도구·기능 │
            │ ② 과도한 권한(Permissions)   : 고권한 계정 연결  │
            │ ③ 과도한 자율성(Autonomy)    : 승인 없는 고영향 행위│
            └─────────────────────┬─────────────────────┘
                                  ▼
       [피해 행위] 데이터 삭제·유출, 비인가 실행, 권한 확대, 연쇄 행동
```
- 트리거가 무엇이든 3요소 중 하나라도 과도하면 잘못된 출력이 실제 피해 행위로 전환 [보충]

#### 나. 과도한 대리권의 3요소별 원인
| 구분 | 원인 | 설명 |
|---|---|---|
| 기능 | 과도한 기능 | 불필요한 확장 기능 보유, 읽기 전용 도구에 수정·삭제 기능 포함, 대체된 확장 미제거, 셸 명령 미제한 [보충] |
| 권한 | 과도한 권한 | 하위 시스템 접근 권한 과다, 읽기 도구가 쓰기·삭제 가능한 DB 계정 사용, 공용 고권한 계정 사용 [보충] |
| 자율성 | 과도한 자율성 | 독립 검증·사용자 승인 없이 고영향 행위 수행, 확인 절차 없는 문서 삭제 [보충] |
| 연관 위협 | 권한 확대·도구 오남용·연쇄 행동 | Privilege Escalation, Tool/API Misuse, 계획→도구호출→재실행 반복으로 인간 통제범위 이탈 |
- 과도한 대리권은 부적절한 출력 처리(출력 검증 부족)와 달리 LLM에 부여된 기능·권한·자율성 자체의 과잉 문제 [보충]

### III. 기능·권한·자율성 3요소 제한 방안
| 구분 | 제한 방안 | 설명 |
|---|---|---|
| 기능 제한 | 확장 최소화·확장 기능 최소화·개방형 확장 회피 [보충] | Tool Allowlist로 허가된 API·도구만 사용, 명령어 화이트리스트 설정 |
| 권한 제한 | 확장 권한 최소화·사용자 컨텍스트 실행 [보충] | Agent별 최소권한(Least Privilege), RBAC/ABAC 기반 데이터·기능 접근범위 제한, 모델 실행 권한 최소화 |
| 자율성 제한 | 사용자 승인 필수 [보충] | 중요 의사결정·고위험 행동·외부 전송에 Human-in-the-Loop 인간 승인, 명령 실행 로깅·관리자 승인 |
| 공통 통제 | 완전한 중재(Complete Mediation)·입출력 정제 [보충] | 하위 시스템에서 권한 검증 수행, Policy Engine으로 허용·차단·승인요청 |
| 피해 한정 | 로깅·모니터링, 실행 속도 제한 [보충] | 전 행동 이력 감사로그, 호출횟수·금액·데이터 범위 실행 한도, Kill Switch |
- 기능은 필요한 도구만, 권한은 필요한 범위만, 자율성은 저위험 작업만 허용하는 최소 대리권 원칙 적용
끝
> 근거(주신 자료): 디지털시큐리티 V11.01(OWASP LLM Top 10 LLM06 과도한 대행, RBAC 최소권한), 136회 해설집 4교시 5번(과도한 대행 설계·운영 대응), 140회 해설집 2교시 6번(Loss of Control 위협·다중 방어 대응)
> 보충(외부): 취약점 설명·트리거·3요소 원인 예시·완화 전략 8개 및 피해 한정 2개·부적절한 출력 처리와의 차이 — OWASP LLM06:2025 Excessive Agency(https://genai.owasp.org/llmrisk/llm062025-excessive-agency/) / 2026판 6위→3위 상승·발표일 2026.8.3 — CSA Research Note(https://labs.cloudsecurityalliance.org/research/csa-research-note-owasp-genai-top10-2026-agent-control-stand/)

---

## A07. AI 가드레일(Guardrail)

| 항목 | 내용 |
|---|---|
| 문제 | AI 가드레일(Guardrail) |
| 도메인 / 난이도 | 인공지능 / 중 |
| 키워드 | 입력·출력 모니터링, Runtime Guardrail, 입력·대화·검색·실행·출력 레일, Policy Engine, 하네스 엔지니어링 |
| 출제배경 | 생성형 AI가 도구 연계·자율 실행형 에이전트로 발전하면서 프롬프트·응답뿐 아니라 행동·도구 호출까지 통제하는 가드레일 필요성 확대 |
| 참고문헌 | ITPE 인공지능 전체본 V9.7, ITPE 136·140회 해설집, NVIDIA NeMo Guardrails |

### I. 안전한 인공지능 사용, AI 가드레일의 개념
- LLM을 원하는 행동에 정렬시키고, 환각현상 등의 잠재적 위협을 완화하기 위해 LLM의 입력과 출력을 모니터링하는 알고리즘
- Prompt·응답뿐 아니라 Agent의 행동·Tool 호출·데이터 이동을 실시간 검증·차단하는 런타임 통제(Runtime Guardrail)
- (특징) 유해 프롬프트·비정상 도구호출·위험 행위의 사전 필터링 및 차단 / 하네스 엔지니어링의 안전성 통제(Guardrails, RBAC) 구성요소

### II. AI 가드레일의 구성도 및 구성요소
#### 가. AI 가드레일 구성도
```text
 [사용자 입력] ─▶ [입력 가드레일] ─▶ [   LLM / Agent   ] ─▶ [출력 가드레일] ─▶ [응답]
                  인젝션·민감정보        │   ▲  [검색 레일]      PII 마스킹·유해·
                  탐지·차단              ▼   │  RAG 컨텍스트     허위정보 검증
                                   [실행 가드레일] ─▶ [Tool·API·DB·코드 실행]
                                   Allowlist·권한·Sandbox·인간 승인
        ◀──────────── Policy Engine / 로깅·모니터링 (전 구간) ────────────▶
```
- LLM 상호작용의 단계별(입력→검색→실행→출력) 지점에 통제를 배치하고 정책 엔진·관제로 일원화

#### 나. AI 가드레일 구성요소
| 구분 | 구성요소 | 설명 |
|---|---|---|
| 입력 단계 | Input Rails | 애플리케이션 LLM 호출 전 사용자 메시지 검사 [보충] |
| 대화 단계 | Dialog Rails | 대화 흐름 유도 및 다음 단계 선택 [보충] |
| 검색 단계 | Retrieval Rails | 지식베이스·검색 컨텍스트 사용 시 검사 [보충] |
| 실행 단계 | Execution Rails | 사용자 정의 액션·도구의 입력과 출력 검증·통제 [보충] |
| 출력 단계 | Output Rails | 생성된 응답을 사용자에게 반환하기 전 검사 [보충] |
| 정책·관제 | Policy Engine·감사로그 | 정책 위반 실시간 판단(허용·차단·승인요청), Prompt·응답·Tool 호출 전 과정 추적·감사 |
- 단계별 레일과 정책 엔진의 결합으로 LLM 입출력부터 에이전트 행동까지 일관된 통제 실현

### III. 입력·출력·실행 가드레일 비교
| 구분 | 입력 가드레일 | 출력 가드레일 | 실행 가드레일 |
|---|---|---|---|
| 적용 시점 | LLM 호출 전 | 응답 반환 전 | Tool·액션 실행 전후 |
| 통제 대상 | 사용자 프롬프트, 외부소스 입력 | LLM 생성 응답 | Tool 호출·인자·결과, 데이터 이동 |
| 대응 위협 | 프롬프트 인젝션(LLM01), 무제한 소비(LLM10) | 민감정보 공개(LLM02), 부적절한 출력 처리(LLM05), 잘못된 정보(LLM09) | 과도한 대행(LLM06), 도구 오남용(Tool/API Misuse) |
| 주요 기법 | 입력 필터링·정규화, 시스템/사용자 명령 분리, 토큰 수·요청 크기 제한 | 출력 마스킹·PII 검출, 허용 응답 포맷 정의, 응답 출처 명시 | Tool Allowlist·실행 한도, Sandbox 격리, 인간 승인, Policy Engine |
| 운영 방식 | 악성 입력 탐지 로직·경고 시스템 연계 | 위험 응답 사후 필터링·금칙어 자동 차단 | 실시간 검증·차단, 이상 시 Kill Switch |
| 우회 시 영향 | 악성 지시가 모델에 유입 | 유해·기밀 정보가 사용자에게 노출 | 실제 시스템 변경·데이터 유출 |
- 입력·출력 가드레일은 LLM의 '응답'을, 실행 가드레일은 에이전트의 '행동'을 통제하므로 에이전트 환경에서는 3종 병행 적용
끝
> 근거(주신 자료): 인공지능AI 전체본 V9.7(AI guardrails 정의, 하네스 엔지니어링 구성요소), 140회 해설집 1교시 13번(프롬프트·하네스 엔지니어링 비교), 140회 해설집 2교시 6번(콘텐츠·행위 Guardrail, Runtime Guardrail, Policy Engine, 감사로그), 136회 해설집 4교시 5번(OWASP LLM 설계·운영 대응)
> 보충(외부): Input·Dialog·Retrieval·Execution·Output Rails 정의 — NVIDIA NeMo Guardrails How it works(https://docs.nvidia.com/nemo/guardrails/latest/about/how-it-works.html)

---

## A08. 에이전트 위임 인가(Delegated Authorization)

| 항목 | 내용 |
|---|---|
| 문제 | 에이전트 위임 인가(Delegated Authorization) |
| 도메인 / 난이도 | 보안 / 중 |
| 키워드 | OAuth 2.0, 위임(Delegation), Scope, Access Token, 단기 자격증명, Token Exchange(RFC 8693), act 클레임, 최소권한 |
| 출제배경 | AI 에이전트가 사용자를 대신해 API·시스템에 접근하는 사례 확산, 비인간 신원(NHI)의 과도한 권한·자격증명 장기 사용 위험 대응을 위한 위임 인가 체계 필요 |
| 참고문헌 | 디지털시큐리티 V11.01(OAuth 2.0), 140회 1교시 11번(NHI), 137회 2교시 3번(MCP 보안), IETF RFC 8693 |

### I. 사용자 권한의 범위·기간 한정 위임, 에이전트 위임 인가의 개념
- 사용자(자원 소유자)의 비밀번호를 에이전트에 노출하지 않고, 특정 자원·작업에 대한 접근 권한만 Access Token·Scope로 AI 에이전트에 위임하는 인가 체계
- 에이전트는 자기 신원을 유지한 채 사용자의 대리인(Actor)으로 행동, 토큰에 위임자(Subject)·행위자(Actor)를 함께 기록하는 방식 [보충]
- (특징) 인증보다 인가 목적 / 최소권한 스코프 / 단기·한정 토큰 / 위임 체인 추적

### II. 에이전트 위임 인가의 구성도 및 구성요소
#### 가. 에이전트 위임 인가 개념도
```text
 [사용자 / Resource Owner]
        │ ① 로그인·권한 동의(consent)
        ▼
 [AI 에이전트 / Client] ──② subject_token(사용자) + actor_token(에이전트)──▶ [인가 서버(AS)]
        ▲                                                                      │
        └──────────── ③ Scope·대상 축소, 단기 Access Token(act 클레임) 발급 ───┘
        │ ④ 단기 토큰으로 API·도구 호출
        ▼
 [리소스 서버 / API·MCP 서버] ── ⑤ aud·scope·만료·act 검증 → 응답 + 감사로그
```
- 사용자 동의 → 토큰 교환으로 권한 축소 → 단기 토큰 호출 → 검증·기록 순으로 위임 인가 수행

#### 나. 에이전트 위임 인가의 구성요소
| 구분 | 항목 | 설명 |
|---|---|---|
| 주체 | Resource Owner(위임자) | 자원의 소유자인 사용자, 권한 동의(consent) 주체 |
| 주체 | Client(AI 에이전트, 행위자) | 사용자 자원에 접근하려는 애플리케이션·에이전트 |
| 주체 | Authorization Server | 사용자를 확인하고 토큰을 발급하는 서버, 토큰 교환 수행 |
| 주체 | Resource Server | 보호된 API나 데이터를 제공하는 서버(MCP 서버 포함) |
| 토큰 | Access Token / Refresh Token | 자원 접근에 사용하는 권한 증표 / Access Token 재발급용 토큰 |
| 토큰 | Scope | 허용할 접근 권한의 범위, 최소권한 스코프로 제한 |
| 위임 정보 | act / may_act 클레임 | 현재 행위자 식별(중첩 시 이전 행위자 기록) / 행위자가 될 수 있는 주체 명시 [보충] |
- OAuth 2.0 구성요소에 행위자 식별 정보(act)를 추가하여 "누가 누구를 대신했는지" 추적

### III. 단기 자격증명과 OAuth 2.0 Token Exchange 비교
| 구분 | 단기 자격증명(Short-lived Credential) | OAuth 2.0 Token Exchange(RFC 8693) |
|---|---|---|
| 개념 | 짧은 만료시간·작업 단위로 발급하는 토큰·키, 시간제(JIT) 권한 | 기존 토큰을 인가 서버에서 다른 토큰으로 교환하는 표준 Grant [보충] |
| 목적 | 자격증명 장기 사용·노출 위험 차단 | 위임 체인에서 권한 축소·대상 서비스 전환 |
| 핵심 요소 | expireDate(expires_in), Refresh Token, 자동 교체·폐기 | grant_type=urn:ietf:params:oauth:grant-type:token-exchange, subject_token, actor_token, resource·audience·scope [보충] |
| 위임 방식 | 작업 시작 시 발급, 종료 시 회수 | 위임(Delegation, 행위자 신원 유지) / 가장(Impersonation, 주체와 구분 불가) 구분 [보충] |
| 대응 위협 | 자격증명 탈취·장기 미사용 계정(NHI 취약점) | 토큰 오디언스 불일치·패스스루, 권한 위임 오용(Delegation Abuse) |
| 연계 통제 | Key·Token·Secret·인증서 발급·교체·폐기 관리, 최소권한 스코프 | RFC 8707 resource로 토큰 리소스 바인딩, OAuth 2.1 + PKCE(MCP) |
- 에이전트 위임은 Token Exchange로 범위를 줄이고, 단기 자격증명으로 유효기간을 줄이는 이중 통제가 핵심
끝
> 근거(주신 자료): 디지털시큐리티 강의교재 V11.01(OAuth 2.0 정의·구성요소·인가 절차), 140회 해설집 1교시 11번(NHI 보안 취약점·자격증명 관리), 137회 해설집 2교시 3번(MCP 권한 위임 오용·토큰 오디언스·RFC 8707·JIT 권한), 120회 정관 4교시(토큰 기반 expireDate·Refresh Token), 김병권 보안 서브노트(OAuth RFC 6749/6750)
> 보충(외부): Token Exchange grant_type·subject_token·actor_token·resource·audience·scope, 위임 vs 가장 정의, act·may_act 클레임 — IETF RFC 8693(https://datatracker.ietf.org/doc/html/rfc8693)

---

## A09. A2A(Agent2Agent)와 MCP(Model Context Protocol) 비교

| 항목 | 내용 |
|---|---|
| 문제 | A2A(Agent2Agent)와 MCP(Model Context Protocol) 비교 |
| 도메인 / 난이도 | AI / 중 |
| 키워드 | MCP 호스트·클라이언트·서버, JSON-RPC, Tools·Resources·Prompts, A2A, Agent Card, Task·Artifact, 상호운용성 |
| 출제배경 | AI 에이전트가 외부 도구 연결(MCP)과 타 에이전트 협업(A2A)으로 확장되면서, 두 개방형 표준의 역할 구분과 멀티벤더 에이전트 생태계 이해 필요 |
| 참고문헌 | 136회 1교시 13번(MCP), 137회 2교시 3번(MCP 보안), 인공지능AI 전체본 V9.7(A2A), A2A Protocol Specification |

### I. 에이전트 상호운용성의 두 축, A2A와 MCP의 개념
| 구분 | 정의 |
|---|---|
| MCP | Anthropic이 제안한 오픈 표준 프로토콜, LLM이 외부 데이터 소스 및 도구와 안전하고 일관되게 상호작용하도록 지원하는 통신 프로토콜 |
| A2A | 서로 다른 AI 에이전트들이 표준화된 방식으로 소통·협업하도록 설계된 오픈 프로토콜, Google 2025년 4월 발표 |
- (특징) MCP = 에이전트↔도구(수직 연결), A2A = 에이전트↔에이전트(수평 협업), 상호 보완 관계

### II. A2A와 MCP의 구성도 및 구성요소
#### 가. A2A와 MCP 통합 개념도
```text
 [사용자] ─▶ [Client Agent / MCP 호스트]
                 │ A2A: Agent Card 조회 → Task 위임(Message/Part)
                 ▼
             [Remote Agent (A2A Server)] ── Artifact·Task 상태 반환 ──▶ [Client Agent]
                 │ MCP 클라이언트 (JSON-RPC)
                 ▼
             [MCP 서버] ─▶ Tools(API) / Resources(파일·DB) / Prompts(템플릿)
```
- 에이전트 간 업무 위임은 A2A, 각 에이전트의 도구·데이터 접근은 MCP로 분리

#### 나. A2A와 MCP의 구성요소
| 구분 | 항목 | 설명 |
|---|---|---|
| MCP 구성 | MCP 호스트 / 클라이언트 / 서버 | LLM 기반 애플리케이션·권한 관리 / 요청 수신·메시지 교환 중계 / 외부 도구·리소스 연결 및 실제 기능 수행 |
| MCP 프로토콜 | JSON-RPC, SSE | 표준화된 클라이언트·서버 간 메시지 흐름, 비동기 단방향 이벤트 |
| MCP 도구 관리 | tools, resources, prompts | 외부 기능 목록·API 집합, 도구 실행용 파일·DB, 재사용 메시지 템플릿 |
| A2A 탐색 | Agent Card | 에이전트 신원·역량·스킬·엔드포인트·인증 요구사항을 기술한 JSON 메타데이터 [보충] |
| A2A 작업 | Task / Message / Part | 고유 ID·생명주기를 가진 상태형 작업 단위 / role(user·agent) 단위 대화 턴 / 텍스트·파일·구조화 데이터 최소 단위 [보충] |
| A2A 결과 | Artifact, Task 상태 | 작업 산출물(Part 구성) / working, input-required, auth-required, completed, failed, canceled, rejected [보충] |
| A2A 전송 | JSON-RPC 2.0, gRPC, HTTP+JSON/REST | 스트리밍 업데이트, 웹훅 기반 Push Notification 지원 [보충] |
- MCP는 도구 호출 메시지 구조, A2A는 장기 실행 작업(Task)의 위임·상태 관리 구조가 중심

### III. 에이전트↔도구(MCP)와 에이전트↔에이전트(A2A) 비교
| 구분 | MCP(에이전트↔도구) | A2A(에이전트↔에이전트) |
|---|---|---|
| 연결 대상 | LLM 애플리케이션 ↔ 외부 데이터 소스·도구 | 독립 에이전트 ↔ 독립 에이전트(벤더·프레임워크 무관) |
| 목적 | 외부 도구(API)를 통한 작업 실행, 문맥 유지 | 에이전트 간 업무 위임·협업 |
| 상호작용 단위 | Tool 호출, Resource 조회, Prompt 템플릿 | Task(생명주기), Message·Part, Artifact [보충] |
| 상대 인식 | 도구 스키마 기반, 도구 내부 동작 노출 | Agent Card 기반 탐색, 상대 에이전트 내부는 불투명 [보충] |
| 인증·인가 | OAuth 2.1 + PKCE, Protected Resource Metadata(RFC 9728) | Agent Card에 선언한 API Key·HTTP Auth·OAuth 2.0·OIDC·mTLS [보충] |
| 주요 위협 | Tool Poisoning, 토큰 오디언스 불일치, 과권한 Tool | 위조 에이전트, 권한 위임 오용(Delegation Abuse) |
| 제안·발표 | Anthropic 제안 | Google 2025년 4월 발표, ADK 제공 |
- MCP·A2A 등 개방형 표준 성숙으로 "멀티벤더 Agent Ecosystem" 도래, 표준 정합성·이식성 확보 필요
끝
> 근거(주신 자료): 136회 해설집 1교시 13번(MCP 정의·구성요소), 137회 해설집 2교시 3번(MCP 보안 취약점·OAuth 2.1+PKCE·RFC 9728·Delegation Abuse), 인공지능AI 전체본 V9.7(MCP 구성요소, A2A 정의·Google 2025.4·ADK), 139회 해설집 3교시(멀티벤더 Agent Ecosystem)
> 보충(외부): Agent Card·Task·Message·Part·Artifact 정의, Task 상태, 전송 바인딩(JSON-RPC 2.0·gRPC·HTTP+JSON/REST), Agent Card 선언 인증 방식 — A2A Protocol Specification(https://a2a-protocol.org/latest/specification/)

---

## A10. ADLC(Agent Development Life Cycle)

| 항목 | 내용 |
|---|---|
| 문제 | ADLC(Agent Development Life Cycle) |
| 도메인 / 난이도 | 소프트웨어 공학(AI) / 중 |
| 키워드 | ADLC, 비결정성(확률적 동작), Test & Evaluate, Observe, Control & Orchestrate, 평가 하네스, AgentOps, SDLC |
| 출제배경 | Gartner Hype Cycle for Agentic AI 2026(2026.4.15)에 ADLC 수록, 확률적으로 동작하는 AI 에이전트는 기존 SDLC만으로 품질·통제 확보가 어려워 전용 생명주기 필요 |
| 참고문헌 | 인공지능AI 전체본 V9.7(하네스 엔지니어링·MLOps), 130회 2교시 2번(DSML 수명주기), 139회 3교시(MAS·AgentOps), Salesforce Agent Development Lifecycle(2026.4.14) |

### I. 비결정적 에이전트의 전 생애주기 관리, ADLC의 개념
- AI 에이전트의 업무 설계부터 구축·평가·배포·관측·통제까지 전 과정을 반복 순환으로 관리하는 에이전트 개발 생명주기 [보충]
- 목표 기반·확률적으로 동작하는 에이전트 특성상 "평가(Evaluation)·관측(Observe)" 단계와 운영 중 지속 보정이 핵심 [보충]
- (특징) 평가 분포 기반 검증 / 관측→평가 피드백 루프 / 거버넌스 승인·사람 핸드오프 내재화

### II. ADLC의 개념도 및 단계별 활동
#### 가. ADLC 개념도
```text
 ① Design ─▶ ② Build ─▶ ③ Test & Evaluate ─▶ ④ Deploy ─▶ ⑤ Observe
  유스케이스     지침·액션     액션 선택·근거       업무 채널      성능·추론 품질
  거버넌스       그라운딩      응답 평가            사람 핸드오프   지속 모니터링
                                ▲                                  │
                                └──────── 관측 결과 피드백 ─────────┘
 ┌───────────────────────────────────────────────────────────────────┐
 │ ⑥ Control & Orchestrate : 검증된 다중 에이전트 간 협업 조정·통제     │
 └───────────────────────────────────────────────────────────────────┘
```
- 관측(Observe) 결과가 평가(Test & Evaluate)로 환류되는 순환 구조가 SDLC와의 핵심 차이

#### 나. ADLC 단계별 주요 활동
| 구분 | 단계 | 주요 활동 |
|---|---|---|
| 기획 | ① Design | 업무 유스케이스 식별, 에이전트 적합성 확인, 인간 성과 기준선(Baseline) 확보, 거버넌스 승인 [보충] |
| 구축 | ② Build | 에이전트 지침(Instruction) 구성, 액션(도구) 할당, 그라운딩 데이터 연결(컨텍스트 관리: RAG·Memory, 도구 오케스트레이션: API·MCP) [보충] |
| 검증 | ③ Test & Evaluate | 토픽·액션 선택 정확성, 근거 기반 응답 평가, 실패는 개선 입력으로 활용(결과 검증: Test·Evaluation) [보충] |
| 배포 | ④ Deploy | 사용자 업무 채널에 활성화, 사람으로의 핸드오프 설정(Human-in-the-loop) [보충] |
| 운영 | ⑤ Observe | 운영 성능·추론 품질 지속 모니터링, 테스트로 피드백(관측성: Logging·Tracing, AgentOps) [보충] |
| 통제 | ⑥ Control & Orchestrate | 검증된 에이전트 간 중복·충돌 없는 협업 조정(안전성 통제: Guardrails·RBAC) [보충] |
- 단계명은 Salesforce ADLC(6단계) 기준, 괄호는 하네스 엔지니어링 구성요소 연계 (프레임워크별 단계 수 상이)

### III. SDLC와 ADLC의 단계 비교
| 구분 | SDLC | ADLC |
|---|---|---|
| 계획·설계 | 요구사항 분석·설계 | 유스케이스·에이전트 적합성·인간 기준선·거버넌스 승인 [보충] |
| 구현 | 소스코드 작성 | 지침·액션(도구)·그라운딩 데이터(컨텍스트) 구성 [보충] |
| 테스트 | 기능 테스트, 이진(Pass/Fail) 판정 | 평가 분포를 품질 임계치와 비교(Evaluation Harness) [보충] |
| 배포 | 버전 단위 릴리스 | 업무 채널 활성화 + 사람 핸드오프 [보충] |
| 운영·유지보수 | 릴리스 주기 중심 모니터링 | 드리프트·비용 계측·감사 추적 상시 관측, 지속 보정 [보충] |
| 추가 단계 | 없음 | Control & Orchestrate(다중 에이전트 조정) [보충] |
| 동작 모델 | 결정적(동일 입력 → 동일 출력) | 확률적(컨텍스트·모델 상태·도구 가용성에 따라 출력 변동) [보충] |
| 주요 실패 유형 | 버그, 크래시, 회귀, 로직 오류 | 컨텍스트 드리프트, 환각, 비용 초과 [보충] |
- SDLC가 "코드의 정확성"을 관리한다면, ADLC는 "에이전트 행동의 품질·비용·통제"를 운영 중까지 관리
끝
> 근거(주신 자료): 인공지능AI 전체본 V9.7(하네스 엔지니어링 핵심 구성요소, MLOps·ModelOps 생명주기), 130회 해설집 2교시 2번·AI_085_MLOps 서브노트(DSML 수명주기·피드백), 139회 해설집 3교시(AgentOps, HITL 단계적 도입), 05_최신개념_레퍼런스(Gartner Hype Cycle for Agentic AI 2026 ADLC 수록)
> 보충(외부): ADLC 6단계(Design·Build·Test and Evaluate·Deploy·Observe·Control and Orchestrate)와 단계별 활동 — Salesforce(https://www.salesforce.com/news/stories/applied-ai-building-agents-playbook/) / SDLC vs ADLC 비교(동작 모델·테스트·운영·실패 유형) — Atlan(https://atlan.com/know/ai-agent/adlc-vs-sdlc/)

---

## A11. 컨텍스트 엔지니어링(Context Engineering)

| 항목 | 내용 |
|---|---|
| 문제 | 컨텍스트 엔지니어링(Context Engineering) |
| 도메인 / 난이도 | AI / 중 |
| 키워드 | 컨텍스트 윈도우, 토큰, Context Rot, Attention Budget, Compaction, 구조화 노트, 서브에이전트, Context Graph |
| 출제배경 | 140회 프롬프트·하네스 엔지니어링 출제 후속, 장기 실행 AI 에이전트에서 제한된 컨텍스트 윈도우에 무엇을 넣을지 설계하는 역량 중요성 확대 |
| 참고문헌 | 140회 1교시 13번(프롬프트·하네스 비교), 인공지능AI 전체본 V9.7, Anthropic "Effective context engineering for AI agents"(2025.9.29), Gartner Context Graph(2026) |

### I. 유한한 토큰 예산의 최적 활용, 컨텍스트 엔지니어링의 개념
- LLM 추론 시점에 최적의 토큰(정보) 집합을 선별·유지하는 전략의 집합, 원하는 결과 가능성을 높이는 최소한의 고신호(High-signal) 토큰을 찾는 기술 [보충]
- 시스템 프롬프트뿐 아니라 도구·MCP·외부 데이터·메시지 이력 등 전체 컨텍스트 상태가 대상, 모델 호출 시마다 선별을 반복 [보충]
- (특징) 토큰 증가 시 회상 정확도 저하(Context Rot) 대응 / 유한한 Attention Budget 관리 [보충]

### II. 컨텍스트 엔지니어링의 구성도 및 구성요소
#### 가. 컨텍스트 엔지니어링 개념도
```text
 [시스템 프롬프트] [도구 정의·MCP] [RAG·외부 지식] [Memory·노트] [메시지 이력]
        └──────────────┴───────────────┼───────────────┴─────────────┘
                                        ▼
               ┌────── 컨텍스트 엔지니어링 (선별 · 압축 · 분리) ──────┐
               └────────────────────────┬────────────────────────────┘
                                        ▼
                     [Context Window] ─▶ [LLM / AI Agent] ─▶ 응답·도구 호출
                                        ▲                          │
                                        └──── 도구 결과·상태 갱신 ──┘
```
- 다양한 정보원 중 매 단계 필요한 토큰만 Context Window에 적재하는 반복 순환 구조

#### 나. 컨텍스트 엔지니어링의 구성요소
| 구분 | 항목 | 설명 |
|---|---|---|
| 컨텍스트 원천 | 시스템 프롬프트·지시문 | 역할·작업 조건·예시 제공(프롬프트 엔지니어링 영역) |
| 컨텍스트 원천 | 도구(Tools)·MCP | 외부 기능 목록·API 집합, 도구 정의와 실행 결과 |
| 컨텍스트 원천 | RAG·Memory | 외부 지식 검색, AI 에이전트의 문맥·지식·기억 관리 |
| 컨텍스트 원천 | Context Window(메시지 이력) | 흐름 유지를 위한 메시지들의 순차적 기록 |
| 장기 작업 기법 | Compaction(압축) | 컨텍스트 한계 근접 시 대화를 요약해 새 컨텍스트로 시작, 도구 결과 삭제가 가장 가벼운 형태 [보충] |
| 장기 작업 기법 | 구조화 노트(Structured Note-taking) | 컨텍스트 밖 영구 메모리(To-do, NOTES.md)에 기록 후 필요 시 재적재 [보충] |
| 장기 작업 기법 | 서브에이전트 구조 | 전문 하위 에이전트가 깨끗한 컨텍스트에서 작업 후 요약만 반환 [보충] |
| 검색 기법 | Just-in-Time 검색 | 파일 경로·쿼리·링크 등 경량 식별자만 보유, 실행 시 도구로 로딩 [보충] |
- 원천(무엇을 넣을지)과 기법(어떻게 줄이고 나눌지)의 조합으로 컨텍스트 품질 확보

### III. 프롬프트·컨텍스트·하네스 엔지니어링 비교
| 구분 | 프롬프트 엔지니어링 | 컨텍스트 엔지니어링 | 하네스 엔지니어링 |
|---|---|---|---|
| 핵심 질문 | AI에게 어떻게 지시할 것인가 | 어떤 정보(토큰)를 컨텍스트에 넣을 것인가 | AI가 어떻게 실행하고 행동하게 할 것인가 |
| 설계 대상 | Prompt, Instruction, Context, Example | 시스템 프롬프트·도구·외부 데이터·메시지 이력 전체 [보충] | Model, Tool, Memory, Workflow, Guardrail, Evaluator |
| 적용 범위 | 주로 LLM 입력·출력 영역 | 매 추론 시점의 컨텍스트 상태 [보충] | AI Agent의 전체 실행 라이프사이클 |
| 컨텍스트 관리 | 필요한 정보를 프롬프트에 구성하여 제공 | 선별·압축·노트·서브에이전트로 동적 큐레이션 [보충] | Context Window, Memory, RAG 등을 이용해 동적 관리 |
| 주요 기술 | Zero/Few-shot, CoT, Prompt Template | Compaction, JIT 검색, Context Graph [보충] | Tool Calling, Agent Loop, Sandbox, Guardrail |
| 관계 | 컨텍스트의 일부 | 하네스 구성요소(컨텍스트 관리) | 컨텍스트 관리 포함 전체 실행환경 |
- Context Graph: 데이터 맥락뿐 아니라 의사결정 흐름·이벤트 추적(Decision Trace)까지 기록, 지식그래프를 대체하지 않고 보강하여 에이전트에 신뢰 가능한 컨텍스트 공급 [보충]
- 프롬프트는 "지시", 컨텍스트는 "정보 선별", 하네스는 "실행·통제 환경"을 설계하는 단계적 확장 관계
끝
> 근거(주신 자료): 140회 해설집 1교시 13번(프롬프트·하네스 엔지니어링 비교 항목), 인공지능AI 전체본 V9.7(하네스 엔지니어링 핵심 구성요소·컨텍스트 관리, 프롬프트 엔지니어링 기술요소, MCP context window), 05_최신개념_레퍼런스(Gartner Hype Cycle for Agentic AI 2026 Context Graph 수록)
> 보충(외부): 컨텍스트 엔지니어링 정의·Context Rot·Attention Budget·Compaction·구조화 노트·서브에이전트·JIT 검색 — Anthropic Engineering(https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) / Context Graph 정의(Gartner 2026 인용, 2차 출처) — Atlan(https://atlan.com/know/gartner-context-graphs/)

---

## A12. FinOps for Agentic AI

| 항목 | 내용 |
|---|---|
| 문제 | FinOps for Agentic AI |
| 도메인 / 난이도 | IT 경영(클라우드·AI 운영) / 중 |
| 키워드 | FinOps, Inform·Optimize·Operate, 토큰 비용, 도구 호출, 모델 라우팅, 캐싱, 단위경제(성과당 비용), Showback·Chargeback |
| 출제배경 | Gartner Hype Cycle for Agentic AI 2026에 FinOps for agentic AI 수록, 에이전트의 다단계 추론·도구 호출로 LLM 호출 비용이 급증하여 비용 대비 업무효과 관리 필요 |
| 참고문헌 | 140회 2교시(서버리스 FinOps), 138회 2교시(TA·AA FinOps 협업), 139회 3교시(MAS 비용 효율성), 디지털서비스 V11.00, TechTarget(2026.5.29) |

### I. 에이전트 비용의 가시화·최적화·지속 통제, FinOps for Agentic AI의 개념
- 에이전틱 AI의 토큰·도구 호출·인프라 사용량을 지속 모니터링하고, 비용 예측·예산 설정·이상 사용량 탐지로 사용량 기반 비용을 최적화하는 FinOps 확장 체계
- 토큰 단가가 아닌 완료된 업무 성과당 비용(단위경제)을 기준으로 GPU·API·LLM 호출 비용 대비 업무효과를 관리 [보충]
- (특징) 요청 1건이 다수 모델·도구 호출로 증폭 / 루프·재시도 비용 / 실시간 거버넌스 필요 [보충]

### II. FinOps for Agentic AI의 구성도 및 구성요소
#### 가. FinOps for Agentic AI 개념도
```text
 [에이전트 요청 1건] ─▶ 계획 ─▶ 모델 호출(토큰) ─▶ 도구·API 호출 ─▶ 재시도·루프 ─▶ 결과
        │                      │                    │                  │
        └──────── 비용 계측: Metering·Tagging(제품·워크플로우·에이전트·부서) ────────┘
                                          ▼
     ┌── Inform(가시화) ──▶ Optimize(단위비용 절감) ──▶ Operate(지속 거버넌스) ──┐
     └──────────────────────────── 반복 순환 ◀──────────────────────────────────┘
```
- 다단계 실행 비용을 작업 단위로 추적하고 Inform → Optimize → Operate 순환으로 통제

#### 나. FinOps for Agentic AI의 구성요소
| 구분 | 항목 | 설명 |
|---|---|---|
| 비용 동인 | 토큰 | 입력·출력·추론 토큰, 롱컨텍스트 할증, 컨텍스트 크기에 비례 [보충] |
| 비용 동인 | 도구·API 호출 | 외부 호출마다 비용 발생, 도구 사용이 거래(Transaction) 승수로 작용 [보충] |
| 비용 동인 | 루프·재시도, 모델 선택 | 다단계 계획·실패 재시도로 호출 증폭 / 모델 등급별 단가 차이 [보충] |
| 비용 동인 | 인프라 | GPU·벡터 DB·오케스트레이션·서버리스 실행시간·메모리·데이터 전송량 |
| FinOps 단계 | Inform | 유스케이스 인벤토리, 메타데이터 표준, 모델·도구 호출·재시도를 작업 단위로 추적, FOCUS 1.3으로 청구 데이터 정규화 [보충] |
| FinOps 단계 | Optimize | 모델 라우팅, 컨텍스트·검색 통제, 캐싱·배칭, 스텝 상한 [보충] |
| FinOps 단계 | Operate | 예산 알림, 쿼터 정책, 이상 탐지, 예측 갱신, 비용 초과 사후검토 [보충] |
- 비용 동인을 식별하고 FinOps 3단계로 지속 관리하는 것이 핵심

### III. 토큰·도구 호출 비용 통제 방안
| 구분 | 통제 방안 | 설명 |
|---|---|---|
| 토큰 통제 | 모델 라우팅 | 정확도가 허용되면 소형 모델 사용, 고가 프런티어 모델은 필요한 작업에만 [보충] |
| 토큰 통제 | 캐싱·배칭 | 프롬프트 캐싱, 배치·비동기 처리로 비지연 민감 작업 비용 절감 [보충] |
| 토큰 통제 | 컨텍스트·검색 통제 | 롱컨텍스트 투입 최소화, 요청 토큰 최적화(사전 전처리), sLLM 전환 검토 |
| 도구 호출 통제 | 스텝·재시도 상한 | 재시도 횟수·스텝 수 제한, 명시적 중단 조건(Hard Stop) 설정 [보충] |
| 도구 호출 통제 | 도구 권한 제한 | 도구 사용 권한 최소화로 불필요 호출·과권한 Tool 차단 [보충] |
| 거버넌스 | 태깅·배분 | 모든 비용을 제품·워크플로우·에이전트·사업부에 연결, Showback·Chargeback(미배분 비용 = 거버넌스 미성숙) [보충] |
| 거버넌스 | 예산·쿼터·이상 탐지 | 비용 예측·예산 설정·이상 사용량 탐지, Quota 정책 |
| 거버넌스 | 단위경제·협업 | 성과당 비용 KPI, 청구서 기반 불필요 자원·비효율 로직 개선 회의 정례화, 고비용 Multi-Agent 단계적 도입 |
- 토큰은 "덜 비싸게", 도구 호출은 "덜 자주", 거버넌스는 "성과 기준으로" 통제
끝
> 근거(주신 자료): 140회 해설집 2교시(서버리스 비용 관점 FinOps: 사용량 모니터링·비용 예측·예산·이상 사용량 탐지), 138회 해설집 2교시·SW공학 Part II V11.03(TA·AA FinOps 협업, 청구서 기반 개선 회의), 139회 해설집 3교시(GPU·API·LLM 호출 비용 대비 업무효과, Multi-Agent 단계적 도입), 디지털서비스 V11.00(Metering·Quota·Chargeback/Showback·FinOps), 135회 3교시 2번(요청 토큰 최적화·sLLM 전환), 05_최신개념_레퍼런스(Gartner Hype Cycle for Agentic AI 2026)
> 보충(외부): 에이전틱 AI 비용 동인(토큰·도구 호출·루프·모델 선택), Inform·Optimize·Operate 단계별 활동, FOCUS 1.3, 모델 라우팅·캐싱·스텝 상한·태깅·성과당 비용 — TechTarget "How to apply FinOps to optimize agentic AI costs"(https://www.techtarget.com/searchenterpriseai/tip/How-to-apply-FinOps-to-optimize-agentic-AI-costs)

---

## A13. ISO/IEC 42005 AI 시스템 영향평가

| 항목 | 내용 |
|---|---|
| 문제 | ISO/IEC 42005 AI 시스템 영향평가 |
| 도메인 / 난이도 | AI(법·지침·표준) / 중 |
| 키워드 | AI 시스템 영향평가, ISO/IEC 42005:2025, 민감·제한 용도 임계값, 편익·위해, 이해관계자, ISO/IEC 42001·23894, 고영향 AI, AI기본법 제35조 |
| 출제배경 | 인공지능기본법(2026.1.22 시행) 고영향 AI 사업자 책무·영향평가 대응 수요 증가, 국제표준 기반 영향평가 절차·문서화 이해 필요 |
| 참고문헌 | 인공지능AI 전체본 V9.7, 140회 4교시 6번(고영향 AI), ISO/IEC 42005:2025 목차, 신&김 AI기본법 뉴스레터 |

### I. AI의 사회적 영향 사전 식별, ISO/IEC 42005 AI 시스템 영향평가의 개념
- AI 시스템이 사회·윤리·인권·안전에 미치는 부정적 영향을 개발·도입 단계에서 사전에 식별하고 완화하는 체계
- ISO/IEC 42005:2025(2025.5.28 발행)는 AI 시스템이 개인·집단·사회에 미치는 영향 평가 프로세스의 수립·수행·문서화 지침, ISO/IEC 42001(인증 표준)의 6.1.4·8.4 요구사항을 보완하는 비인증 가이드 [보충]
- (특징) 생애주기 전반 수행 / 편익·위해 동시 평가 / 위험관리(23894)·경영시스템(42001) 연계

### II. ISO/IEC 42005의 구성도 및 영향평가 절차
#### 가. ISO/IEC 42005 개념도
```text
 [5장 프로세스 수립]                 [5장 수행]                    [5장 승인·사후]
 5.2 프로세스 문서화                  5.8 영향평가 수행              5.11 승인
 5.3 조직 관리 프로세스 통합   ─▶     5.9 결과 분석          ─▶      5.12 모니터링·검토
 5.4 시기 / 5.5 범위                  5.10 기록·보고                    │ 재평가
 5.6 책임 할당 / 5.7 임계값               ▲                              │
        │                                └──────────────────────────────┘
        ▼
 [6장 문서화] 범위·AI 시스템 정보·데이터 정보/품질·알고리즘/모델·배포 환경·이해관계자·영향·조치
 [부속서] A: 42001 연계 / B: 23894 연계 / C: 위해·편익 분류 / D: 타 평가 정렬 / E: 템플릿 예시
```
- 프로세스 수립(5장)과 평가 문서화(6장)로 구성, 부속서로 42001·23894와 연계 [보충]

#### 나. ISO/IEC 42005 영향평가 절차
| 구분 | 절차 | 설명 |
|---|---|---|
| 수립 | 5.2 프로세스 문서화, 5.3 통합 | 영향평가 프로세스 문서화, 위험관리 등 조직 관리 프로세스와 통합 [보충] |
| 수립 | 5.4 시기, 5.5 범위 | 생애주기 중 평가 시점·재평가 계기 결정, 평가 대상 AI 시스템 범위 설정 [보충] |
| 수립 | 5.6 책임 할당, 5.7 임계값 | 수행·승인 책임 배정, 민감 용도·제한 용도·영향 척도 임계값 설정 [보충] |
| 수행 | 5.8 수행, 5.9 결과 분석 | AI 시스템·데이터·모델·배포 환경 기반 영향 식별, 편익·위해 분석 [보충] |
| 수행 | 5.10 기록·보고 | 6장 항목(6.2 범위~6.9 조치)에 따라 문서화·보고 [보충] |
| 사후 | 5.11 승인, 5.12 모니터링·검토 | 결과 승인, 운영 중 변화 감시 및 재평가 [보충] |
- 시기·범위·임계값을 먼저 정하고 수행·문서화·승인·모니터링으로 순환

### III. ISO/IEC 42005와 AI기본법 고영향 AI 연계
| 구분 | AI기본법(고영향 AI) | ISO/IEC 42005 연계 |
|---|---|---|
| 대상 판단 | 제2조 제4호 정의, 1단계(10대 영역 사용) + 2단계(생명·신체·기본권 중대 영향) 충족 시 확정 | 5.5 범위, 5.7 민감·제한 용도·영향 척도 임계값 [보충] |
| 영향평가 | 제35조 기본권 영향 사전평가 노력, 국가기관은 영향평가 받은 고영향 AI 우선 고려(보고서 자율 제출) [보충] | 6.7 직접 영향 이해관계자, 6.8 실제·예측 가능 영향(편익·위해, 오용) [보충] |
| ① 위험관리 | 위험 식별·평가, 위험 완화, 사고 대응체계 | 5.3 조직 프로세스 통합, 부속서 B(23894) [보충] |
| ② 설명방안 | 최종결과·주요 판단기준·학습데이터 개요 설명 | 6.3 AI 시스템 정보, 6.4 데이터 정보·품질, 6.5 알고리즘·모델 정보 [보충] |
| ③ 이용자 보호 | 이용자 권익·안전 보호, 피해·이의제기 대응 | 6.9 위해·편익 대응 조치 [보충] |
| ④ 사람 관리·감독 | 인간 개입·검토·통제 및 중단수단 확보 | 5.6 책임 할당, 5.11 승인 [보충] |
| ⑤ 문서 작성·보관 | 확보조치 수행내용·근거 문서화·보관 | 5.10 기록·보고, 6장 문서화 [보충] |
| 후속 조치 | 운영 중 위험·변경사항 지속 점검·이력관리 | 5.12 모니터링·검토 [보충] |
- 42005를 제34조 책무·제35조 영향평가의 이행 절차·문서 양식으로 활용하면 법 준수 근거 확보 용이
끝
> 근거(주신 자료): 인공지능AI 전체본 V9.7(AI 영향평가 정의, AI기본법 제33~35조, AI기본법 vs AI Act 평가 제도), 140회 해설집 4교시 6번(고영향 AI 정의 제2조 제4호, 1·2단계 판단, 제34조 6대 조치, 사전 영향평가), 인공지능AI 법 지침 가이드 표준 V8.5(고영향 AI 판단 가이드라인, ISO 42001 기반 책임성)
> 보충(외부): ISO/IEC 42005:2025 5장·6장 절 구성 및 부속서 A~E — ANSI Webstore 미리보기(https://webstore.ansi.org/preview-pages/ISO/preview_ISO+IEC+42005-2025.pdf) / 발행일 2025.5.28, 42001 6.1.4·8.4 관계·비인증 — CASRAI(https://casrai.org/guides/iso-42005-ai-system-impact-assessment) / AI기본법 제35조 노력 의무·국가기관 우선 고려 — 신&김 뉴스레터(https://shinkim.com/kor/media/newsletter/2666)
> 확인 못 함: AI기본법 제35조 조문 원문(국가법령정보센터 접근 불가로 요지만 사용)

%% abbr:start %%
## 약어·두음 풀이
> 이 문서에 나온 약어 93개 · 두음 1개 · 전체 사전 [[기준_약어사전]] · [[기준_두음암기]] · 자동 생성(직접 고치지 말 것)

| 약어 | 뭐의 약자 | 해석 |
|---|---|---|
| **AI** | Artificial Intelligence | 인공지능 |
| **ITPE** | Information Technology Professional Engineer | 정보기술 기술사 (학원 ITPE) |
| **IT** | Information Technology | 정보기술 |
| **URL** | Uniform Resource Locator | 웹 주소 |
| **AgBOM** | Agent Bill of Materials | 에이전트 자재명세서 — 모델·도구·역량·지식·메모리 목록 |
| **HITL** | Human-in-the-Loop | 사람이 승인해야 실행 (사전 승인형) |
| **HOTL** | Human-on-the-Loop | AI가 실행하고 사람이 감시·개입 (감독형) |
| **A2A** | Agent-to-Agent Protocol | 에이전트 간 통신 프로토콜 |
| **Agent2Agent** | Agent-to-Agent Protocol | 에이전트 간 통신 프로토콜 (A2A) |
| **MCP** | Model Context Protocol | 모델 컨텍스트 프로토콜 — 에이전트 ↔ 도구 연결 표준 |
| **ADLC** | Agent Development Life Cycle | 에이전트 개발 생명주기 — 설계·구축·평가·배포·관측·통제 |
| **FinOps** | Finance + DevOps | 클라우드 비용 최적화 운영 — Inform·Optimize·Operate |
| **ISO** | International Organization for Standardization | 국제표준화기구 |
| **IEC** | International Electrotechnical Commission | 국제전기기술위원회 |
| **KISA** | Korea Internet & Security Agency | 한국인터넷진흥원 |
| **PM** | Project Manager / Project Management | 프로젝트 관리자 / 프로젝트 관리 |
| **WEB** | World Wide Web | 웹 |
| **WAS** | Web Application Server | 웹 애플리케이션 서버 |
| **DBMS** | Database Management System | 데이터베이스 관리 시스템 |
| **SQL** | Structured Query Language | 구조적 질의 언어 |
| **XSS** | Cross-Site Scripting | 교차 사이트 스크립팅 |
| **ML** | Machine Learning | 머신러닝 |
| **SDLC** | Software Development Life Cycle | 소프트웨어 개발 생명주기 |
| **SE** | Software Engineering | 소프트웨어공학 (SE_082 = ITPE SW공학 토픽 번호) |
| **SW** | Software | 소프트웨어 |
| **KR** | Korea | 한국 (PyTorch KR = 파이토치 한국 사용자 모임) |
| **OWASP** | Open Worldwide Application Security Project | 오픈 웹·앱 보안 프로젝트 (구 Open Web Application Security Project) |
| **LLM** | Large Language Model | 대규모 언어모델 |
| **RAG** | Retrieval-Augmented Generation | 검색 증강 생성 — 외부 문서를 찾아 답변에 반영 |
| **GenAI** | Generative AI | 생성형 AI |
| **AOS** | Agent Observability Standard | 에이전트 관측 표준 (OWASP) |
| **CycloneDX** | CycloneDX | OWASP의 SBOM 표준 형식 (약어 아님) |
| **SPDX** | Software Package Data Exchange | SW 패키지 데이터 교환 형식 (SBOM 표준, ISO/IEC 5962) |
| **SWID** | Software Identification Tag | SW 식별 태그 (ISO/IEC 19770-2) |
| **CSA** | Cloud Security Alliance | 클라우드 보안 연합 |
| **BOM** | Bill of Materials | 자재명세서 |
| **SBOM** | Software Bill of Materials | 소프트웨어 자재명세서 — SW 구성요소·버전·라이선스 목록 |
| **OCSF** | Open Cybersecurity Schema Framework | 개방형 사이버보안 스키마 — 보안 이벤트 공통 형식 |
| **ML-BOM** | Machine Learning Bill of Materials | ML 자재명세서 (CycloneDX) |
| **OSS** | Open Source Software | 오픈소스 소프트웨어 |
| **CVE** | Common Vulnerabilities and Exposures | 공통 취약점 식별 번호 |
| **KEV** | Known Exploited Vulnerabilities | 실제 악용된 취약점 목록 (CISA) |
| **ACS** | Agent Control Standard | 에이전트 통제 표준 (OWASP, 2026) |
| **MAS** | Multi-Agent System | 다중 에이전트 시스템 |
| **API** | Application Programming Interface | 응용 프로그램 인터페이스 |
| **DB** | Database | 데이터베이스 |
| **RBAC** | Role-Based Access Control | 역할 기반 접근통제 |
| **ABAC** | Attribute-Based Access Control | 속성 기반 접근통제 |
| **PII** | Personally Identifiable Information | 개인 식별 정보 |
| **OAuth** | Open Authorization | 개방형 인가 표준 |
| **RFC** | Request for Comments | IETF 인터넷 표준 문서 |
| **NHI** | Non-Human Identity | 비인간 신원 — 서비스 계정·API 키·에이전트 |
| **IETF** | Internet Engineering Task Force | 인터넷 표준화 기구 |
| **AS** | Authorization Server | 인가 서버 (OAuth) · 데이터마이닝 두음에서는 Association·Sequence(연관·순차) |
| **JIT** | Just-In-Time | 필요한 순간에만 (JIT 권한: 작업 동안만 일시 부여) |
| **PKCE** | Proof Key for Code Exchange | 인가 코드 가로채기 방지 확장 |
| **JSON-RPC** | JSON Remote Procedure Call | JSON 원격 프로시저 호출 |
| **SSE** | Server-Sent Events | 서버 전송 이벤트 — 서버에서 클라이언트로 단방향 스트림 |
| **JSON** | JavaScript Object Notation | JSON 데이터 형식 |
| **ID** | Identifier | 식별자 (아이디) |
| **HTTP** | HyperText Transfer Protocol | 웹 전송 프로토콜 |
| **REST** | Representational State Transfer | REST — HTTP 자원 중심 API 스타일 |
| **OIDC** | OpenID Connect | OAuth 기반 인증 표준 |
| **ADK** | Agent Development Kit | 에이전트 개발 키트 (Google) |
| **AgentOps** | Agent + Operations | AI 에이전트 운영 체계 |
| **MLOps** | Machine Learning + Operations | 머신러닝 모델 개발·배포·운영 체계 |
| **DSML** | Data Science and Machine Learning | 데이터 과학·머신러닝 (플랫폼·수명주기) |
| **ModelOps** | Model + Operations | AI 모델 운영 체계 |
| **CoT** | Chain of Thought | 생각의 사슬 — 단계별 추론 프롬프트 |
| **TA** | Technical Architecture | 기술 아키텍처 (역할로 쓰면 Technical Architect) |
| **AA** | Application Architecture | 응용 아키텍처 (역할로 쓰면 Application Architect) |
| **GPU** | Graphics Processing Unit | 그래픽 처리 장치 — AI 연산 가속 |
| **FOCUS** | FinOps Open Cost and Usage Specification | FinOps 비용·사용량 공통 명세 |
| **KPI** | Key Performance Indicator | 핵심성과지표 |
| **ANSI** | American National Standards Institute | 미국 국가표준협회 |
| **CASRAI** | Consortia Advancing Standards in Research Administration Information | 연구행정 정보 표준 컨소시엄 (출처) |
| **LLM01·LLM03·LLM06·LLM10·LLM02·LLM05·LLM09** | OWASP Top 10 for LLM Applications 2025판 항목 번호 | LLM01 Prompt Injection(프롬프트 인젝션) / LLM03 Supply Chain(공급망 취약점) / LLM06 Excessive Agency(과도한 대리권(권한·기능·자율성)) / LLM10 Unbounded Consumption(무제한 자원 소비) / LLM02 Sensitive Information Disclosure(민감정보 노출) / LLM05 Improper Output Handling(부적절한 출력 처리) / LLM09 Misinformation(잘못된 정보(환각)) |
| **ASI01·ASI02·ASI03·ASI04·ASI05·ASI06·ASI07·ASI08·ASI09·ASI10** | OWASP Top 10 for Agentic Applications (ASI = Agentic Security Initiative) | ASI01 Agent Goal Hijack(에이전트 목표 탈취) / ASI02 Tool Misuse and Exploitation(도구 오용·악용) / ASI03 Identity and Privilege Abuse(신원·권한 남용) / ASI04 Agentic Supply Chain Compromise(에이전트 공급망 침해) / ASI05 Unexpected Code Execution (RCE)(예상치 못한 코드 실행) / ASI06 Memory and Context Poisoning(메모리·컨텍스트 오염) / ASI07 Insecure Inter-Agent Communication(안전하지 않은 에이전트 간 통신) / ASI08 Cascading Failures(연쇄 실패) / ASI09 Human-Agent Trust Exploitation(사람-에이전트 신뢰 악용) / ASI10 Rogue Agents(통제 이탈 에이전트) |

| 두음 | 토픽 | 풀이 |
|---|---|---|
| **준이결** | AI 레드티밍 절차 | 준비→이행→결과 보고 |

%% abbr:end %%
